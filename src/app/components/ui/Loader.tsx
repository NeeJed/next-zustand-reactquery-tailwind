import React from "react";

interface ILoaderProps {
  size?: "sm" | "md" | "lg";
  text?: string;
}

const Loader = ({ size = "md", text = "Загрузка..." }: ILoaderProps) => {
  const sizesClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4">
      <div
        className={`${sizesClasses[size]} border-4 border-gray-300 dark:border-gray-600 border-t-blue-500 dark:border-t-blue-400 rounded-full animate-spin`}
        role="status"
        aria-label="Загрузка"
      ></div>
      {text && (
        <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
          {text}
        </p>
      )}
    </div>
  );
};

export default Loader;
