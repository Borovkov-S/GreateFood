import { siteConfig } from "@/src/config/site.config";
import { Metadata } from "next";
import ProfileContent from "./profile-content";

export const metadata: Metadata = {
  title: siteConfig.profilePage.title,
};

function ProfilePage() {
  return <ProfileContent />;
}

export default ProfilePage;
