interface CornerOrnamentsProps {
  size?: "sm" | "md" | "lg";
  opacity?: string;
}

export function CornerOrnaments({ size = "md", opacity = "opacity-40" }: CornerOrnamentsProps) {
  const dim = size === "sm" ? "w-8 h-8" : size === "lg" ? "w-20 h-20" : "w-12 h-12";
  const base = `absolute pointer-events-none border-primary ${dim} ${opacity}`;

  return (
    <>
      <div className={`${base} top-0 left-0 border-t border-l`} />
      <div className={`${base} top-0 right-0 border-t border-r`} />
      <div className={`${base} bottom-0 left-0 border-b border-l`} />
      <div className={`${base} bottom-0 right-0 border-b border-r`} />
      {/* Inner diamond dot at each corner */}
      <div className="absolute top-2 left-2 w-1 h-1 bg-primary/40 rotate-45 pointer-events-none" />
      <div className="absolute top-2 right-2 w-1 h-1 bg-primary/40 rotate-45 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-1 h-1 bg-primary/40 rotate-45 pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-1 h-1 bg-primary/40 rotate-45 pointer-events-none" />
    </>
  );
}
