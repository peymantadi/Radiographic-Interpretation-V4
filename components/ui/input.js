
import React from "react";
export function Input({ className = "", ...props }) {
  return <input className={["w-full border border-gray-300 rounded-md h-10 px-3 text-sm", className].join(" ")} {...props} />;
}
