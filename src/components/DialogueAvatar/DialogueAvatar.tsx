"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseDialogueAvatarProps from "./BaseDialogueAvatarProps";
import classNames from "../Dialogue/Dialogue.module.scss";
import type DialogueAvatarProps from "./DialogueAvatarProps";

export default function DialogueAvatar<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseDialogueAvatarProps<BaseComponentColorNameType> =
    DialogueAvatarProps<BaseComponentColorNameType>,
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
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["dialogue-avatar"]];

  const utilityClassNames =
    classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }
  if (props.className) {
    assignedClassNames.push(props.className);
  }
  if (props.hasBorder) {
    assignedClassNames.push(classNames["has-border"]);
  }
  const css =
    emotionStyleUtility.getEmotionCss<BaseComponentColorNameType>(props);

  return props.as ? (
    <props.as
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  ) : (
    <img
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
