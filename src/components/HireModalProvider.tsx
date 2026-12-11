"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { track } from "@vercel/analytics/react";
import { HireModal } from "./HireModal";

interface HireModalContextValue {
  openHireModal: (trigger?: HTMLElement | null) => void;
  closeHireModal: () => void;
  isOpen: boolean;
}

const HireModalContext = createContext<HireModalContextValue | null>(null);

export function HireModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [returnFocus, setReturnFocus] = useState<HTMLElement | null>(null);

  const openHireModal = useCallback((trigger?: HTMLElement | null) => {
    setReturnFocus(trigger ?? (document.activeElement as HTMLElement | null));
    track("hire_modal_open");
    setIsOpen(true);
  }, []);

  const closeHireModal = useCallback(() => {
    setIsOpen(false);
    window.requestAnimationFrame(() => returnFocus?.focus());
  }, [returnFocus]);

  return (
    <HireModalContext.Provider value={{ openHireModal, closeHireModal, isOpen }}>
      {children}
      <HireModal />
    </HireModalContext.Provider>
  );
}

export function useHireModal() {
  const context = useContext(HireModalContext);
  if (!context) {
    throw new Error("useHireModal must be used within HireModalProvider");
  }
  return context;
}
