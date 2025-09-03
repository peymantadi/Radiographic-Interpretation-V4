
export function Badge({ children, variant = "default", className = "" }) {
  const base = "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium";
  const variants = {
    default: "bg-gray-900 text-white",
    secondary: "bg-gray-200 text-gray-900",
  };
  return <span className={[base, variants[variant], className].join(" ")}>{children}</span>;
}
