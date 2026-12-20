"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseDialogueProps from "./BaseDialogueProps";
import classNames from "./Dialogue.module.scss";
import type DialogueProps from "./DialogueProps";

export default function Dialogue<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseDialogueProps<BaseComponentColorNameType> =
    DialogueProps<BaseComponentColorNameType>,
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
    colorName: colorName,
    avatarSize: avatarSize,
    borderStyle: borderStyle,
    borderWidth: borderWidth,
    isRight: isRight,
    isAvatarCircle: isAvatarCircle,
    avatarTopOffset: avatarTopOffset,
    nameFontSize: nameFontSize,
    namePaddingX: namePaddingX,
    namePaddingY: namePaddingY,
    messageArrowWidth: messageArrowWidth,
    messageArrowHeight: messageArrowHeight,
    messageInnerPaddingX: messageInnerPaddingX,
    messageInnerPaddingY: messageInnerPaddingY,
    ...assignedProps
  } = props;

  const assignedClassNames = [classNames["dialogue"]];

  if (props.isRight) {
    assignedClassNames.push(classNames[`is-right`]);
  } else {
    assignedClassNames.push(classNames[`is-left`]);
  }

  if (props.isAvatarCircle) {
    assignedClassNames.push(classNames[`is-avatar-circle`]);
  }

  const utilityClassNames =
    classNameUtility.getUtilityClassNames<BaseComponentColorNameType>(props);
  if (utilityClassNames) {
    assignedClassNames.push(...utilityClassNames);
  }
  if (props.className) {
    assignedClassNames.push(props.className);
  }

  const baseConfigCss: Interpolation<Theme> = {
    ["--minolith-dialogue-avatar-top-offset"]: props.avatarTopOffset
      ? props.avatarTopOffset
      : undefined,
    ["--minolith-dialogue-name-font-size"]: props.nameFontSize
      ? props.nameFontSize
      : undefined,
    ["--minolith-dialogue-name-padding-x"]: props.namePaddingX
      ? props.namePaddingX
      : undefined,
    ["--minolith-dialogue-name-padding-y"]: props.namePaddingY
      ? props.namePaddingY
      : undefined,
    ["--minolith-dialogue-message-arrow-width"]: props.messageArrowWidth
      ? props.messageArrowWidth
      : undefined,
    ["--minolith-dialogue-message-inner-padding-x"]: props.messageInnerPaddingX
      ? props.messageInnerPaddingX
      : undefined,
    ["--minolith-dialogue-message-inner-padding-y"]: props.messageInnerPaddingY
      ? props.messageInnerPaddingY
      : undefined,
  };

  const colorNameCss: Interpolation<Theme> = props.colorName
    ? {
        ["--minolith-dialogue-color-fore"]: `var(--minolith-color-${props.colorName}-dialogue-fore, var(--minolith-color-${props.colorName}-fore))`,
        ["--minolith-dialogue-color-back"]: `var(--minolith-color-${props.colorName}-dialogue-back, var(--minolith-color-${props.colorName}-back))`,
        ["--minolith-dialogue-color-border"]: `var(--minolith-color-${props.colorName}-dialogue-border, var(--minolith-color-${props.colorName}-border))`,
        ["--minolith-dialogue-selection-color-fore"]: `var(--minolith-color-${props.colorName}-dialogue-selection-fore, var(--minolith-color-${props.colorName}-selection-fore))`,
        ["--minolith-dialogue-selection-color-back"]: `var(--minolith-color-${props.colorName}-dialogue-selection-back, var(--minolith-color-${props.colorName}-selection-back))`,
        ["--minolith-dialogue-avatar-color-back"]: `var(--minolith-color-${props.colorName}-dialogue-avatar-back, var(--minolith-color-${props.colorName}-back))`,
        ["--minolith-dialogue-avatar-color-border"]: `var(--minolith-color-${props.colorName}-dialogue-avatar-border, var(--minolith-color-${props.colorName}-border))`,
        ["--minolith-dialogue-name-color-fore"]: `var(--minolith-color-${props.colorName}-dialogue-name-fore, var(--minolith-color-${props.colorName}-fore))`,
        ["--minolith-dialogue-name-color-back"]: `var(--minolith-color-${props.colorName}-dialogue-name-back, var(--minolith-color-${props.colorName}-back))`,
        ["--minolith-dialogue-name-color-border"]: `var(--minolith-color-${props.colorName}-dialogue-name-border, var(--minolith-color-${props.colorName}-border))`,
        ["--minolith-dialogue-message-color-fore"]: `var(--minolith-color-${props.colorName}-dialogue-message-fore, var(--minolith-color-${props.colorName}-fore))`,
        ["--minolith-dialogue-message-color-back"]: `var(--minolith-color-${props.colorName}-dialogue-message-back, var(--minolith-color-${props.colorName}-back))`,
        ["--minolith-dialogue-message-color-border"]: `var(--minolith-color-${props.colorName}-dialogue-message-border, var(--minolith-color-${props.colorName}-border))`,
      }
    : undefined;

  const avatarSizeCss: Interpolation<Theme> = props.avatarSize
    ? {
        ["--minolith-dialogue-avatar-size"]: props.avatarSize,
      }
    : undefined;

  const borderStyleCss: Interpolation<Theme> = props.borderStyle
    ? {
        ["--minolith-dialogue-border-style"]: props.borderStyle,
      }
    : undefined;

  const borderWidthCss: Interpolation<Theme> = props.borderWidth
    ? {
        ["--minolith-dialogue-border-width"]: `var(--minolith-border-width-${props.borderWidth})`,
      }
    : undefined;

  const optionalCss = {
    ...baseConfigCss,
    ...colorNameCss,
    ...avatarSizeCss,
    ...borderStyleCss,
    ...borderWidthCss,
  };

  const css = emotionStyleUtility.getEmotionCss<BaseComponentColorNameType>(
    props,
    optionalCss,
  );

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
