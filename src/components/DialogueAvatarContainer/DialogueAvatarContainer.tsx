"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import classNames from "../Dialogue/Dialogue.module.scss";
import type DialogueAvatarContainerProps from "./DialogueAvatarContainerProps";
import type BaseDialogueAvatarContainerProps from "./BaseDialogueAvatarContainerProps";

export default function DialogueAvatarContainer<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends
    BaseDialogueAvatarContainerProps<BaseComponentColorNameType> =
    DialogueAvatarContainerProps<BaseComponentColorNameType>,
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

  const assignedClassNames: string[] = [
    classNames["dialogue-avatar-container"],
  ];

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
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  ) : (
    <div
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
