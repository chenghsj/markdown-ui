import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Preview() {
  return (
    <Tabs defaultValue="write" className="w-full max-w-sm">
      <TabsList aria-label="Editor mode">
        <TabsTrigger value="write">Write</TabsTrigger>
        <TabsTrigger value="preview">Preview</TabsTrigger>
      </TabsList>
      <TabsContent value="write" className="border-t pt-4">
        # A place for your ideas
      </TabsContent>
      <TabsContent value="preview" className="border-t pt-4">
        <h3 className="font-bold">A place for your ideas</h3>
      </TabsContent>
    </Tabs>
  );
}
