import type { ClassAttributes, HTMLAttributes } from "react";
import type BaseUnorderedListProps from "./BaseUnorderedListProps";

export default interface UnorderedListProps<
  BaseComponentColorNameType extends string,
>
  extends
    ClassAttributes<HTMLUListElement>,
    HTMLAttributes<HTMLUListElement>,
    BaseUnorderedListProps<BaseComponentColorNameType> {}
