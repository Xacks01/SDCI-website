import { PageHeader } from "@/components/shared/PageHeader";
import React from "react";
import { getPayload } from "payload";
import config from "@/payload.config";
import { Tag } from "@/components/ui/Tag";
import { GetInvolvedClient } from "@/components/shared/GetInvolvedClient";

export const revalidate = 60;

import { getSafePayload } from "@/lib/payload";

export default async function GetInvolvedPage() {
  const payload = await getSafePayload();

  // Fetch membership tiers
  const tiersResult = payload
    ? await payload.find({
        collection: "membership-tiers",
        limit: 20,
      }).catch(() => ({ docs: [] }))
    : { docs: [] };

  return (
    <div className="font-sans text-petrol-950 dark:text-neutral-200 bg-neutral-50/10 dark:bg-petrol-950/20 min-h-screen">
      {/* Page Header */}
      <PageHeader label="Join the Community" title="Get Involved" description="SDCI runs on a community of people who believe better decisions come from better evidence, openly discussed." />

      {/* Render the Paystack/interactive client page */}
      <GetInvolvedClient
        tiers={tiersResult.docs}
      />
    </div>
  );
}
