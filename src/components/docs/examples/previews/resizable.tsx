import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";

export default function Preview() {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="min-h-[200px] w-full border"
    >
      <ResizablePanel defaultSize="40%" minSize="20%">
        <div className="flex h-full items-center justify-center p-4">Notes</div>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize panels" />
      <ResizablePanel defaultSize="60%" minSize="20%">
        <div className="flex h-full items-center justify-center p-4">
          Preview
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
