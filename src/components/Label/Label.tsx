"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseLabelProps from "./BaseLabelProps";
import classNames from "./Label.module.scss";
import type LabelProps from "./LabelProps";

export default function Label<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseLabelProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = LabelProps<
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
    colorName: colorName,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["label"]];

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-label-color-fore"]: `var(--minolith-color-${colorName}-label-fore)`,
        ["--minolith-label-color-selection-fore"]: `var(--minolith-color-${colorName}-label-selection-fore)`,
        ["--minolith-label-color-selection-back"]: `var(--minolith-color-${colorName}-label-selection-back)`,
      }
    : undefined;

  const optionalCss = {
    ...colorNameCss,
  };

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<
      BaseComponentColorNameType,
      BaseComponentFontFamilyType
    >(
      props,
      assignedClassNames,
      classNames,
      optionalCss,
    );

  return props.as ? (
    <props.as
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  ) : (
    <label
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
