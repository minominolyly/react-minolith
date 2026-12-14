import type { ClassAttributes, LiHTMLAttributes } from "react";
import type BaseOrderedListItemProps from "./BaseOrderedListItemProps";

export default interface OrderedListItemProps<
  BaseComponentColorNameType extends string,
>
  extends
    ClassAttributes<HTMLLIElement>,
    LiHTMLAttributes<HTMLLIElement>,
    BaseOrderedListItemProps<BaseComponentColorNameType> {}
