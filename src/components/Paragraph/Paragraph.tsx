"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseParagraphProps from "./BaseParagraphProps";
import classNames from "./Paragraph.module.scss";
import type ParagraphProps from "./ParagraphProps";

export default function Paragraph<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseParagraphProps<BaseComponentColorNameType> =
    ParagraphProps<BaseComponentColorNameType>,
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

  const assignedClassNames: string[] = [classNames["paragraph"]];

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
    <p {...assignedProps} className={assignedClassName} css={css} />
  );
}
