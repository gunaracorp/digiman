import type { Metadata } from "next";
import StatusPanel from "./status-panel";

export const metadata: Metadata = {
  title: "Status Sistem — DIGIMAN.ID",
  description: "Status kesehatan aplikasi dan database digiman.id secara langsung.",
  robots: { index: false, follow: false },
};

export default function StatusPage() {
  return <StatusPanel />;
}
