// import {
//   Tooltip as ChakraTooltip,
//   Portal,
//   TooltipProps as ChakraTooltipBaseProps,
// } from "@chakra-ui/react";
// import * as React from "react";

// export interface TooltipProps extends Omit<ChakraTooltipBaseProps, "label"> {
//   showArrow?: boolean;
//   portalled?: boolean;
//   portalRef?: React.RefObject<HTMLElement | null>;
//   content: React.ReactNode; // JSX allowed
//   disabled?: boolean;
// }

// export const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
//   function Tooltip(props, ref) {
//     const {
//       showArrow = false,
//       children,
//       disabled,
//       portalled = true,
//       content,
//       portalRef,
//       ...rest
//     } = props;

//     if (disabled) return <>{children}</>;

//     const tooltipComponent = (
//       <ChakraTooltip hasArrow={showArrow} {...rest}>
//         <span>{content}</span> {/* fixed */}
//         {children}
//       </ChakraTooltip>
//     );

//     return portalled ? (
//       <Portal containerRef={portalRef}>{tooltipComponent}</Portal>
//     ) : (
//       tooltipComponent
//     );
//   }
// );
