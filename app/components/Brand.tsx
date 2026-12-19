export default function Brand({
  className = "",
  as: Tag = "span",
}: {
  className?: string;
  as?: "span" | "strong" | "div";
}) {
  return <Tag className={`font-brand ${className}`}>Grolow</Tag>;
}
