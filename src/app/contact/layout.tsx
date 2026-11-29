import type { ReactNode } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function ContactLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="pt-5">
        <Breadcrumbs pathname="/contact" />
      </div>
      {children}
    </>
  );
}
