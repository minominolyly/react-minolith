"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseDialogueContentContainerProps from "./BaseDialogueContentContainerProps";
import classNames from "../Dialogue/Dialogue.module.scss";
import type DialogueContentContainerProps from "./DialogueContentContainerProps";

export default function DialogueContentContainer<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends
    BaseDialogueContentContainerProps<BaseComponentColorNameType, BaseComponentFontFamilyType> =
    DialogueContentContainerProps<BaseComponentColorNameType, BaseComponentFontFamilyType>,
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

  const assignedClassNames: string[] = [
    classNames["dialogue-content-container"],
  ];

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
    <div
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
