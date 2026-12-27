"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
import classNames from "./Abbreviation.module.scss";
import type AbbreviationProps from "./AbbreviationProps";
import type BaseAbbreviationProps from "./BaseAbbreviationProps";

export default function Abbreviation<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseAbbreviationProps<BaseComponentColorNameType> =
    AbbreviationProps<BaseComponentColorNameType>,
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

  const assignedClassNames: string[] = [classNames["abbreviation"]];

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
    <abbr
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
