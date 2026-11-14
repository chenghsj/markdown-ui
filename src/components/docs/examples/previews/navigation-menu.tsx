import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";

export default function NavigationMenuPreview({
  docsBase = "/",
}: {
  docsBase?: string;
}) {
  return (
    <NavigationMenu aria-label="Documentation examples">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent className="w-64 md:w-64">
            <NavigationMenuLink href={`${docsBase}docs/components/button`}>
              Button
            </NavigationMenuLink>
            <NavigationMenuLink href={`${docsBase}docs/components/dialog`}>
              Dialog
            </NavigationMenuLink>
            <NavigationMenuLink href={`${docsBase}docs/components/tooltip`}>
              Tooltip
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href={`${docsBase}docs/installation`}>
            Documentation
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
