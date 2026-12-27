"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
import classNames from "./Form.module.scss";
import type FormProps from "./FormProps";
import type BaseFormProps from "./BaseFormProps";

export default function Form<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseFormProps<BaseComponentColorNameType> =
    FormProps<BaseComponentColorNameType>,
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
    <form
      {...assignedProps}
      className={assignedClassName}
      css={css}
    />
  );
}
