"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
import classNames from "./Delete.module.scss";
import type DeleteProps from "./DeleteProps";
import type BaseDeleteProps from "./BaseDeleteProps";

export default function Delete<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseDeleteProps<BaseComponentColorNameType> =
    DeleteProps<BaseComponentColorNameType>,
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

  const assignedClassNames: string[] = [classNames["element"]];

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
    <del
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
