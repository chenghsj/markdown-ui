import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ toastOptions, ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="system"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      {...props}
      toastOptions={{
        ...toastOptions,
        classNames: {
          ...toastOptions?.classNames,
          toast: `font-mono! rounded-none! shadow-none! ${toastOptions?.classNames?.toast ?? ""}`,
          actionButton: `h-auto! min-h-8! gap-[0.75ch]! rounded-none! border-0! bg-transparent! p-[0.5ch]! font-mono! text-xs! font-normal! text-primary! shadow-none! before:text-muted-foreground before:content-['['_/_''] after:text-muted-foreground after:content-[']'_/_''] hover:bg-secondary! focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-[3px] ${toastOptions?.classNames?.actionButton ?? ""}`,
        },
      }}
    />
  );
};

export { Toaster };
export { toast } from "sonner";
