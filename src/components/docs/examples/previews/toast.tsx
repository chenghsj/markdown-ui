import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";

export default function ToastPreview() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast("Changes saved", {
          description: "Your preferences are up to date.",
          action: { label: "Undo", onClick: () => toast("Changes reverted") },
        })
      }
    >
      Show toast
    </Button>
  );
}
