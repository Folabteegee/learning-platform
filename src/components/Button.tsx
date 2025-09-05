"use client";

import React, { ReactNode } from "react";

type ButtonProps = {
  label?: string;
  children?: ReactNode; 
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
};

const Button: React.FC<ButtonProps> = ({
  label,
  children,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 rounded-full font-medium text-white transition-all duration-300 shadow-md flex items-center justify-center
        ${disabled ? "bg-gray-300 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600 active:scale-95"}
        ${className}`}
    >
      {children || label}
    </button>
  );
};

export default Button;
