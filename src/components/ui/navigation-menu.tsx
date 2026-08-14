"use client";

import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { cn } from "@/lib/utils";

// Real Radix NavigationMenu (Root/List/Item/Trigger/Content/Viewport/Link) —
// the same primitive shadcn/ui's own navigation-menu component wraps. Using
// it (rather than hand-rolled hover/state logic) gets single-open
// enforcement, hover-intent open/close timing, the trigger-to-panel "safe
// area", and keyboard navigation for free instead of re-implementing and
// re-debugging all of it ourselves.
//
// Animation is plain CSS transitions keyed off Radix's own `data-state`
// attribute — Radix's Presence primitive detects the transition and waits
// for it to finish before unmounting, so no Framer AnimatePresence /
// mount-lifecycle fighting.

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Root
    ref={ref}
    className={cn("relative", className)}
    {...props}
  >
    {children}
    <NavigationMenuViewport />
  </NavigationMenuPrimitive.Root>
));
NavigationMenu.displayName = "NavigationMenu";

const NavigationMenuList = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.List
    ref={ref}
    className={cn("flex items-center gap-0.5", className)}
    {...props}
  />
));
NavigationMenuList.displayName = "NavigationMenuList";

const NavigationMenuItem = NavigationMenuPrimitive.Item;

const NavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Trigger
    ref={ref}
    className={cn(
      "group relative inline-flex items-center gap-1 rounded-full border-0 bg-transparent px-4 py-2.5 font-sans text-[15px] font-medium outline-none",
      "focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2",
      className
    )}
    {...props}
  >
    {children}
  </NavigationMenuPrimitive.Trigger>
));
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";

const NavigationMenuContent = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Content
    ref={ref}
    className={cn(
      // No transform here on purpose — Radix sets its own inline transform
      // on this element for slide positioning within the Viewport; a
      // Tailwind transform utility would silently fight it (inline styles
      // always win). No data-state-driven opacity either: unlike Trigger
      // and Viewport, Content never actually gets a data-state attribute
      // in this version — the fade lives on Viewport instead (confirmed
      // reliably reflects open/closed), and each panel's own entrance
      // (MegaMenu's Framer stagger) covers the rest on mount.
      "absolute left-0 top-0 w-[min(90vw,720px)]",
      className
    )}
    {...props}
  />
));
NavigationMenuContent.displayName = "NavigationMenuContent";

const NavigationMenuLink = NavigationMenuPrimitive.Link;

const NavigationMenuViewport = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <div className="absolute left-0 top-full z-40 mt-3 flex justify-center">
    <NavigationMenuPrimitive.Viewport
      ref={ref}
      className={cn(
        "relative h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)]",
        "origin-top overflow-hidden rounded-3xl border border-primary/8 bg-white shadow-lift",
        "opacity-0 data-[state=open]:opacity-100",
        "transition-[width,height,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
        className
      )}
      {...props}
    />
  </div>
));
NavigationMenuViewport.displayName = "NavigationMenuViewport";

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuViewport,
};
