import { useEffect, useRef } from "react";
import { FileText, Home } from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

function SidebarControls() {
  const { state, isMobile, openMobile } = useSidebar();
  const trigger = useRef<HTMLButtonElement>(null);
  const wasMobileOpen = useRef(false);

  useEffect(() => {
    if (wasMobileOpen.current && !openMobile) trigger.current?.focus();
    wasMobileOpen.current = openMobile;
  }, [openMobile]);

  return (
    <>
      <SidebarTrigger ref={trigger} />
      <p role="status">
        {isMobile
          ? `Mobile navigation ${openMobile ? "open" : "closed"}.`
          : `Sidebar ${state}.`}
      </p>
    </>
  );
}

export default function Preview({ docsBase = "/" }: { docsBase?: string }) {
  return (
    <SidebarProvider className="relative isolate min-h-[280px] w-full overflow-hidden border [&_[data-slot=sidebar-container]]:absolute [&_[data-slot=sidebar-container]]:h-full">
      <Sidebar collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Home">
                  <a href={docsBase}>
                    <Home />
                    <span>Home</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Documentation">
                  <a href={`${docsBase}docs/installation`}>
                    <FileText />
                    <span>Documentation</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <div className="min-w-0 flex-1 space-y-3 p-3">
        <SidebarControls />
        <p className="text-sm text-muted-foreground">
          Use the trigger or Ctrl/Cmd+B. On a narrow screen, the trigger opens a
          navigation drawer.
        </p>
      </div>
    </SidebarProvider>
  );
}
