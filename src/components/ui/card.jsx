import * as React from "react";
import { cn } from "../../lib/utils";

export const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("rounded-xl border bg-white text-gray-900 shadow", className)}
    {...props}
  />
));
Card.displayName = "Card";

export const CardHeader = ({ className, ...props }) => (
  <div
    className={cn("p-6 border-b border-gray-200", className)}
    {...props}
  />
);

export const CardContent = ({ className, ...props }) => (
  <div className={cn("p-6", className)} {...props} />
);

export const CardFooter = ({ className, ...props }) => (
  <div
    className={cn("p-6 border-t border-gray-200 flex items-center justify-end", className)}
    {...props}
  />
);
