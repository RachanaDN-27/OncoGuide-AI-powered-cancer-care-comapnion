
import { PageHeader } from "@/components/page-header";
import { ChatClient } from "./client";

export default function ChatPage() {
  return (
    <div className="h-full flex flex-col p-4 sm:p-6 lg:p-8 space-y-4">
      <PageHeader
        title="Emotional Support Chatbot"
        description="A safe space to share your feelings. Our AI companion is here to listen and offer support, 24/7."
      />
      <ChatClient />
    </div>
  );
}
