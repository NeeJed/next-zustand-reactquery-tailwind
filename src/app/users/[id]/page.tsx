"use client";
import { useParams, usePathname } from "next/navigation";
import React from "react";

const UserPage = () => {
  const pathName = usePathname();
  const params = useParams();
  return (
    <section className="flex flex-col bg-gray-700 p-2">
      <div>ID: {params.id}</div>
    </section>
  );
};

export default UserPage;
