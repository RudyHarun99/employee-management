import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "warning" | "danger";
  className?: string;
};

export const Button = ({
  children,
  onClick,
  variant = "primary",
  className = "",
}: ButtonProps) => {
  const base = "px-4 py-2 rounded font-semibold transition-colors";
  let color = "";

  switch (variant) {
    case "primary":
      color = "bg-blue-600 text-white hover:bg-blue-700";
      break;
    case "warning":
      color = "bg-yellow-400 text-black hover:bg-yellow-500";
      break;
    case "danger":
      color = "bg-red-500 text-white hover:bg-red-600";
      break;
    default:
      color = "bg-gray-500 text-white hover:bg-gray-600";
  }

  return (
    <button className={`${base} ${color} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};
