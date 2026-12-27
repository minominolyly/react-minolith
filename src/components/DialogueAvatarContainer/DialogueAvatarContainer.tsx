"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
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
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [
    classNames["dialogue-avatar-container"],
  ];

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<BaseComponentColorNameType>(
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
