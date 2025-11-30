"use client";

import {
  IconButton,
  Skeleton,
  Text,
  type IconButtonProps,
  type TextProps,
} from "@chakra-ui/react";
import { ThemeProvider, useTheme } from "next-themes";
import type { ThemeProviderProps } from "next-themes";
import * as React from "react";
import { LuMoon, LuSun } from "react-icons/lu";

/* ------------------------------ Provider ------------------------------ */
export function ColorModeProvider(props: ThemeProviderProps) {
  return (
    <ThemeProvider
      attribute="class"
      disableTransitionOnChange
      enableSystem={false}
      {...props}
    />
  );
}

/* ------------------------------- Hook --------------------------------- */
export type ColorMode = "light" | "dark";

export function useColorMode() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleColorMode = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return {
    colorMode: (resolvedTheme as ColorMode) || "light",
    setColorMode: setTheme,
    toggleColorMode,
  };
}

export function useColorModeValue<T>(light: T, dark: T): T {
  const { colorMode } = useColorMode();
  return colorMode === "dark" ? dark : light;
}

/* ----------------------------- Icon Logic ----------------------------- */
export function ColorModeIcon() {
  const { colorMode } = useColorMode();
  return colorMode === "dark" ? <LuSun /> : <LuMoon />;
}

/* ----------------------------- Button ----------------------------- */
interface ColorModeButtonProps extends Omit<IconButtonProps, "aria-label"> {}

export const ColorModeButton = React.forwardRef<
  HTMLButtonElement,
  ColorModeButtonProps
>(function ColorModeButton(props, ref) {
  const { toggleColorMode } = useColorMode();

  const isClient = typeof window !== "undefined";

  return isClient ? (
    <IconButton
      aria-label="Toggle color mode"
      onClick={toggleColorMode}
      variant="ghost"
      size="sm"
      ref={ref}
      icon={<ColorModeIcon />}
      {...props}
    />
  ) : (
    <Skeleton boxSize="9" />
  );
});

/* --------------------------- Color Wrappers ---------------------------- */

export const LightMode = React.forwardRef<HTMLSpanElement, TextProps>(
  function LightMode(props, ref) {
    return (
      <Text as="span" className="chakra-theme light" ref={ref} {...props} />
    );
  }
);

export const DarkMode = React.forwardRef<HTMLSpanElement, TextProps>(
  function DarkMode(props, ref) {
    return (
      <Text as="span" className="chakra-theme dark" ref={ref} {...props} />
    );
  }
);
