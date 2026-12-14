import type { ClassAttributes, LiHTMLAttributes } from "react";
import type BaseUnorderedListItemProps from "./BaseUnorderedListItemProps";

export default interface UnorderedListItemProps<
  BaseComponentColorNameType extends string,
>
  extends
    ClassAttributes<HTMLLIElement>,
    LiHTMLAttributes<HTMLLIElement>,
    BaseUnorderedListItemProps<BaseComponentColorNameType> {}
