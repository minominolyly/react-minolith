"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility, emotionStyleUtility } from "../../utilities";
import type BaseContainerProps from "./BaseContainerProps";
import classNames from "./Container.module.scss";
import type ContainerProps from "./ContainerProps";

export default function Container<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseContainerProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = ContainerProps<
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
    isFluid: isFluid,
    gutter: gutter,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["container"]];

  const propsClassNames: string[] = [];
  if (props.isFluid) {
    propsClassNames.push(classNames["is-fluid"]);
  }

  assignedClassNames.push(...propsClassNames);

  const gutterCss = emotionStyleUtility.getContainerGutterCss(props.gutter);

  const optionalCss = { ...gutterCss };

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

  return (
    <div
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
