import type { ReactNode } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="bg-gray-50 pt-5 dark:bg-brand-dark">
        <Breadcrumbs pathname="/admin" />
      </div>
      {children}
    </>
  );
}
