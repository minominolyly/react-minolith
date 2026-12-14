"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseBreadcrumbsNavProps from "./BaseBreadcrumbsNavProps";
import classNames from "../Breadcrumbs/Breadcrumbs.module.scss";
import type BreadcrumbsNavProps from "./BreadcrumbsNavProps";

export default function BreadcrumbsNav<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseBreadcrumbsNavProps<BaseComponentColorNameType> =
    BreadcrumbsNavProps<BaseComponentColorNameType>,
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
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["breadcrumbs-nav"]];

  const utilityClassNames =
    classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }
  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const css =
    emotionStyleUtility.getEmotionCss<BaseComponentColorNameType>(props);

  return props.as ? (
    <props.as
      aria-label="breadcrumb"
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  ) : (
    <nav
      aria-label="breadcrumb"
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
