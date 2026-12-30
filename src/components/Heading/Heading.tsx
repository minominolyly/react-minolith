"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseHeadingProps from "./BaseHeadingProps";
import classNames from "./Heading.module.scss";
import type HeadingProps from "./HeadingProps";
import type { Interpolation, Theme } from "@emotion/react";

export default function Heading<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseHeadingProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = HeadingProps<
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
    level: level,
    fontFamily: fontFamily,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames[`heading-${props.level}`]];

  const baseConfigCss: Interpolation<Theme> = {
    ["--minolith-heading-font-family"]: fontFamily,
  };

  const optionalCss = {
    ...baseConfigCss,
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

  if (props.as) {
    <props.as
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />;
  }

  if (level) {
    switch (level) {
      case 1:
        return (
          <h1
            {...assignedProps}
            className={assignedClassName}
            css={css}
          />
        );
      case 2:
        return (
          <h2
            {...assignedProps}
            className={assignedClassName}
            css={css}
          />
        );
      case 3:
        return (
          <h3
            {...assignedProps}
            className={assignedClassName}
            css={css}
          />
        );
      case 4:
        return (
          <h4
            {...assignedProps}
            className={assignedClassName}
            css={css}
          />
        );
      case 5:
        return (
          <h5
            {...assignedProps}
            className={assignedClassName}
            css={css}
          />
        );
      case 6:
        return (
          <h6
            {...assignedProps}
            className={assignedClassName}
            css={css}
          />
        );
    }
  }

  return (
    <h1 {...assignedProps} className={assignedClassName} css={css} />
  );
}
