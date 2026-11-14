import { Terminal } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Preview() {
  return (
    <Alert>
      <Terminal />
      <AlertTitle>Everything is up to date.</AlertTitle>
      <AlertDescription>Your local changes have been saved.</AlertDescription>
    </Alert>
  );
}
