"use client";
/* eslint-disable @next/next/no-img-element */
import { Download, MonitorDown } from "lucide-react";

/** Installers are served by this website from public/downloads. */
/** Log Smith is hosted on eQSL (its home site). */
const LOGSMITH_HOST = "https://www.eqsl.info/downloads";

export const DOWNLOADS_BASE = (
  process.env.NEXT_PUBLIC_DOWNLOADS_BASE || "/downloads"
).replace(/\/+$/, "");
/** This website's desktop app for Windows. */
export const SITE_APP_URL = `${DOWNLOADS_BASE}/QSODates-Setup.exe`;
/** Log Smith, the Windows logger. */
export const LOGSMITH_URL = `${LOGSMITH_HOST}/LogSmith-Setup.exe`;

/** The LOG SMITH logo on a white chip (the blue logo needs a light background). */
export function LogSmithLogo({ height = 14 }: { height?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center rounded-md bg-white"
      style={{ padding: `${Math.max(2, Math.round(height * 0.22))}px ${Math.max(4, Math.round(height * 0.4))}px` }}
    >
      <img src="/logsmith-logo.png" alt="LOG SMITH" style={{ height, width: "auto" }} className="block" />
    </span>
  );
}

/**
 * Header download icons — both download a Windows installer straight away:
 * "Website" = QSO Dates desktop app, logo = Log Smith.
 */
export function DesktopDownloads({ showLabel = true, className = "" }: { showLabel?: boolean; className?: string }) {
  return (
    <span className={className}>
      <span className="inline-flex items-center gap-2">
      <a
        href={SITE_APP_URL}
        download
        title="Download the QSO Dates desktop app (Windows)"
        aria-label="Download the QSO Dates desktop app for Windows"
        className="inline-flex items-center gap-1.5 whitespace-nowrap transition-opacity hover:opacity-80"
      >
        <MonitorDown className="h-4 w-4" strokeWidth={1.75} />
        {showLabel && <span>Website</span>}
      </a>
      <a
        href={LOGSMITH_URL}
        download
        title="Download Log Smith (Windows logger)"
        aria-label="Download Log Smith for Windows"
        className="inline-flex items-center gap-1 transition-opacity hover:opacity-80"
      >
        <LogSmithLogo height={12} />
        <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
      </a>
      </span>
    </span>
  );
}
