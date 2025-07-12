import React from "react";

interface CheckboxLabelProps {
  paragraph: React.ReactNode;
  input: React.ReactNode;
  id: string;
}

const CheckboxLabel = ({ paragraph, input, id }: CheckboxLabelProps) => {
  return (
    <label
      htmlFor={id}
      className="peer flex items-center gap-3 cursor-pointer"
      aria-checked
    >
      {input}
      <div className="w-4 h-4 rounded-full border-5 border-white peer-checked:border-primary-500 bg-transparent inline-block items-center relative">
        <div className="w-2 h-2 rounded-full bg-primary-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 transition-opacity"></div>
      </div>
      {paragraph}
    </label>
  );
};

export default CheckboxLabel;
