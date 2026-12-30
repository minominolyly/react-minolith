"use client";

import type { ReactElement } from "react";
import { MinolithColorSchemeContext } from "../../contexts";
import type { ColorName, FontFamily } from "../../types";
import Tabula from "../Tabula";
import type BaseMinolithProps from "./BaseMinolithProps";
import "./Minolith.scss";
import type MinolithProps from "./MinolithProps";

export default function Minolith<
  BaseComponentColorNameType extends string = ColorName | "rainbow",
  BaseComponentFontFamilyType extends string = FontFamily,
  PropsType extends BaseMinolithProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  > = MinolithProps<
    BaseComponentColorNameType,
    BaseComponentFontFamilyType
  >,
>(props: PropsType): ReactElement {
  const { ...assignedProps } = props;

  return (
    <MinolithColorSchemeContext.Provider value={assignedProps.colorScheme}>
      <Tabula<BaseComponentColorNameType, BaseComponentFontFamilyType> {...assignedProps} />
    </MinolithColorSchemeContext.Provider>
  );
}
