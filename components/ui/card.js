
export function Card({ className = "", ...props }) {
  return <div className={["bg-white border border-gray-200 rounded-xl", className].join(" ")} {...props} />;
}
export function CardHeader({ className = "", ...props }) {
  return <div className={["px-4 pt-4", className].join(" ")} {...props} />;
}
export function CardTitle({ className = "", ...props }) {
  return <h3 className={["text-lg font-semibold", className].join(" ")} {...props} />;
}
export function CardDescription({ className = "", ...props }) {
  return <p className={["text-sm text-gray-500", className].join(" ")} {...props} />;
}
export function CardContent({ className = "", ...props }) {
  return <div className={["px-4 pb-4", className].join(" ")} {...props} />;
}
