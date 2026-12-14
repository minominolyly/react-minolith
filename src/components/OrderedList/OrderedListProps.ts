import type { ClassAttributes, OlHTMLAttributes } from "react";
import type BaseOrderedListProps from "./BaseOrderedListProps";

export default interface OrderedListProps<
  BaseComponentColorNameType extends string,
>
  extends
    ClassAttributes<HTMLOListElement>,
    OlHTMLAttributes<HTMLOListElement>,
    BaseOrderedListProps<BaseComponentColorNameType> {}
