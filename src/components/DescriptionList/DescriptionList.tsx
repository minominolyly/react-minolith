"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { classNameUtility, emotionStyleUtility } from "../../utilities";
import type BaseDescriptionListProps from "./BaseDescriptionListProps";
import classNames from "./DescriptionList.module.scss";
import type DescriptionListProps from "./DescriptionListProps";

export default function DescriptionList<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseDescriptionListProps<BaseComponentColorNameType> =
    DescriptionListProps<BaseComponentColorNameType>,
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
    hasMarker: hasMarker,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["description-list"]];

  if (props.hasMarker) {
    assignedClassNames.push(classNames["has-marker"]);
  }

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
    <dl {...assignedProps} className={assignedClassNames.join(" ")} css={css} />
  );
}
