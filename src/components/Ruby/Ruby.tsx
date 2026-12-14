"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseRubyProps from "./BaseRubyProps";
import classNames from "./Ruby.module.scss";
import type RubyProps from "./RubyProps";

export default function Ruby<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseRubyProps<BaseComponentColorNameType> =
    RubyProps<BaseComponentColorNameType>,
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
    rubyText: rubyText,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = ["ruby", classNames["element"]];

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
    <ruby
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
