"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseBreadcrumbsProps from "./BaseBreadcrumbsProps";
import classNames from "./Breadcrumbs.module.scss";
import type BreadcrumbsProps from "./BreadcrumbsProps";

export default function Breadcrumbs<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseBreadcrumbsProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = BreadcrumbsProps<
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
    divider: divider,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["breadcrumbs"]];

  const baseConfigCss: Interpolation<Theme> = {
    ["--minolith-breadcrumb-divider:"]: props.divider ? props.divider : undefined,
  };

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-breadcrumb-color-fore"]: `var(--minolith-color-${colorName}-breadcrumb-fore)`,
        ["--minolith-breadcrumb-color-selection-fore"]: `var(--minolith-color-${colorName}-breadcrumb-selection-fore)`,
        ["--minolith-breadcrumb-color-selection-back"]: `var(--minolith-color-${colorName}-breadcrumb-selection-back)`,
        ["--minolith-breadcrumb-divider-color-fore"]: `var(--minolith-color-${colorName}-breadcrumb-divider-fore)`,
      }
    : undefined;

  const optionalCss = {
    ...baseConfigCss,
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
    <ul {...assignedProps} className={assignedClassName} css={css} />
  );
}
