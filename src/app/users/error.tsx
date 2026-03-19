"use client";
import React, { useEffect } from "react";

export interface IErrorParams {
  error: Error & { digest?: string };
  reset: () => void;
}

const error = ({ error, reset }: IErrorParams) => {
  useEffect(() => {
    console.error(error);
  }, []);

  return (
    <div>
      <h2>Something went wrong! OMG!</h2>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
};

export default error;
