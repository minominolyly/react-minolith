"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
import classNames from "./Div.module.scss";
import type DivProps from "./DivProps";
import type BaseDivProps from "./DivProps";

export default function Div<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseDivProps<BaseComponentColorNameType> =
    DivProps<BaseComponentColorNameType>,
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

  const assignedClassNames: string[] = [classNames["div"]];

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
    <div
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
