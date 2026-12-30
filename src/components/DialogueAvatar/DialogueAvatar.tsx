"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseDialogueAvatarProps from "./BaseDialogueAvatarProps";
import classNames from "../Dialogue/Dialogue.module.scss";
import type DialogueAvatarProps from "./DialogueAvatarProps";

export default function DialogueAvatar<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseDialogueAvatarProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = DialogueAvatarProps<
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
    hasBorder: hasBorder,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["dialogue-avatar"]];

if (props.hasBorder) {
    assignedClassNames.push(classNames["has-border"]);
  }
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
    <img
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
