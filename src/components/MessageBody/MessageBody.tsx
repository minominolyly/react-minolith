"use client";

import type { ReactElement } from "react";
import type { ColorName } from "../../types";
import { baseComponentUtility } from "../../utilities";
import type BaseMessageBodyProps from "./BaseMessageBodyProps";
import classNames from "../Message/Message.module.scss";
import type MessageBodyProps from "./MessageBodyProps";

export default function MessageBody<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  PropsType extends BaseMessageBodyProps<BaseComponentColorNameType> =
    MessageBodyProps<BaseComponentColorNameType>,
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

  const assignedClassNames: string[] = [classNames["message-body"]];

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
