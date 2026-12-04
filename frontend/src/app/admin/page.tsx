import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin/admin-panel";

export const metadata: Metadata = {
  title: "Content Admin — Rehan Ali Syed",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPanel />;
}
