import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow-soft hover:shadow-premium hover:-translate-y-0.5 hover:from-brand-700 hover:to-brand-800",
        emergency:
          "bg-gradient-to-r from-emergency-600 to-emergency-700 text-white shadow-soft hover:shadow-premium hover:-translate-y-0.5 animate-soft-pulse",
        outline:
          "border-2 border-brand-200 bg-white text-brand-700 hover:bg-brand-50 hover:border-brand-300",
        ghost:
          "text-brand-700 hover:bg-brand-50",
        secondary:
          "bg-white text-brand-700 border border-brand-100 shadow-soft hover:shadow-premium hover:-translate-y-0.5",
        whatsapp:
          "bg-[#25D366] text-white shadow-soft hover:bg-[#1ebe5a] hover:shadow-premium hover:-translate-y-0.5",
        link:
          "text-brand-700 underline-offset-4 hover:underline rounded-md",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 py-3 text-base",
        xl: "h-14 px-10 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
