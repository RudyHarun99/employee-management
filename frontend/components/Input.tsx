"use client";

import React, { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export const Input: React.FC<InputProps> = ({
  label,
  className,
  ...props
}) => {
  return (
    <div className="flex flex-col">
      {label && <label className="mb-1 font-semibold text-gray-700">{label}</label>}
      <input
        {...props}
        className={`p-2 rounded bg-white text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className || ""}`}
      />
    </div>
  );
};
