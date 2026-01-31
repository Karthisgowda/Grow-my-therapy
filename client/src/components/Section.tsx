import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  bg?: "default" | "white" | "muted" | "sage";
}

export function Section({ id, className, children, bg = "default" }: SectionProps) {
  const bgStyles = {
    default: "bg-background",
    white: "bg-white",
    muted: "bg-[#F5F2ED]", // Slightly darker beige
    sage: "bg-primary/10",
  };

  return (
    <section 
      id={id} 
      className={cn(
        "py-20 md:py-32 w-full relative overflow-hidden",
        bgStyles[bg],
        className
      )}
    >
      <div className="container mx-auto px-6 relative z-10">
        {children}
      </div>
    </section>
  );
}
