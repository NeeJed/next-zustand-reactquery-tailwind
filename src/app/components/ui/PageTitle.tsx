import React, { memo } from "react";

interface IPageTitleProps {
  title: string;
}

const PageTitle = memo(({ title }: IPageTitleProps) => {
  return <h1 className="text-3xl font-light text-blue-200">{title}</h1>;
});

export default PageTitle;
