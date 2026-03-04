import { Button } from "@/presentation/external/shadcn/primitives/button";
import type { ButtonHTMLAttributes } from "react";

import { forwardRef } from "react";
type SignInButtonProps = {
  isLoading?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const SignInButton = forwardRef<HTMLButtonElement, SignInButtonProps>(
  ({ children, className, isLoading = false, disabled, ...rest }, ref) => {
    return (
      <Button
        ref={ref}
        className={className}
        disabled={isLoading || disabled}
        {...rest}
      >
        {isLoading ? "Carregando..." : children}
      </Button>
    );
  },
);

SignInButton.displayName = "SignInButton";
