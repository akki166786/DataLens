"use client";

import { useState, useEffect } from "react";

/**
 * Debounces a value. Updates only after `delay` ms of no changes.
 * Used for search input to avoid excessive filter/sort recomputation.
 */
export function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
