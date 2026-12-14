"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import classNames from "./Output.module.scss";
import type OutputProps from "./OutputProps";
import type BaseOutputProps from "./BaseOutputProps";

export default function Output<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseOutputProps<BaseComponentColorNameType> =
    OutputProps<BaseComponentColorNameType>,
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
    <output
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
