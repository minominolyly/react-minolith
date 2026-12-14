"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseColumnProps from "./BaseColumnProps";
import classNames from "../Columns/Columns.module.scss";
import type ColumnProps from "./ColumnProps";

export default function Column<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseColumnProps<BaseComponentColorNameType> =
    ColumnProps<BaseComponentColorNameType>,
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
    isFull: isFull,
    size: size,
    sizeXSmall: sizeXSmall,
    sizeSmallOrLess: sizeSmallOrLess,
    sizeSmall: sizeSmall,
    sizeSmallOrMore: sizeSmallOrMore,
    sizeMediumOrLess: sizeMediumOrLess,
    sizeMedium: sizeMedium,
    sizeMediumOrMore: sizeMediumOrMore,
    sizeLargeOrLess: sizeLargeOrLess,
    sizeLarge: sizeLarge,
    sizeLargeOrMore: sizeLargeOrMore,
    sizeXLarge: sizeXLarge,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["column"]];

  props.isFull && assignedClassNames.push(classNames["is-full"]);
  props.size && assignedClassNames.push(classNames[`column-${props.size}`]);
  props.sizeXSmall &&
    assignedClassNames.push(classNames[`is-xsmall-${props.sizeXSmall}`]);
  props.sizeSmallOrLess &&
    assignedClassNames.push(
      classNames[`is-small-or-less-${props.sizeSmallOrLess}`],
    );
  props.sizeSmall &&
    assignedClassNames.push(classNames[`is-small-${props.sizeSmall}`]);
  props.sizeSmallOrMore &&
    assignedClassNames.push(
      classNames[`is-small-or-more-${props.sizeSmallOrMore}`],
    );
  props.sizeMediumOrLess &&
    assignedClassNames.push(
      classNames[`is-medium-or-less-${props.sizeMediumOrLess}`],
    );
  props.sizeMedium &&
    assignedClassNames.push(classNames[`is-medium-${props.sizeMedium}`]);
  props.sizeMediumOrMore &&
    assignedClassNames.push(
      classNames[`is-medium-or-more-${props.sizeMediumOrMore}`],
    );
  props.sizeLargeOrLess &&
    assignedClassNames.push(
      classNames[`is-large-or-less-${props.sizeLargeOrLess}`],
    );
  props.sizeLarge &&
    assignedClassNames.push(classNames[`is-large-${props.sizeLarge}`]);
  props.sizeLargeOrMore &&
    assignedClassNames.push(
      classNames[`is-large-or-more-${props.sizeLargeOrMore}`],
    );
  props.sizeXLarge &&
    assignedClassNames.push(classNames[`is-xlarge-${props.sizeXLarge}`]);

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

  return (
    <div
      {...assignedProps}
      className={assignedClassNames.join(" ")}
      css={css}
    />
  );
}
