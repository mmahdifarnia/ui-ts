"use client";
import React from "react";
import { twMerge } from "tailwind-merge";

interface CheckboxInputProps {
  id: string;
  checked: boolean;
  value: React.InputHTMLAttributes<HTMLInputElement>["value"];
  className?: string;
  handleChange: (value: boolean) => void;
  disabled?: boolean;
}

const CheckboxInput = ({
  id,
  checked,
  value,
  handleChange,
  className,
  disabled,
}: CheckboxInputProps) => {
  return (
    <input
      type="checkbox"
      id={id}
      value={value}
      className={twMerge("hidden", className)}
      onChange={(e) => handleChange(e.target.checked)}
      checked={checked}
      disabled={disabled}
    />
  );
};

export default CheckboxInput;
