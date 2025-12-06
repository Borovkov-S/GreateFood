"use client";

import Button from "@/src/components/common/button";
import Title from "@/src/components/common/title";
import { LINKS, siteConfig } from "@/src/config/site.config";
import { useUserStore } from "@/src/store/use-user-store";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useShallow } from "zustand/shallow";

function ProfileContent() {
  const { resetUser, id, isHydrated } = useUserStore(
    useShallow((state) => ({
      resetUser: state.resetUser,
      id: state.id,
      isHydrated: state.isHydrated,
    }))
  );
  const router = useRouter();
  const params = useParams();

  const profileId = params?.id;

  useEffect(() => {
    if (!isHydrated) return;
    if (!profileId) return;

    if (!id || id !== profileId) {
      router.replace(LINKS.HOME);
    }
  }, [router, id, isHydrated, profileId]);

  if (!isHydrated) return null;
  if (!profileId) return null;

  if (!id || id !== profileId) return null;

  return (
    <div>
      <Title>{siteConfig.profilePage.title}</Title>
      <Button
        type="button"
        onClick={() => {
          router.replace(LINKS.HOME);
          resetUser();
        }}
      >
        Выйти
      </Button>
    </div>
  );
}

export default ProfileContent;
