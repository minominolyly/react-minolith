"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseSampleProps from "./BaseSampleProps";
import classNames from "./Sample.module.scss";
import type SampleProps from "./SampleProps";

export default function Sample<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseSampleProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = SampleProps<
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

  const assignedClassNames: string[] = [classNames["element"]];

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

  return props.as ? (
    <props.as
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  ) : (
    <samp
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
