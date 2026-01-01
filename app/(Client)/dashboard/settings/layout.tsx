// app/(dashboard)/settings/layout.tsx

import SettingSideNav from "@/components/client/pages/settings/SettingSideNav";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-[color:var(--color-grey-Stroke,#383A3F)] border-solid [background:#202020] md:flex-row">
      <SettingSideNav />
      <section className="flex-1">
        <div className="px-5 py-4">{children}</div>
      </section>
    </div>
  );
}
