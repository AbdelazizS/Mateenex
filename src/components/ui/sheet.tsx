"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const Sheet = DialogPrimitive.Root;
const SheetTrigger = DialogPrimitive.Trigger;
const SheetClose = DialogPrimitive.Close;

function SheetContent({
  className,
  children,
  open,
  rtl = false,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & { open: boolean; rtl?: boolean }) {
  // Anchored with the logical `end-0` so it sits on the same side as the
  // menu trigger in both directions (trigger is last-in-row, which flex
  // already mirrors to the visual left under dir="rtl"). The slide-in
  // offset is driven explicitly by `rtl` since motion's `x` is a physical
  // transform, not a logical one — it won't flip on its own.
  const offscreenX = rtl ? "-100%" : "100%";
  return (
    <DialogPrimitive.Portal forceMount>
      <AnimatePresence>
        {open && (
          <>
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[70] bg-primary-dark/60 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </DialogPrimitive.Overlay>
            <DialogPrimitive.Content asChild forceMount {...props}>
              <motion.div
                className={cn(
                  "fixed inset-y-0 end-0 z-[80] flex h-full w-full max-w-sm flex-col bg-primary-dark shadow-2xl outline-none",
                  className
                )}
                initial={{ x: offscreenX }}
                animate={{ x: 0 }}
                exit={{ x: offscreenX }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {children}
                <DialogPrimitive.Close className="absolute end-6 top-6 rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary">
                  <X className="h-5 w-5" />
                  <span className="sr-only">Close</span>
                </DialogPrimitive.Close>
              </motion.div>
            </DialogPrimitive.Content>
          </>
        )}
      </AnimatePresence>
    </DialogPrimitive.Portal>
  );
}

export { Sheet, SheetTrigger, SheetContent, SheetClose };
