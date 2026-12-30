"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseBreadcrumbsNavProps from "./BaseBreadcrumbsNavProps";
import classNames from "../Breadcrumbs/Breadcrumbs.module.scss";
import type BreadcrumbsNavProps from "./BreadcrumbsNavProps";

export default function BreadcrumbsNav<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseBreadcrumbsNavProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = BreadcrumbsNavProps<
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

  const assignedClassNames: string[] = [classNames["breadcrumbs-nav"]];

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
      aria-label="breadcrumb"
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  ) : (
    <nav
      aria-label="breadcrumb"
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
