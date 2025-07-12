"use client";

import React, { useRef, useLayoutEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

interface RangeProps {
  min: number;
  max: number;
  value: number;
  disabled?: boolean;
  handleChange?: (value: number) => void;
  className?: string;
}

const Range = ({
  min,
  max,
  value,
  disabled,
  handleChange,
  className,
}: RangeProps) => {
  const rangeElement = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    if (rangeElement.current) {
      if (value !== 0) {
        const tempSliderValue = rangeElement.current.value;
        const progress =
          (Number(tempSliderValue) / Number(rangeElement.current.max)) * 100;

        rangeElement.current.style.background = `linear-gradient(
          90deg,
          #FBDBBE 0%,
          #ECAEBD ${progress / 2}%,
          #B3A4CB ${progress}%,
          transparent ${progress}%,
          transparent 100%
        )`;

        rangeElement.current.style.setProperty(
          "--thumb-x-translate",
          value < (min + max) / 2 && value !== min
            ? "-3px"
            : value > (min + max) / 2
            ? "3px"
            : "0px"
        );
      } else {
        rangeElement.current.style.background =
          "linear-gradient(90deg, #FBDBBE 0%, #ECAEBD 1%, #B3A4CB 2%,transparent 3% ,transparent 100%)";
      }
    }
  }, [value]);

  return (
    <div id="range-wrapper" className={twMerge("w-full md:auto", className)}>
      {value !== 0 && <span id="range-value">{value}</span>}
      <input
        ref={rangeElement}
        type="range"
        min={min}
        value={value}
        max={max}
        onChange={(e) => handleChange?.(Number(e.target.value))}
        disabled={disabled}
      />
    </div>
  );
};

export default Range;
