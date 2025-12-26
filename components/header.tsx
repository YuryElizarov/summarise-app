'use client'
import React from 'react';
import {usePathname} from "next/navigation";
import Link from "next/link";
import {Button} from "@/components/ui/button";
import {cn} from "@/lib/utils";

const navItems = [
  { href: "/", label: "New summary" },
  { href: "/summarise", label: "Latest summary" },
  { href: "/history", label: "History" },
];

function Header() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-center items-center w-full px-4 py-1 gap-2">
      <Link href={'/'} className="flex font-base">
        Summarise
      </Link>
      {
        navItems.map((navItem, id) => {
          const isActive = navItem.href === pathname;
          return <Button asChild key={id}
                         variant={isActive ? "default" : "ghost"}
                         className={cn(!isActive && "text-muted-foreground")}
          >
            <Link href={navItem.href}>{navItem.label}</Link>
          </Button>
        })
      }
    </header>
  );
}

export default Header;
