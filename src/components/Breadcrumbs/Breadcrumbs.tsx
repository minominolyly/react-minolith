"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseBreadcrumbsProps from "./BaseBreadcrumbsProps";
import classNames from "./Breadcrumbs.module.scss";
import type BreadcrumbsProps from "./BreadcrumbsProps";

export default function Breadcrumbs<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseBreadcrumbsProps<BaseComponentColorNameType> =
    BreadcrumbsProps<BaseComponentColorNameType>,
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
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["breadcrumbs"]];

  const utilityClassNames =
    classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }

  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const baseConfigCss: Interpolation<Theme> = {
    ["--minolith-breadcrumb-divider:"]: props.divider ? props.divider : undefined,
  };

  const colorNameCss: Interpolation<Theme> = props.colorName
    ? {
        ["--minolith-breadcrumb-color-fore"]: `var(--minolith-color-${props.colorName}-breadcrumb-fore)`,
        ["--minolith-breadcrumb-color-selection-fore"]: `var(--minolith-color-${props.colorName}-breadcrumb-selection-fore)`,
        ["--minolith-breadcrumb-color-selection-back"]: `var(--minolith-color-${props.colorName}-breadcrumb-selection-back)`,
        ["--minolith-breadcrumb-divider-color-fore"]: `var(--minolith-color-${props.colorName}-breadcrumb-divider-fore)`,
      }
    : undefined;

  const optionalCss = {
    ...baseConfigCss,
    ...colorNameCss,
  };

  const css = emotionStyleUtility.getEmotionCss<BaseComponentColorNameType>(
    props,
    optionalCss,
  );

  return props.as ? (
    <props.as
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  ) : (
    <ul {...assignedProps} className={assignedClassNames.join(" ")} css={css} />
  );
}
