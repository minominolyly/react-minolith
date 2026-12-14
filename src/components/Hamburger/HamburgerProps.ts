import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseHamburgerProps from "./BaseHamburgerProps";

export default interface HamburgerProps<
  BaseComponentColorNameType extends string,
>
  extends
    ClassAttributes<HTMLButtonElement>,
    HTMLAttributes<HTMLButtonElement>,
    BaseHamburgerProps<BaseComponentColorNameType> {}
