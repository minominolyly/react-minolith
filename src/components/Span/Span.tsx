"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseSpanProps from "./BaseSpanProps";
import classNames from "./Span.module.scss";
import type SpanProps from "./SpanProps";

export default function Span<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseSpanProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = SpanProps<BaseComponentColorNameType, BaseComponentFontFamilyType>,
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

  const assignedClassNames: string[] = [classNames["span"]];

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<
      BaseComponentColorNameType,
      BaseComponentFontFamilyType
    >(props, assignedClassNames, classNames, undefined);

  return props.as ? (
    <props.as {...assignedProps} className={assignedClassName} css={css} />
  ) : (
    <span {...assignedProps} className={assignedClassName} css={css} />
  );
}
