import type { english } from "@/lib/messages";
import type { Snapshot } from "@/lib/use-bridge";

// Connection doctor (A3): a pure projection of the snapshot into the
// seven sequential checks the connection page presents. Every check
// names its own label key (the zh source string the UI translates), so
// anything built from these results — the rendered list, the copied
// diagnostics summary — is generated from the doctor's own labels and
// statuses, never from raw backend notes.
export type DoctorCheckStatus = "pass" | "fail" | "pending";
export type DoctorCheckId =
  | "binary"
  | "daemon"
  | "login"
  | "https"
  | "funnel"
  | "mapping"
  | "public";

export interface DoctorCheck {
  id: DoctorCheckId;
  status: DoctorCheckStatus;
  messageKey: keyof typeof english;
  url?: string | null;
}

const PENDING: DoctorCheckStatus = "pending";

export function doctorChecks(snapshot: Snapshot | null): DoctorCheck[] {
  if (!snapshot) {
    return (
      [
        ["binary", "正在检查 Tailscale 安装"],
        ["daemon", "正在检查 Tailscale 服务"],
        ["login", "正在检查登录状态"],
        ["https", "正在检查 HTTPS 与 MagicDNS"],
        ["funnel", "正在检查 Funnel 授权"],
        ["mapping", "正在检查隧道映射"],
        ["public", "正在检查公网连通性"],
      ] as Array<[DoctorCheckId, DoctorCheck["messageKey"]]>
    ).map(([id, messageKey]) => ({ id, status: PENDING, messageKey }));
  }

  const { status } = snapshot;
  const kind = snapshot.desktop.provider.kind;
  const loginState = status.login_state;

  const binary: DoctorCheck = snapshot.dependencies.tailscale
    ? { id: "binary", status: "pass", messageKey: "Tailscale 已安装" }
    : { id: "binary", status: "fail", messageKey: "未安装 Tailscale" };

  const daemon: DoctorCheck =
    loginState === undefined || loginState === "unknown"
      ? { id: "daemon", status: PENDING, messageKey: "正在确认 Tailscale 服务状态" }
      : loginState === "stopped"
        ? { id: "daemon", status: "fail", messageKey: "Tailscale 服务未运行" }
        : { id: "daemon", status: "pass", messageKey: "Tailscale 服务正在运行" };

  const login: DoctorCheck =
    loginState === "running"
      ? { id: "login", status: "pass", messageKey: "已登录 Tailscale" }
      : loginState === "needs_login" || loginState === "needs_machine_auth"
        ? {
            id: "login",
            status: "fail",
            messageKey:
              loginState === "needs_login"
                ? "尚未登录 Tailscale"
                : "此设备尚待管理员批准",
            url: status.auth_url ?? null,
          }
        : { id: "login", status: PENDING, messageKey: "正在确认登录状态" };

  const https: DoctorCheck =
    status.url !== null
      ? { id: "https", status: "pass", messageKey: "HTTPS 与 MagicDNS 已就绪" }
      : loginState === "running"
        ? { id: "https", status: "fail", messageKey: "HTTPS 或 MagicDNS 尚未开启" }
        : { id: "https", status: PENDING, messageKey: "正在确认 HTTPS 与 MagicDNS" };

  const funnel: DoctorCheck =
    kind !== "tailscale"
      ? { id: "funnel", status: "pass", messageKey: "当前连接方式无需 Funnel 授权" }
      : status.funnel_auth_url
        ? {
            id: "funnel",
            status: "fail",
            messageKey: "Funnel 尚未在此 Tailnet 中获得授权",
            url: status.funnel_auth_url,
          }
        : status.funnel_up
          ? { id: "funnel", status: "pass", messageKey: "Funnel 已获授权" }
          : { id: "funnel", status: PENDING, messageKey: "正在确认 Funnel 授权" };

  const mapping: DoctorCheck = status.funnel_up
    ? { id: "mapping", status: "pass", messageKey: "隧道映射已建立" }
    : status.health === "Down" || status.health === "Conflict"
      ? { id: "mapping", status: "fail", messageKey: "隧道映射尚未建立" }
      : { id: "mapping", status: PENDING, messageKey: "正在确认隧道映射" };

  const verified = snapshot.agent_ready
    ? status.agent_public_verified
    : status.public_verified;
  const publicCheck: DoctorCheck =
    verified === true
      ? { id: "public", status: "pass", messageKey: "公网连通性检查已通过" }
      : verified === false
        ? { id: "public", status: "fail", messageKey: "公网连通性检查未通过" }
        : { id: "public", status: PENDING, messageKey: "正在等待公网连通性检查" };

  return [binary, daemon, login, https, funnel, mapping, publicCheck];
}

// The one authorization URL the auth card should present, if any: a
// login URL outranks a funnel URL (login is the earlier check).
export function doctorAuthUrl(snapshot: Snapshot | null): string | null {
  if (!snapshot) return null;
  const { status } = snapshot;
  if (
    (status.login_state === "needs_login" ||
      status.login_state === "needs_machine_auth") &&
    status.auth_url
  ) {
    return status.auth_url;
  }
  return status.funnel_auth_url ?? null;
}
