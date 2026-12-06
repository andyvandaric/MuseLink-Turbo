import { useState } from "react";
import { ExternalLink, RefreshCw } from "lucide-react";
import { openUrl } from "@tauri-apps/plugin-opener";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Shared authorization card (doctor A4): shown while a one-time
// Tailscale authorization stands between the user and a working
// connection. It is driven by an observation field (the login or
// funnel auth URL), never by error text, so it stays visible until
// the check it belongs to passes.
export type AuthCardReason = "login" | "funnel";

export default function AuthCard({
  url,
  reason,
  onRecheck,
  busy = false,
}: {
  url: string;
  reason: AuthCardReason;
  onRecheck: () => void;
  busy?: boolean;
}) {
  const { t } = useLanguage();
  const [openError, setOpenError] = useState(false);

  const open = async () => {
    try {
      setOpenError(false);
      await openUrl(url);
    } catch {
      setOpenError(true);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {reason === "login"
            ? t("需要完成 Tailscale 授权才能继续连接")
            : t("需要为此 Tailnet 开启 Funnel 授权才能继续连接")}
        </CardTitle>
        <CardDescription className="break-all select-text">{url}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => void open()}>
          {t("打开授权页面")}
          <ExternalLink data-icon="inline-end" />
        </Button>
        <Button size="sm" variant="outline" disabled={busy} onClick={onRecheck}>
          {t("重新检查")}
          <RefreshCw data-icon="inline-end" />
        </Button>
        {openError ? (
          <p className="text-sm text-destructive">
            {t("无法打开外部链接，请稍后重试。")}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
