"use client";

import PageHeader from "@/components/reusable/PageHeader";
import Image from "next/image";
import { IntegrationCard } from "./IntegrationCard";
import FacebookIcon from "@/components/Icons/ClientDashboardIcon/Home/FacebookIcon";
import GoogleIcon from "@/components/Icons/ClientDashboardIcon/Home/GoogleIcon";
import GoogleIconbig from "@/components/Icons/ClientDashboardIcon/Home/GoogleIconbig";
import StripeIcon from "@/components/Icons/AdminDashboardIcon/customer-management/StripeIcon";
import { useState } from "react";

const cardCls =
  "relative overflow-hidden rounded-2xl border border-[#272725] bg-[#1D1D1D]";

export default function IntregrationContent() {
  const [googleEnabled, setGoogleEnabled] = useState(true);
  const [stripeEnabled, setStripeEnabled] = useState(true);

  return (
    <section className="space-y-4">
      <PageHeader className="mb-6" title="Integrations Settings" />
      <div className={cardCls}>
        <div className="p-6 border-b border-gray">
          <h3 className="text-[#C1C2C5] text-lg font-semibold leading-[160%] ">
            Connected
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 px-6 py-6 sm:grid-cols-2 xl:grid-cols-3">
          <IntegrationCard
            name="Google"
            description="Connect your Google Business account to manage customer reviews effortlessly."
            logo={<GoogleIconbig />}
            status="connected"
            enabled={googleEnabled}
            onToggle={(value) => {
              setGoogleEnabled(value);
              console.log("toggle google", value);
            }}
            onView={() => console.log("view integration")}
          />
          <IntegrationCard
            name="Stripe"
            description="Enables secure payments via cards, Apple Pay, and Google Pay, with real-time status updates."
            logo={<StripeIcon />}
            status="connected"
            enabled={stripeEnabled}
            onToggle={(value) => {
              setStripeEnabled(value);
              console.log("toggle stripe", value);
            }}
            onView={() => console.log("view integration")}
          />
        </div>

        {/* Background image */}
        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-10 w-full opacity-70"
        />
      </div>
      <div className={cardCls}>
        <div className="p-6 border-b border-gray">
          <h3 className="text-[#C1C2C5] text-lg font-semibold leading-[160%] ">
            Available
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 px-6 py-6 sm:grid-cols-2 xl:grid-cols-3">
          <IntegrationCard
            name="Facebook"
            description="Connect your Facebook page to manage customer reviews effortlessly."
            logo={<FacebookIcon />}
            status="available"
            onConnect={() => console.log("connect facebook")}
          />
        </div>

        {/* Background image */}
        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-10 w-full opacity-70"
        />
      </div>
    </section>
  );
}
