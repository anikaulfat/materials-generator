"use client";

import { cn } from "@/lib/utils";
import * as React from "react";
import CircleCrossIcon from "./icons/circle-cross-icon";

type ModalContextType = {
  open: boolean;
  setOpen: (open: boolean) => void;
  onClose: () => void;
};

const ModalContext = React.createContext<ModalContextType | null>(null);

interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      children,
      defaultOpen = false,
      open: controlledOpen,
      onOpenChange,
      ...props
    },
    ref
  ) => {
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
    const open = controlledOpen ?? internalOpen;

    const setOpen = (value: boolean) => {
      if (controlledOpen === undefined) setInternalOpen(value);
      onOpenChange?.(value);
    };

    const onClose = () => setOpen(false);

    React.useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape" && open) onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    React.useEffect(() => {
      if (open) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
      return () => {
        document.body.style.overflow = "";
      };
    }, [open]);

    return (
      <ModalContext.Provider value={{ open, setOpen, onClose }}>
        {open ? (
          <div ref={ref} {...props}>
            {children}
          </div>
        ) : null}
      </ModalContext.Provider>
    );
  }
);
Modal.displayName = "Modal";

interface ModalTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  asChild?: boolean;
}

const ModalTrigger = React.forwardRef<HTMLButtonElement, ModalTriggerProps>(
  ({ children, asChild = false, ...props }, ref) => {
    const context = React.useContext(ModalContext);
    if (!context) throw new Error("ModalTrigger must be used within a Modal");

    const { setOpen } = context;

    if (
      asChild &&
      React.isValidElement<{ onClick?: (e: React.MouseEvent) => void }>(
        children
      )
    ) {
      return React.cloneElement(children, {
        ...props,
        onClick: (e: React.MouseEvent) => {
          children.props.onClick?.(e);
          setOpen(true);
        },
      });
    }

    return (
      <button ref={ref} type="button" onClick={() => setOpen(true)} {...props}>
        {children}
      </button>
    );
  }
);
ModalTrigger.displayName = "ModalTrigger";

interface ModalContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  isIcon?: boolean;
}

const ModalContent = React.forwardRef<HTMLDivElement, ModalContentProps>(
  ({ children, className, isIcon = true, ...props }, ref) => {
    const context = React.useContext(ModalContext);
    if (!context) throw new Error("ModalContent must be used within a Modal");

    const { open, onClose } = context;
    const contentRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      if (!open) return;

      const focusableElements =
        contentRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
      if (focusableElements?.length) focusableElements[0].focus();

      const handleTabKey = (e: KeyboardEvent) => {
        if (e.key !== "Tab" || !focusableElements) return;
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          last.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      };
      contentRef.current?.addEventListener("keydown", handleTabKey);
      return () =>
        contentRef.current?.removeEventListener("keydown", handleTabKey);
    }, [open]);

    React.useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (
          contentRef.current &&
          !contentRef.current.contains(e.target as Node)
        ) {
          onClose();
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, [open, onClose]);

    if (!open) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000B2]">
        <div
          ref={(el) => {
            contentRef.current = el;
            if (typeof ref === "function") ref(el);
            else if (ref)
              (ref as React.MutableRefObject<HTMLDivElement | null>).current =
                el;
          }}
          role="dialog"
          aria-modal="true"
          className={cn(
            "relative bg-white rounded-[20px] w-full max-w-[600px] overflow-hidden animate-in fade-in-0 zoom-in-95 duration-300 p-4 mx-[20px]",
            className
          )}
          {...props}
        >
          {isIcon ? (
            <button
              type="button"
              onClick={onClose}
              className="absolute right-[10px] top-[10px] lg:right-[18px] lg:top-[18px]  focus:outline-none cursor-pointer"
              aria-label="Close"
            >
              <CircleCrossIcon className="w-[20px] h-[20px] lg:w-[32px] lg:h-[32px] " />
              <span className="sr-only">Close</span>
            </button>
          ) : null}
          {children}
        </div>
      </div>
    );
  }
);
ModalContent.displayName = "ModalContent";

export { Modal, ModalContent, ModalTrigger };
