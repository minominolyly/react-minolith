"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseRubyParenthesesProps from "./BaseRubyParenthesesProps";
import classNames from "./RubyParentheses.module.scss";
import type RubyParenthesesProps from "./RubyParenthesesProps";

export default function RubyParentheses<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseRubyParenthesesProps<BaseComponentColorNameType> =
    RubyParenthesesProps<BaseComponentColorNameType>,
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

  const assignedClassNames: string[] = [classNames["element"]];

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
    <rp
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
