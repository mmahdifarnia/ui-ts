"use client";
import React from "react";
import { twMerge } from "tailwind-merge";

interface ButtonSize {
  width: string;
  height: string;
}

interface ButtonProps {
  className?: string;
  text: string;
  handleClick?: () => void;
  disabled?: boolean;
  twButtonSize?: ButtonSize;
  twInside1Size?: ButtonSize;
  twInside2Size?: ButtonSize;
  type?: "button" | "submit" | "reset";
}

const Button: React.FC<ButtonProps> = ({
  text,
  className,
  handleClick,
  disabled,
  twButtonSize,
  twInside1Size,
  twInside2Size,
  type,
}) => {
  return (
    <div
      className={twMerge(
        "button-wrapper hover:scale-110 transition-all duration-300",
        className
      )}
    >
      <button
        className={twMerge("button", twButtonSize?.width, twButtonSize?.height)}
        onClick={handleClick}
        disabled={disabled}
        type={type}
      >
        <div
          className={twMerge(
            "button-inside1",
            twInside1Size?.width,
            twInside1Size?.height
          )}
        >
          <div
            className={twMerge(
              "button-inside2",
              twInside2Size?.width,
              twInside2Size?.height
            )}
          >
            {text}
          </div>
        </div>
      </button>
      <div className="rect-l" />
      <div className="rect-r" />
    </div>
  );
};

export default Button;
