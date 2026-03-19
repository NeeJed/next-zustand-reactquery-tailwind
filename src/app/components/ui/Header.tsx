"use client";
import React from "react";
import Link from "next/link";
import ThemeToggler from "../ThemeToggler";
import { PAGES } from "@/app/lib/constans/pages";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  return (
    <header className="flex justify-between gap-10">
      <nav className="flex justify-between gap-3 p-3 text-blue-600 dark:text-blue-50">
        {PAGES.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className={`hover:text-blue-500 hover:underline hover:underline-offset-8 ${pathname === page.href ? "text-blue-400" : "text-inherit"}`}
          >
            {page.name}
          </Link>
        ))}
      </nav>
      <ThemeToggler />
    </header>
  );
};

export default Header;
