"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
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
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = ["ruby", classNames["element"]];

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
    <ruby
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
