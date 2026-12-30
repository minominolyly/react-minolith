"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseModalProps from "./BaseModalProps";
import classNames from "./Modal.module.scss";
import type ModalProps from "./ModalProps";

export default function Modal<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseModalProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = ModalProps<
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
    isActive: isActive,
    colorName: colorName,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["modal"]];
  if (props.isActive) {
    assignedClassNames.push(classNames["is-active"]);
  }

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-modal-color-back"]: `var(--minolith-color-${colorName}-modal-back, var(--minolith-color-${colorName}-back))`,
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
    <dialog
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
