"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import {
  baseComponentUtility,
  classNameUtility,
  emotionStyleUtility,
} from "../../utilities";
import type BaseColumnsProps from "./BaseColumnsProps";
import classNames from "./Columns.module.scss";
import type ColumnsProps from "./ColumnsProps";

export default function Columns<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseColumnsProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = ColumnsProps<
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
    flexDirection: flexDirection,
    gutter: gutter,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["columns"]];

  const propsClassNames: string[] = [];

  if (props.gutter) {
    if (
      typeof props.gutter === "number" ||
      typeof props.gutter === "string" ||
      "x" in props.gutter ||
      "y" in props.gutter
    ) {
      propsClassNames.push(
        ...classNameUtility.getGutterClassNames(classNames, props.gutter),
      );
    } else {
      if ("default" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.default,
          ),
        );
      }
      if ("xsmall" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.xsmall,
            "xsmall",
          ),
        );
      }
      if ("xsmallOrMore" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.xsmallOrMore,
            "xsmall-or-more",
          ),
        );
      }
      if ("smallOrLess" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.smallOrLess,
            "small-or-less",
          ),
        );
      }
      if ("small" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.small,
            "small",
          ),
        );
      }
      if ("smallOrMore" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.smallOrMore,
            "small-or-more",
          ),
        );
      }
      if ("mediumOrLess" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.mediumOrLess,
            "medium-or-less",
          ),
        );
      }
      if ("medium" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.medium,
            "medium",
          ),
        );
      }
      if ("mediumOrMore" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.mediumOrMore,
            "medium-or-more",
          ),
        );
      }
      if ("largeOrLess" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.largeOrLess,
            "large-or-less",
          ),
        );
      }
      if ("large" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.large,
            "large",
          ),
        );
      }
      if ("largeOrMore" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.largeOrMore,
            "large-or-more",
          ),
        );
      }
      if ("xlargeOrLess" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.xlargeOrLess,
            "xlarge-or-less",
          ),
        );
      }
      if ("xlarge" in props.gutter) {
        propsClassNames.push(
          ...classNameUtility.getGutterClassNames(
            classNames,
            props.gutter.xlarge,
            "xlarge",
          ),
        );
      }
    }
  }

  assignedClassNames.push(...propsClassNames);

  const flexDirectionCss = emotionStyleUtility.getColumnsFlexDirectionCss(
    props.flexDirection,
  );
  const optionalCss = { ...flexDirectionCss };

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

  return (
    <div
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
