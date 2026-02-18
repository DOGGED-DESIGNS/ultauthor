"use client";

import {
  BookAIcon,
  ChevronRight,
  Folder,
  Forward,
  MoreHorizontal,
  SquareTerminal,
  Trash2,
  UserCircle,
  type LucideIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Category } from "@/generated/prisma/client";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Link from "next/link";

const items = {
  title: "Category",
  url: "#",
  icon: SquareTerminal,
  isActive: true,
};

export function NavProjects({
  category,
}: {
  category: { title: string; url: string }[];
}) {
  const { isMobile } = useSidebar();

  const pathname = usePathname();
  // const isActive = pathname.endsWith(subItem.title);
  const segments = pathname.split("/").filter(Boolean); // ["dashboard", "category", "Relationship"]
  const lastSegment = segments[segments.length - 1]; // "Relationship"

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Explore Categories & Roles</SidebarGroupLabel>
      <SidebarMenu>
        {/* category */}
        <Collapsible
          // key={projects.name}
          asChild
          defaultOpen={items.isActive}
          className="group/collapsible"
        >
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton tooltip={"Category"}>
                <BookAIcon />
                <span>Category</span>
                <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub>
                {category.map((item) => (
                  <SidebarMenuSubItem key={item.title}>
                    <SidebarMenuSubButton asChild>
                      <Link
                        className={cn(
                          "",
                          lastSegment === item.title &&
                            "bg-primary hover:bg-primary/90 text-white",
                        )}
                        href={item.url}
                      >
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>

          {/* This is the second */}
        </Collapsible>

        {/* Roles */}

        <SidebarMenuItem>
          <SidebarMenuButton className="text-sidebar-foreground/70">
            <MoreHorizontal className="text-sidebar-foreground/70" />
            <span>More</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
