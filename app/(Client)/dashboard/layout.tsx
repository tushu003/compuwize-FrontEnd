import LayoutProvider from "@/components/Shared/LayoutProvider";
import React from "react";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LayoutProvider role="USER">{children}</LayoutProvider>;
}
