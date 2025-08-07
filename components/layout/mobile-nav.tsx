"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSelectedLayoutSegment, usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useSession } from "next-auth/react";

import { docsConfig } from "@/config/docs";
import { marketingConfig } from "@/config/marketing";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { ModeToggle } from "./mode-toggle";
import { Separator } from "@/components/ui/separator";

export function NavMobile() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const selectedLayout = useSelectedLayoutSegment();
  const pathname = usePathname();
  const documentation = selectedLayout === "docs";

  const configMap = {
    docs: docsConfig.mainNav,
  };

  const links =
    (selectedLayout && configMap[selectedLayout]) || marketingConfig.mainNav;

  // prevent body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [open]);

  // Close mobile menu when path changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-md p-2 text-foreground/60 hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
          open && "bg-muted"
        )}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <Menu className="h-5 w-5" />
        )}
      </button>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-background/95 backdrop-blur-sm transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
      >
        <div 
          className="fixed left-0 top-16 flex h-[calc(100vh-4rem)] w-full flex-col overflow-y-auto border-t bg-background p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="space-y-6 py-4">
            <div className="px-2">
              <h2 className="mb-2 px-2 text-sm font-semibold tracking-tight">
                Menu
              </h2>
              <div className="space-y-1">
                {links.map((item, index) => (
                  <Link
                    key={index}
                    href={item.disabled ? "#" : item.href}
                    className={cn(
                      "group flex w-full items-center rounded-md px-2 py-2 text-sm font-medium transition-colors",
                      item.disabled
                        ? "cursor-not-allowed opacity-60"
                        : "hover:bg-muted hover:text-primary"
                    )}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <Separator />

            <div className="px-2">
              <h2 className="mb-2 px-2 text-sm font-semibold tracking-tight">
                Account
              </h2>
              <div className="space-y-1">
                {session ? (
                  <Link
                    href="/dashboard"
                    className="group flex w-full items-center rounded-md px-2 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-primary"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="group flex w-full items-center rounded-md px-2 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-primary"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/register"
                      className="group flex w-full items-center rounded-md px-2 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-primary"
                    >
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            </div>

            <Separator />

            <div className="px-2 pt-2">
              <Button className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary">
                <Link href="/apply" className="flex items-center">
                  Apply Now
                  <Icons.arrowRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>

            <div className="px-2 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Theme</span>
                <ModeToggle />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
