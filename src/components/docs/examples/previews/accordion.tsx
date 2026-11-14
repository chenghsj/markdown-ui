import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function AccordionPreview() {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full max-w-sm"
      defaultValue="accessibility"
    >
      <AccordionItem value="accessibility">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It follows the WAI-ARIA accordion pattern and supports keyboard
          navigation.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="styling">
        <AccordionTrigger>Can I customize it?</AccordionTrigger>
        <AccordionContent>
          The source lives in your project, ready to adapt to your design
          system.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
