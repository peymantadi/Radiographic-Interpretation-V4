
import React from "react";

export const Button = React.forwardRef(function Button(
  { className = "", variant = "default", size = "md", asChild = false, ...props },
  ref
) {
  const base = "inline-flex items-center justify-center font-medium transition rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    default: "bg-black text-white hover:opacity-90",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-900",
    outline: "border border-gray-300 text-gray-900 hover:bg-gray-50",
  };
  const sizes = {
    xs: "h-7 px-2 text-xs",
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4 text-sm",
    lg: "h-11 px-5 text-base",
  };
  return (
    <button ref={ref} className={[base, variants[variant], sizes[size], className].join(" ")} {...props} />
  );
});
