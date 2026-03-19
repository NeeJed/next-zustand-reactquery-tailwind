import Link from "next/link";
import React from "react";

const notFound = () => {
  return (
    <div className="flex flex-col gap-3 w-full h-screen items-center justify-center">
      <h1 className="text-6xl mb-4">404 Not Found</h1>
      <p>Could not find requested resource</p>
      <Link
        href="/"
        className="flex justify-center max-w-50 p-2 bg-green-800 hover:bg-green-600"
      >
        Return Home
      </Link>
    </div>
  );
};

export default notFound;
