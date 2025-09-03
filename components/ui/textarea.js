
import React from "react";
export function Textarea({ className = "", ...props }) {
  return <textarea className={["w-full border border-gray-300 rounded-md px-3 py-2 text-sm", className].join(" ")} {...props} />;
}
