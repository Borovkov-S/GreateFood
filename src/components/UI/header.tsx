"use client";

import Image from "next/image";
import logo from "../../../public/logo.svg";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LINKS, siteConfig } from "@/src/config/site.config";
import Button from "../common/button";
import AuthModal from "./authModal";
import { useState } from "react";
import { useUserStore } from "@/src/store/use-user-store";
import { useShallow } from "zustand/shallow";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { email, nickname, id } = useUserStore(
    useShallow((state) => ({
      email: state.email,
      nickname: state.nickname,
      id: state.id,
    }))
  );

  const [modalIsOpen, setModalIsOpen] = useState(false);

  return (
    <header className="flex items-center fixed top-0 left-0 w-[100%] px-[12vw] py-1.5 text-lg bg-(--dark-color) text-(--light-color)">
      <Link href="/" className="mr-40">
        <Image
          alt={`${siteConfig.homePage.title} logo`}
          src={logo}
          className="invert min-w-40"
          width="100"
          height="50"
          priority
        />
      </Link>
      <nav className="flex gap-x-2.5">
        {siteConfig.navItems.map(({ href, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              href={href}
              key={href}
              className={`${
                isActive ? "font-extrabold underline" : ""
              } text-nowrap hover:text-(--hover-color) p-2.5`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      <Button
        type="button"
        styles="ml-auto"
        onClick={() => {
          if (!email && !nickname) {
            setModalIsOpen(true);
          } else {
            router.push(LINKS.PROFILE(id));
          }
        }}
      >
        {nickname ? nickname : email ? email : "Войти"}
      </Button>
      {modalIsOpen && (
        <AuthModal
          setModalIsOpen={setModalIsOpen}
          styles="text-(--dark-color)"
        />
      )}
    </header>
  );
}
