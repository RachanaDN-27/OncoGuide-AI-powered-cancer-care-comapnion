
import { PageHeader } from "@/components/page-header";
import { GuidanceClient } from "./client";

export default function GuidancePage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <PageHeader
        title="Personalized Guidance"
        description="Get AI-driven advice tailored to your specific needs. Fill in your details below to generate your personalized plan."
      />
      <GuidanceClient />
    </div>
  );
}
