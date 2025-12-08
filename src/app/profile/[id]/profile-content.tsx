"use client";

import Button from "@/src/components/common/button";
import Input from "@/src/components/common/input";
import { Loader } from "@/src/components/common/loader";
import Title from "@/src/components/common/title";
import { LINKS, siteConfig } from "@/src/config/site.config";
import { useUserStore } from "@/src/store/use-user-store";
import { notFound, useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/shallow";

function ProfileContent() {
  const { resetUser, updateUser, id, isHydrated, email, nickname } =
    useUserStore(
      useShallow((state) => ({
        resetUser: state.resetUser,
        updateUser: state.updateUser,
        id: state.id,
        email: state.email,
        nickname: state.nickname,
        isHydrated: state.isHydrated,
      }))
    );
  const router = useRouter();
  const params = useParams();
  const [isNicknameInput, setIsNicknameInput] = useState<boolean>(false);
  const [nicknameInputValue, setNicknameInputValue] =
    useState<string>(nickname);
  const [isLogout, setIsLogout] = useState<boolean>(false);
  const nicknameRef = useRef(null);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    if (params.id !== String(id) && !isLogout) {
      notFound();
    }
  }, [isHydrated, params.id, id, isLogout]);

  if (!isHydrated) {
    return <Loader />;
  }

  return (
    <div className="space-y-15 w-fit">
      <Title>{siteConfig.profilePage.title}</Title>
      <div className="text-xl space-y-3">
        <p>
          <b>Ваша почта:</b> {email}
        </p>
        <div className="space-x-3 flex items-center" ref={nicknameRef}>
          <b>Ваше имя пользователя:</b>
          {nickname && !isNicknameInput && (
            <>
              <p className="mr-15">{nickname}</p>
              <Button type="button" onClick={() => setIsNicknameInput(true)}>
                Изменить
              </Button>
            </>
          )}
          {isNicknameInput && (
            <Input
              placeholder="Введите имя"
              theme="dark"
              name="nickname"
              value={nicknameInputValue}
              onChange={({ target }) => setNicknameInputValue(target.value)}
            />
          )}
          {!nickname && !isNicknameInput && (
            <Button
              type="button"
              styles="text-lg"
              onClick={() => setIsNicknameInput(true)}
            >
              Указать
            </Button>
          )}
        </div>
      </div>
      <div className="float-right space-x-10 text-xl">
        <Button
          type="button"
          styles="bg-(--dark-color) text-(--light-color)"
          onClick={() => {
            updateUser({ id, nickname: nicknameInputValue });
            setIsNicknameInput(false);
          }}
        >
          Сохранить
        </Button>
        <Button
          type="button"
          onClick={() => {
            router.replace(LINKS.HOME);
            setIsLogout(true);
            resetUser();
          }}
        >
          Выйти
        </Button>
      </div>
    </div>
  );
}

export default ProfileContent;
