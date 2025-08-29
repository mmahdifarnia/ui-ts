import React from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

interface StarBgProps {
  src: string;
  className?: string;
  draggable?: boolean;
}

const StarBg = ({ src, className, draggable }: StarBgProps) => {
  return (
    <Image
      src={src}
      alt="Mirror & Map"
      fill
      priority
      draggable={draggable}
      className={twMerge(
        "fixed inset-0 w-full object-cover opacity-50 bg-transparent ",
        className
      )}
    />
  );
};

export default StarBg;
