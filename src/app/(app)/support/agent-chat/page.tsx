
import { PageHeader } from "@/components/page-header";
import { AgentChatClient } from "./client";

export default function AgentChatPage() {
  return (
    <div className="h-full flex flex-col p-4 sm:p-6 lg:p-8 space-y-4">
      <PageHeader
        title="Live Support Chat"
        description="You are now connected with a support specialist."
      />
      <AgentChatClient />
    </div>
  );
}
