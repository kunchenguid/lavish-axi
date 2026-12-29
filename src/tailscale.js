import { execFile } from "node:child_process";
import { access, stat } from "node:fs/promises";
import { constants } from "node:fs";
import { isIP } from "node:net";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

export function tailscaleCommandCandidates(platform = process.platform, env = process.env) {
  const candidates = ["tailscale"];
  if (platform === "darwin") {
    candidates.push(
      "/Applications/Tailscale.app/Contents/MacOS/Tailscale",
      "/Applications/Tailscale.app/Contents/MacOS/tailscale",
      "/opt/homebrew/bin/tailscale",
      "/usr/local/bin/tailscale",
    );
  } else if (platform === "win32") {
    const programFiles = env.ProgramFiles || "C:\\Program Files";
    candidates.push(`${programFiles}\\Tailscale\\tailscale.exe`);
  } else {
    candidates.push("/usr/bin/tailscale", "/usr/local/bin/tailscale");
  }
  return [...new Set(candidates)];
}

/**
 * @typedef {{ ipv4: string, magicDnsName: string }} TailscaleNet
 * @typedef {{ ipv4: null, magicDnsName: null, warning: string }} IncompleteTailscaleNet
 */

/**
 * Parse `tailscale status --json` into this machine's Tailscale IPv4 and MagicDNS
 * name, or null when Tailscale is not up. Never throws.
 * @param {string} raw
 * @returns {TailscaleNet | null}
 */
export function parseTailscaleStatus(raw) {
  const status = readTailscaleStatus(raw);
  return status && !("warning" in status) ? status : null;
}

/** @returns {TailscaleNet | IncompleteTailscaleNet | null | undefined} */
function readTailscaleStatus(raw) {
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return undefined;
  }
  if (typeof data?.BackendState !== "string" || !data.BackendState) return undefined;
  if (data.BackendState !== "Running") return null;

  const ips = [];
  const selfIps = data.Self && Array.isArray(data.Self.TailscaleIPs) ? data.Self.TailscaleIPs : [];
  const topIps = Array.isArray(data.TailscaleIPs) ? data.TailscaleIPs : [];
  for (const ip of [...selfIps, ...topIps]) {
    if (typeof ip === "string") ips.push(ip.trim());
  }
  const ipv4 = ips.find((ip) => isIP(ip) === 4);
  if (!ipv4) return undefined;

  const dnsRaw = typeof data.Self?.DNSName === "string" ? data.Self.DNSName.trim() : "";
  const magicDnsName = dnsRaw.replace(/\.$/, "").toLowerCase();
  const labels = magicDnsName.split(".");
  if (
    magicDnsName.length > 253 ||
    labels.length < 2 ||
    labels.some((label) => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))
  ) {
    return {
      ipv4: null,
      magicDnsName: null,
      warning:
        "Tailscale is running but MagicDNS is unavailable; there is no phone access. Lavish remains available on loopback.",
    };
  }
  return { ipv4, magicDnsName };
}

async function resolveTailscaleCommand(command, env) {
  const candidates = path.isAbsolute(command)
    ? [command]
    : (env.PATH ?? (process.platform === "win32" ? "" : "/usr/bin:/bin")).split(path.delimiter).flatMap((directory) => {
        const candidate = path.resolve(directory, command);
        return process.platform === "win32" ? [candidate, `${candidate}.exe`] : [candidate];
      });
  for (const candidate of candidates) {
    try {
      if (!(await stat(candidate)).isFile()) continue;
      await access(candidate, constants.X_OK);
      return candidate;
    } catch {
      // Missing or inaccessible candidates must not trigger a launch attempt.
    }
  }
  return null;
}

/**
 * Returned when a status command exited unsuccessfully within the deadline and
 * no candidate gave a conclusive answer. It is not proof of a disconnect.
 */
export const TAILSCALE_COMMAND_FAILED = Object.freeze({ commandFailed: true });

/**
 * A missing executable or a stopped tailnet returns null. An inconclusive
 * probe returns undefined so a busy machine cannot masquerade as a disconnect.
 * @param {{ execFile?: typeof execFileAsync, timeoutMs?: number, commands?: string[], now?: () => number, env?: NodeJS.ProcessEnv, resolveCommand?: typeof resolveTailscaleCommand }} [options]
 * @returns {Promise<TailscaleNet | IncompleteTailscaleNet | typeof TAILSCALE_COMMAND_FAILED | null | undefined>}
 */
export async function detectTailscale({
  execFile = execFileAsync,
  timeoutMs = 2000,
  commands = tailscaleCommandCandidates(),
  now = Date.now,
  env = process.env,
  resolveCommand = resolveTailscaleCommand,
} = {}) {
  const deadline = now() + timeoutMs;
  let attempted = false;
  let exitedUnsuccessfully = false;
  let fallback;
  for (const command of commands) {
    if (deadline - now() <= 0) break;
    try {
      const resolvedCommand = await resolveCommand(command, env);
      if (!resolvedCommand) continue;
      attempted = true;
      const remainingMs = deadline - now();
      if (remainingMs <= 0) break;
      const { stdout } = await execFile(resolvedCommand, ["status", "--json"], {
        timeout: remainingMs,
        maxBuffer: 2_000_000,
        encoding: "utf8",
      });
      const status = readTailscaleStatus(String(stdout || ""));
      if (status?.ipv4) return status;
      // A usable candidate wins over an incomplete one, which wins over a
      // confirmed stop. A failed fallback cannot erase a conclusive result.
      if (status !== undefined) fallback ??= status;
    } catch (error) {
      attempted = true;
      if (typeof error?.code === "number" && !error.killed) exitedUnsuccessfully = true;
    }
  }
  if (fallback !== undefined) return fallback;
  if (now() >= deadline) return undefined;
  if (exitedUnsuccessfully) return TAILSCALE_COMMAND_FAILED;
  return attempted ? undefined : null;
}
