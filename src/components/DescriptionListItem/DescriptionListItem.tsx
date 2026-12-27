"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseDescriptionListItemProps from "./BaseDescriptionListItemProps";
import classNames from "../DescriptionList/DescriptionList.module.scss";
import type DescriptionListItemProps from "./DescriptionListItemProps";

export default function DescriptionListItem<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseDescriptionListItemProps<BaseComponentColorNameType> =
    DescriptionListItemProps<BaseComponentColorNameType>,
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

  const assignedClassNames = [classNames["description-list-item"]];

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
    <div
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
