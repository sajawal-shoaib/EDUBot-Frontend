import { cn } from "../utils/cn";

/**
 * <Container>...</Container>          -> max-w-7xl (default, matches landing sections)
 * <Container size="narrow">...</Container>  -> max-w-4xl (matches FAQ)
 */
const SIZES = {
  default: "max-w-7xl",
  narrow: "max-w-4xl",
  wide: "max-w-screen-2xl",
};

export function Container({ size = "default", className, children, ...props }) {
  return (
    <div className={cn("mx-auto px-6", SIZES[size], className)} {...props}>
      {children}
    </div>
  );
}

export default Container;
