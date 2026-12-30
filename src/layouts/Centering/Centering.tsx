"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseCenteringProps from "./BaseCenteringProps";
import classNames from "./Centering.module.scss";
import type CenteringProps from "./CenteringProps";

export default function Centering<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseCenteringProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = CenteringProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  >,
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

  const assignedClassNames = [classNames["centering"]];
  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<
      BaseComponentColorNameType,
      BaseComponentFontFamilyType
    >(
      props,
      assignedClassNames,
      classNames,
      undefined,
    );

  return (
    <div
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
