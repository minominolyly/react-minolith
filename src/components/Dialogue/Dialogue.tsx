"use client";

import type { Interpolation, Theme } from "@emotion/react";
import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseDialogueProps from "./BaseDialogueProps";
import classNames from "./Dialogue.module.scss";
import type DialogueProps from "./DialogueProps";

export default function Dialogue<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseDialogueProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = DialogueProps<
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
    unstyled: _unstyled,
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

  const colorNameCss: Interpolation<Theme> = colorName
    ? {
        ["--minolith-dialogue-color-fore"]: `var(--minolith-color-${colorName}-dialogue-fore, var(--minolith-color-${colorName}-fore))`,
        ["--minolith-dialogue-color-back"]: `var(--minolith-color-${colorName}-dialogue-back, var(--minolith-color-${colorName}-back))`,
        ["--minolith-dialogue-color-border"]: `var(--minolith-color-${colorName}-dialogue-border, var(--minolith-color-${colorName}-border))`,
        ["--minolith-dialogue-selection-color-fore"]: `var(--minolith-color-${colorName}-dialogue-selection-fore, var(--minolith-color-${colorName}-selection-fore))`,
        ["--minolith-dialogue-selection-color-back"]: `var(--minolith-color-${colorName}-dialogue-selection-back, var(--minolith-color-${colorName}-selection-back))`,
        ["--minolith-dialogue-avatar-color-back"]: `var(--minolith-color-${colorName}-dialogue-avatar-back, var(--minolith-color-${colorName}-back))`,
        ["--minolith-dialogue-avatar-color-border"]: `var(--minolith-color-${colorName}-dialogue-avatar-border, var(--minolith-color-${colorName}-border))`,
        ["--minolith-dialogue-name-color-fore"]: `var(--minolith-color-${colorName}-dialogue-name-fore, var(--minolith-color-${colorName}-fore))`,
        ["--minolith-dialogue-name-color-back"]: `var(--minolith-color-${colorName}-dialogue-name-back, var(--minolith-color-${colorName}-back))`,
        ["--minolith-dialogue-name-color-border"]: `var(--minolith-color-${colorName}-dialogue-name-border, var(--minolith-color-${colorName}-border))`,
        ["--minolith-dialogue-message-color-fore"]: `var(--minolith-color-${colorName}-dialogue-message-fore, var(--minolith-color-${colorName}-fore))`,
        ["--minolith-dialogue-message-color-back"]: `var(--minolith-color-${colorName}-dialogue-message-back, var(--minolith-color-${colorName}-back))`,
        ["--minolith-dialogue-message-color-border"]: `var(--minolith-color-${colorName}-dialogue-message-border, var(--minolith-color-${colorName}-border))`,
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
    <div
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
