
import React from "react";
export function Switch({ checked, onCheckedChange }) {
  return (
    <input
      type="checkbox"
      role="switch"
      checked={!!checked}
      onChange={(e) => onCheckedChange?.(e.target.checked)}
      className="h-5 w-10 appearance-none bg-gray-300 rounded-full relative outline-none cursor-pointer
      before:content-[''] before:absolute before:top-0.5 before:left-0.5 before:h-4 before:w-4 before:bg-white before:rounded-full before:transition
      checked:bg-black checked:before:translate-x-5"
    />
  );
}
