"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseUnorderedListItemProps from "./BaseUnorderedListItemProps";
import classNames from "../UnorderedList/UnorderedList.module.scss";
import type UnorderedListItemProps from "./UnorderedListItemProps";

export default function UnorderedListItem<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseUnorderedListItemProps<BaseComponentColorNameType> =
    UnorderedListItemProps<BaseComponentColorNameType>,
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

  const assignedClassNames: string[] = [classNames["unordered-list-item"]];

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
    <li {...assignedProps} className={assignedClassNames.join(" ")} css={css} />
  );
}
