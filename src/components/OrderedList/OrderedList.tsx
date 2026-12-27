"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseOrderedListProps from "./BaseOrderedListProps";
import classNames from "./OrderedList.module.scss";
import type OrderedListProps from "./OrderedListProps";

export default function OrderedList<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseOrderedListProps<BaseComponentColorNameType> =
    OrderedListProps<BaseComponentColorNameType>,
>(props: PropsType): ReactElement {
  const {
    fore: fore,
    back: back,
    highlighter: highlighter,
    border: border,
    positioning: positioning,
    sizing: sizing,
    spacing: spacing,
    className: className,
    css: _css,
    as: _as,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["ordered-list"]];

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<BaseComponentColorNameType>(
      props,
      assignedClassNames,
      classNames,
      undefined,
    );

  return props.as ? (
    <props.as
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  ) : (
    <ol {...assignedProps} className={assignedClassName} css={css} />
  );
}
