"use client";
import React from "react";

interface TextInputProps {
  label: string;
  placeholder: string;
  value: string;
  type: "text" | "email" | "password" | "number" | "tel" | "url" | "search";
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const TextInput = ({
  label,
  placeholder,
  value,
  type,
  onChange,
}: TextInputProps) => {
  return (
    <div className="flex flex-col gap-y-2 w-full">
      <label htmlFor={label} className="body4-bold text-content-100 text-start">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="body3-regular rounded-xl px-4 py-3 w-full text-xl text-content-300 border-2 border-content-100 bg-tertiary-700/26 focus:outline-none focus:ring-2 focus:ring-content-100"
      />
    </div>
  );
};

export default TextInput;
