"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseRubyWordProps from "./BaseRubyWordProps";
import type RubyWordProps from "./RubyWordProps";
import RubyParentheses from "../RubyParentheses";
import RubyText from "../RubyText";
import Ruby from "../Ruby";

export default function RubyWord<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseRubyWordProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = RubyWordProps<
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
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [];

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<
      BaseComponentColorNameType,
      BaseComponentFontFamilyType
    >(
      props,
      assignedClassNames,
      undefined,
      undefined,
    );

  return (
    <Ruby<BaseComponentColorNameType>
      {...assignedProps}
      className={assignedClassName}
      css={css}
    >
      {props.children}
      {props.rubyText ? (
        <>
          <RubyParentheses<BaseComponentColorNameType>>(</RubyParentheses>
          <RubyText<BaseComponentColorNameType>>{props.rubyText}</RubyText>
          <RubyParentheses<BaseComponentColorNameType>>)</RubyParentheses>
        </>
      ) : (
        <></>
      )}
    </Ruby>
  );
}
