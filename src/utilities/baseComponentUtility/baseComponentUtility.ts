import type { Interpolation, Theme } from "@emotion/react";
import type { BaseComponentProps } from "../../models";
import classNameUtility from "../classNameUtility";
import emotionStyleUtility from "../emotionStyleUtility";

function getBaseComponentProps<
  ColorNameType extends string,
  FontFamilyType extends string,
>(
  props: BaseComponentProps<ColorNameType, FontFamilyType>,
  assignedClassNames: string[],
  moduleClassNames: CSSModuleClasses = {},
  optionalCss?: Interpolation<Theme>,
) {
  const classNamesToAssign = [
    ...assignedClassNames,
    ...classNameUtility.getUtilityClassNames<
      ColorNameType,
      FontFamilyType
    >(props),
    ...(props.className ? [props.className] : []),
  ];
  const moduleClassNameValues = props.unstyled
    ? new Set(Object.values(moduleClassNames))
    : undefined;

  return {
    className: classNamesToAssign
      .filter(
        (className) =>
          !moduleClassNameValues || !moduleClassNameValues.has(className),
      )
      .join(" "),
    css: emotionStyleUtility.getEmotionCss<
      ColorNameType,
      FontFamilyType
    >(props, optionalCss),
  };
}

const baseComponentUtility = {
  getBaseComponentProps,
};

export default baseComponentUtility;
