import * as React from "react";
import { cn } from "../../lib/utils";

export const Button = React.forwardRef(
  (
    { className, variant = "default", size = "default", ...props },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
          {
            default: "bg-blue-600 text-white hover:bg-blue-700",
            outline: "border border-gray-300 bg-white hover:bg-gray-100",
            ghost: "bg-transparent hover:bg-gray-100",
          }[variant],
          {
            default: "h-10 px-4 py-2",
            sm: "h-9 px-3 rounded-md",
            lg: "h-11 px-8 rounded-md",
          }[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
