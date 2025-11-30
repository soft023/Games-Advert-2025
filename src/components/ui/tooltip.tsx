import {
  Tooltip as ChakraTooltip,
  Portal,
  TooltipProps as ChakraTooltipBaseProps,
} from "@chakra-ui/react";
import * as React from "react";

export interface TooltipProps {
  content: string | React.ReactNode; // string or JSX
  children: React.ReactNode; // element to wrap
  showArrow?: boolean;
  portalled?: boolean;
  portalRef?: React.RefObject<HTMLElement>;
  disabled?: boolean;
  // Optional Chakra Tooltip props except `label`
  tooltipProps?: Omit<ChakraTooltipBaseProps, "label">;
}

export const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  function Tooltip(
    {
      content,
      children,
      showArrow = false,
      disabled,
      portalled = true,
      portalRef,
      tooltipProps,
    },
    ref
  ) {
    if (disabled) return <>{children}</>;

    // If content is string, use label. Otherwise render JSX inside children
    const tooltipInner =
      typeof content === "string" ? (
        <ChakraTooltip hasArrow={showArrow} label={content} {...tooltipProps}>
          {children}
        </ChakraTooltip>
      ) : (
        <ChakraTooltip hasArrow={showArrow} {...tooltipProps}>
          <span>{content}</span>
          {children}
        </ChakraTooltip>
      );

    return portalled ? (
      <Portal containerRef={portalRef}>{tooltipInner}</Portal>
    ) : (
      tooltipInner
    );
  }
);
