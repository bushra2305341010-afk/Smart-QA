import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandMark } from "./BrandMark";
import { NavLinks } from "./NavRail";

/** Phone navigation: a menu button that opens the same links in a slide-over drawer. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button type="button" className="icon-btn md:hidden" aria-label="Open navigation">
          <Menu aria-hidden="true" className="h-5 w-5" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-slate-950/50 motion-safe:animate-[fade-in_150ms_ease-out]" />
        <Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col gap-4 bg-sidebar p-3 text-sidebar-text shadow-2xl motion-safe:animate-[slide-in_200ms_ease-out]">
          <div className="flex items-center justify-between">
            <Dialog.Title className="m-0 text-white">
              <BrandMark withName />
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close navigation"
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-lg text-sidebar-text hover:bg-white/10"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Go to another screen</Dialog.Description>
          <nav aria-label="Main (menu)" className="flex flex-1 flex-col">
            <NavLinks variant="drawer" onNavigate={() => setOpen(false)} />
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
