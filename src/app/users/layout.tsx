import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Пользователи - Tasks Next App",
};

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="grid grid-cols-2 grid-flow-col gap-x-4 w-full grid-cols-[200px_minmax(600px,100%)_200px]">
      <aside className="bg-gray-800 p-2 h-full">
        <Link href="/users" className="hover:text-gray-100">
          Список пользователей
        </Link>
      </aside>
      {children}
    </div>
  );
};

export default layout;
