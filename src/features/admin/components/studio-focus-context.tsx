"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type StudioFocusContextValue = Readonly<{
  focusMode: boolean;
  setFocusMode: (next: boolean | ((prev: boolean) => boolean)) => void;
}>;

const StudioFocusContext = createContext<StudioFocusContextValue>({
  focusMode: false,
  setFocusMode: () => {},
});

/**
 * Coordinates distraction-free writing mode between the Studio navigation shell
 * and nested editorial workspaces without unmounting editor instances.
 */
export function StudioFocusProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [focusMode, setFocusMode] = useState(false);

  return (
    <StudioFocusContext.Provider value={{ focusMode, setFocusMode }}>
      {children}
    </StudioFocusContext.Provider>
  );
}

export function useStudioFocus(): StudioFocusContextValue {
  return useContext(StudioFocusContext);
}
