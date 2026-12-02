import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      offset={{
        bottom: "calc(24px + env(safe-area-inset-bottom, 0px))",
        right: "calc(24px + env(safe-area-inset-right, 0px))",
        left: "calc(24px + env(safe-area-inset-left, 0px))",
      }}
      mobileOffset={{
        bottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
        right: "calc(16px + env(safe-area-inset-right, 0px))",
        left: "calc(16px + env(safe-area-inset-left, 0px))",
      }}
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
