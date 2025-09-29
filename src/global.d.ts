// design_system
declare module "design_system/Theme" {
  import type { MantineThemeOverride } from "@mantine/core";
  const theme: MantineThemeOverride;
  export default theme;
}

declare module "design_system/ThemeFromTokens" {
  import type { MantineThemeOverride } from "@mantine/core";
  export function themeFromTokens(tokens: any): MantineThemeOverride;
}

declare module "design_system/Tokens" {
  const tokens: any;
  export default tokens;
}

// ✅ Instead of redefining DSButtonProps here, import it from exposed types
declare module "design_system/Button" {
  import type { DSButtonProps } from "design_system/types";
  const Button: React.FC<DSButtonProps>;
  export default Button;
}

declare module "design_system/Input" {
  import type { TextInputProps } from "@mantine/core";
  const Input: React.FC<TextInputProps>;
  export default Input;
}

declare module "design_system/Layout" {
  import React from "react";
  const Layout: React.FC<{ children: React.ReactNode }>;
  export default Layout;
}

declare module "design_system/Card" {
  import type { CardProps } from "@mantine/core";
  const Card: React.FC<CardProps>;
  export default Card;
}

// ✅ New: bring in shared types directly
declare module "design_system/types" {
  import type { ButtonProps } from "@mantine/core";
  import type { ButtonHTMLAttributes } from "react";

  export type DSButtonProps = ButtonProps &
    ButtonHTMLAttributes<HTMLButtonElement> & {
      tone?: "primary" | "neutral";
    };
}
