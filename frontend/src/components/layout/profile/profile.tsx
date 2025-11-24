import ProfileContent from "./profile-content";
import { ProfileHeader } from "./profile-header";
import { ScrollArea } from "../../ui/scroll-area";

export default function Profile() {
  return (
    <div className=" mx-auto space-y-6 px-4 py-10">
      <ScrollArea className=" h-[calc(100dvh-4rem)] w-full rounded-md border ">
        <ProfileHeader />
        <ProfileContent />
      </ScrollArea>
    </div>
  );
}
