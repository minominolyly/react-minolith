"use client";

import type { ReactElement } from "react";
import type { ColorName, FontFamily } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseDescriptionListProps from "./BaseDescriptionListProps";
import classNames from "./DescriptionList.module.scss";
import type DescriptionListProps from "./DescriptionListProps";

export default function DescriptionList<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseDescriptionListProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = DescriptionListProps<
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
    hasMarker: hasMarker,
    unstyled: _unstyled,
    ...assignedProps
  } = props;

  const assignedClassNames: string[] = [classNames["description-list"]];

  if (props.hasMarker) {
    assignedClassNames.push(classNames["has-marker"]);
  }

  const { className: assignedClassName, css } =
    baseComponentUtility.getBaseComponentProps<
      BaseComponentColorNameType,
      BaseComponentFontFamilyType
    >(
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
    <dl {...assignedProps} className={assignedClassName} css={css} />
  );
}
