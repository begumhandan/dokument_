import { createFileRoute } from "@tanstack/react-router";
import Profile from "@/components/layout/profile/profile";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DefaultLayout } from "@/layouts/default";

export const Route = createFileRoute("/user")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <DefaultLayout showSidebar={false}>
      <div className="p-6">
        <ScrollArea className="h-[calc(100dvh-14rem)] rounded-md border bg-white p-4 overflow-y-auto">
          <h1 className="text-2xl font-bold mb-6">Profile</h1>

          <Profile />
        </ScrollArea>
      </div>
    </DefaultLayout>
  );
}
