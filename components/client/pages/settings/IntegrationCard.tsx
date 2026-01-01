"use client";

import { Switch } from "@/components/ui/switch";

type IntegrationStatus = "available" | "connected";

type IntegrationCardProps = {
  name: string;
  description: string;
  logo: React.ReactNode;
  status: IntegrationStatus;

  enabled?: boolean; // only for connected
  onConnect?: () => void;
  onToggle?: (enabled: boolean) => void;
  onView?: () => void;

  loading?: boolean;
};

export function IntegrationCard({
  name,
  description,
  logo,
  status,
  enabled = true,
  onConnect,
  onToggle,
  onView,
  loading = false,
}: IntegrationCardProps) {
  return (
    <div
      className={`flex h-full flex-col rounded-xl border border-[#2F2F2F] bg-[#1E1E1E] transition-all ${
        status === "connected" && !enabled ? "opacity-60" : ""
      }`}
    >
      {/* Top */}
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="mb-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex h-12 w-12 items-center justify-center">{logo}</div>

          {status === "connected" && (
            <Switch
              className="data-[state=checked]:bg-[#4F46E5]"
              checked={enabled}
              onCheckedChange={onToggle}
            />
          )}
        </div>

        <div>
          <h4 className="mb-2 text-base font-semibold text-white">{name}</h4>
          <p className="mt-1 text-xs leading-[150%] text-[#909296]">{description}</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#2F2F2F]" />

      {/* Actions */}
      {status === "available" ? (
        <div className="px-4 py-3 text-left sm:text-right">
          <button
            onClick={onConnect}
            disabled={loading}
            className="w-full text-left text-sm font-semibold leading-[140%] tracking-[0.07px] text-white hover:underline disabled:opacity-50 sm:w-auto sm:text-right"
          >
            {loading ? "Connecting..." : "Connect"}
          </button>
        </div>
      ) : (
        <div className="px-4 py-3 text-left sm:text-right">
          <button
            onClick={onView}
            className="w-full text-left text-sm font-semibold leading-[140%] tracking-[0.07px] text-white hover:underline disabled:opacity-50 sm:w-auto sm:text-right"
          >
            View Integration
          </button>
        </div>
      )}
    </div>
  );
}
