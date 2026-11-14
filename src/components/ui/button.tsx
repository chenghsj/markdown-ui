import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

const buttonVariants = cva(
  "inline-flex min-h-6 shrink-0 items-center justify-center gap-0 rounded-none border-0 px-[0.5ch] font-mono text-sm font-normal whitespace-nowrap shadow-none transition-colors focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-[3px] disabled:pointer-events-none disabled:opacity-45 aria-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:mx-[0.5ch] [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-transparent font-bold text-primary before:content-['['_/_''] after:content-[']'_/_''] hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground",
        secondary:
          "bg-secondary text-secondary-foreground before:text-muted-foreground before:content-['['_/_''] after:text-muted-foreground after:content-[']'_/_''] hover:bg-secondary/80 focus-visible:bg-secondary/80",
        outline:
          "bg-transparent text-primary before:text-muted-foreground before:content-['['_/_''] after:text-muted-foreground after:content-[']'_/_''] hover:bg-secondary focus-visible:bg-secondary",
        destructive:
          "bg-transparent text-destructive before:text-muted-foreground before:content-['['_/_''] after:text-muted-foreground after:content-[']'_/_''] hover:bg-secondary focus-visible:bg-secondary",
        ghost:
          "gap-2 bg-transparent px-4 text-primary hover:bg-secondary focus-visible:bg-secondary",
        link: "gap-2 bg-transparent px-4 text-primary underline underline-offset-4 hover:bg-secondary focus-visible:bg-secondary",
      },
      size: {
        default: "h-9 py-2",
        xs: "h-6 text-xs",
        sm: "h-8 text-[0.8125rem]",
        lg: "h-11 px-[1ch] text-base",
        icon: "size-9 p-0 before:hidden after:hidden [&_svg]:mx-0",
        "icon-xs":
          "size-6 p-0 before:hidden after:hidden [&_svg]:mx-0 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-8 p-0 before:hidden after:hidden [&_svg]:mx-0 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-lg":
          "size-11 p-0 before:hidden after:hidden [&_svg]:mx-0 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    compoundVariants: [
      {
        variant: "default",
        size: ["icon", "icon-xs", "icon-sm", "icon-lg"],
        className:
          "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:bg-primary/90",
      },
      {
        variant: ["ghost", "link"],
        className: "[&_svg]:mx-0",
      },
    ],
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
