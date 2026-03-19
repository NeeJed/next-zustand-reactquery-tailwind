import React from "react";

const template = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {children}
      <div className="flex self-end text-gray-100 opacity-30 mt-10 text-sm">
        Количество просмотров страницы: 1
      </div>
    </>
  );
};

export default template;
