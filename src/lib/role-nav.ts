// src/lib/role-nav.ts
import {
  BadgePlus,
  Newspaper,
  Signature,
  StickyNote,
  type LucideIcon,
} from "lucide-react";

export type SidebarLink = {
  title: string;
  href: string;
  icon?: LucideIcon; // optional, for icons
};

export const ROLE_NAV: Record<"AUTHOR" | "READER", SidebarLink[]> = {
  READER: [
    { title: "Home", href: "/" },
    { title: "Blog", href: "/dashboard/content/posts" },
    { title: "Categories", href: "/dashboard/content/categories" },
  ],
  AUTHOR: [
    { title: "Add Category", href: "/dashboard/category", icon: BadgePlus },
    { title: "OnBoard Writers", href: "/dashboard/authors", icon: Signature },
    {
      title: "Send News_Letter",
      href: "/dashboard/newsletter",
      icon: Newspaper,
    },
    { title: "Make Posts", href: "/dashboard/makeposts", icon: StickyNote },
  ],
};
