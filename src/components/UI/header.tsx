"use client";

import Image from "next/image";
import logo from "../../../public/logo.svg";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/src/config/site.config";
import Button from "../common/button";
import AuthModal from "./authModal";
import { useState } from "react";

export function Header() {
  const pathname = usePathname();

  const [modalIsOpen, setModalIsOpen] = useState(false);

  return (
    <header className="flex items-center fixed top-0 left-0 w-[100%] px-[12vw] py-1.5 text-lg bg-(--header-color)">
      <Link href="/" className="mr-40">
        <Image
          alt={`${siteConfig.title} logo`}
          src={logo}
          className="dark:invert min-w-40"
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
                isActive ? "font-extrabold text-purple-300" : ""
              } text-nowrap hover:text-green-300 p-2.5`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      <Button
        type="button"
        styles="ml-auto"
        onClick={() => setModalIsOpen(true)}
      >
        Войти
      </Button>
      {modalIsOpen && <AuthModal setModalIsOpen={setModalIsOpen} />}
    </header>
  );
}
