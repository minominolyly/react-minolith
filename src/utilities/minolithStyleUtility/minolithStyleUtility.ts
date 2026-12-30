import type {
  ComponentPart,
  ComponentStatePseudoClass,
  LightDarkColor,
  Oklch,
} from "../../models";
import type ColorSchemeColorComponents from "../../models/ColorSchemeColorComponents";
import type ComponentColorSchemeColor from "../../models/ComponentColorSchemeColor";
import type MinolithCssVariables from "../../models/MinolithCssVariables";
import type { ColorName } from "../../types";

const cssVariablePrefix = "minolith-";

const colorNames: ColorName[] = [
  "gray",
  "red",
  "coral",
  "orange",
  "yellow",
  "lime",
  "green",
  "cyan",
  "blue",
  "violet",
  "magenta",
];

function getComponentColorVariables<BaseComponentColorNameType extends string>(
  colorName: string,
  componentPart?: ComponentPart<BaseComponentColorNameType>,
  componentStateName?: string,
  elementName?: string,
): string[] {
  const styles: string[] = [];

  if (componentPart) {
    const addStyle = (
      elementPart: LightDarkColor<BaseComponentColorNameType> | undefined,
      elementPartName: string,
    ) => {
      if (elementPart) {
        const cssVariable = `--${cssVariablePrefix}color-${colorName}${
          componentStateName ? `-${componentStateName}` : ""
        }${elementName ? `-${elementName}` : ""}-${elementPartName}`;

        let light: string = "";
        if (typeof elementPart.light === "string") {
          light = `${
            elementPart.light.startsWith("--")
              ? `var(${elementPart.light})`
              : `${elementPart.light}`
          }`;
        } else {
          const lightCssVariable = `var(--${cssVariablePrefix}color-${elementPart.light.name}-${elementPart.light.lightness === 5 ? "05" : elementPart.light.lightness})`;
          if (elementPart.light.alpha !== undefined) {
            light = `oklch(from ${lightCssVariable} l c h / ${elementPart.light.alpha})`;
          } else {
            light = lightCssVariable;
          }
        }

        let dark: string = "";
        if (typeof elementPart.dark === "string") {
          dark = `${
            elementPart.dark.startsWith("--")
              ? `var(${elementPart.dark})`
              : `${elementPart.dark}`
          }`;
        } else {
          const darkCssVariable = `var(--${cssVariablePrefix}color-${elementPart.dark.name}-${elementPart.dark.lightness === 5 ? "05" : elementPart.dark.lightness})`;
          if (elementPart.dark.alpha !== undefined) {
            dark = `oklch(from ${darkCssVariable} l c h / ${elementPart.dark.alpha})`;
          } else {
            dark = darkCssVariable;
          }
        }

        styles.push(`${cssVariable}: light-dark(${light}, ${dark});`);
      }
    };

    addStyle(componentPart.fore, "fore");
    addStyle(componentPart.back, "back");
    addStyle(componentPart.border, "border");
    addStyle(componentPart.shadow, "shadow");
    addStyle(componentPart.placeholder, "placeholder");
  }
  return styles;
}

function getColorVariables<BaseComponentColorNameType extends string>(
  colorName: string,
  componentState: ComponentStatePseudoClass<BaseComponentColorNameType>,
  elementName?: string,
) {
  const derives: string[] = [];
  if (componentState.default) {
    const styles = getComponentColorVariables<BaseComponentColorNameType>(
      colorName,
      componentState.default,
      undefined,
      elementName,
    );
    if (styles.length > 0) {
      derives.push(...styles);
    }
  }

  if (componentState.hover) {
    const styles = getComponentColorVariables<BaseComponentColorNameType>(
      colorName,
      componentState.hover,
      "hover",
      elementName,
    );
    if (styles.length > 0) {
      derives.push(...styles);
    }
  }

  if (componentState.focus) {
    const styles = getComponentColorVariables<BaseComponentColorNameType>(
      colorName,
      componentState.focus,
      "focus",
      elementName,
    );
    if (styles.length > 0) {
      derives.push(...styles);
    }
  }

  if (componentState.active) {
    const styles = getComponentColorVariables<BaseComponentColorNameType>(
      colorName,
      componentState.active,
      "active",
      elementName,
    );
    if (styles.length > 0) {
      derives.push(...styles);
    }
  }

  if (componentState.disabled) {
    const styles = getComponentColorVariables<BaseComponentColorNameType>(
      colorName,
      componentState.disabled,
      "disabled",
      elementName,
    );
    if (styles.length > 0) {
      derives.push(...styles);
    }
  }

  return derives;
}

function getComponentColorStyles<BaseComponentColorNameType extends string>(
  component: ComponentColorSchemeColor<BaseComponentColorNameType>,
  componentName: string,
): string[] {
  const schemeStyles: string[] = [];
  if (component.default) {
    const styles = getColorVariables<BaseComponentColorNameType>(
      "default",
      component.default,
      componentName,
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
  }

  for (const colorName of colorNames) {
    if (component[colorName]) {
      const styles = getColorVariables(
        colorName,
        component[colorName],
        componentName,
      );
      if (styles.length > 0) {
        schemeStyles.push(...styles);
      }
    }
  }

  return schemeStyles;
}

function getColorSchemeColorComponentsStyles<
  BaseComponentColorNameType extends string,
>(
  colorSchemeColorComponents: ColorSchemeColorComponents<BaseComponentColorNameType>,
) {
  const schemeStyles: string[] = [];

  if (colorSchemeColorComponents.badge) {
    const styles = getComponentColorStyles<BaseComponentColorNameType>(
      colorSchemeColorComponents.badge,
      "badge",
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
  }

  if (colorSchemeColorComponents.accordion) {
    const styles = getComponentColorStyles<BaseComponentColorNameType>(
      colorSchemeColorComponents.accordion,
      "accordion",
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
    if (colorSchemeColorComponents.accordion.accordionSummary) {
      const styles = getComponentColorStyles<BaseComponentColorNameType>(
        colorSchemeColorComponents.accordion.accordionSummary,
        "accordion-summary",
      );
      if (styles.length > 0) {
        schemeStyles.push(...styles);
      }
    }
    if (colorSchemeColorComponents.accordion.accordionDetails) {
      const styles = getComponentColorStyles<BaseComponentColorNameType>(
        colorSchemeColorComponents.accordion.accordionDetails,
        "accordion-details",
      );
      if (styles.length > 0) {
        schemeStyles.push(...styles);
      }
    }
  }

  if (colorSchemeColorComponents.button) {
    const styles = getComponentColorStyles<BaseComponentColorNameType>(
      colorSchemeColorComponents.button,
      "button",
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
  }

  if (colorSchemeColorComponents.card) {
    const styles = getComponentColorStyles<BaseComponentColorNameType>(
      colorSchemeColorComponents.card,
      "card",
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
    if (colorSchemeColorComponents.card.cardHeader) {
      const styles = getComponentColorStyles<BaseComponentColorNameType>(
        colorSchemeColorComponents.card.cardHeader,
        "card-header",
      );
      if (styles.length > 0) {
        schemeStyles.push(...styles);
      }
    }
    if (colorSchemeColorComponents.card.cardBody) {
      const styles = getComponentColorStyles<BaseComponentColorNameType>(
        colorSchemeColorComponents.card.cardBody,
        "card-body",
      );
      if (styles.length > 0) {
        schemeStyles.push(...styles);
      }
    }
    if (colorSchemeColorComponents.card.cardFooter) {
      const styles = getComponentColorStyles<BaseComponentColorNameType>(
        colorSchemeColorComponents.card.cardFooter,
        "card-footer",
      );
      if (styles.length > 0) {
        schemeStyles.push(...styles);
      }
    }
  }

  if (colorSchemeColorComponents.dialogue) {
    const styles = getComponentColorStyles<BaseComponentColorNameType>(
      colorSchemeColorComponents.dialogue,
      "dialogue",
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
    if (colorSchemeColorComponents.dialogue.dialogueAvatar) {
      const styles = getComponentColorStyles<BaseComponentColorNameType>(
        colorSchemeColorComponents.dialogue.dialogueAvatar,
        "dialogue-avatar",
      );
      if (styles.length > 0) {
        schemeStyles.push(...styles);
      }
    }
    if (colorSchemeColorComponents.dialogue.dialogueName) {
      const styles = getComponentColorStyles<BaseComponentColorNameType>(
        colorSchemeColorComponents.dialogue.dialogueName,
        "dialogue-name",
      );
      if (styles.length > 0) {
        schemeStyles.push(...styles);
      }
    }
    if (colorSchemeColorComponents.dialogue.dialogueMessage) {
      const styles = getComponentColorStyles<BaseComponentColorNameType>(
        colorSchemeColorComponents.dialogue.dialogueMessage,
        "dialogue-message",
      );
      if (styles.length > 0) {
        schemeStyles.push(...styles);
      }
    }
  }

  if (colorSchemeColorComponents.header) {
    const styles = getComponentColorStyles<BaseComponentColorNameType>(
      colorSchemeColorComponents.header,
      "header",
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
  }

  if (colorSchemeColorComponents.label) {
    const styles = getComponentColorStyles<BaseComponentColorNameType>(
      colorSchemeColorComponents.label,
      "label",
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
  }

  if (colorSchemeColorComponents.link) {
    const styles = getComponentColorStyles<BaseComponentColorNameType>(
      colorSchemeColorComponents.link,
      "link",
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
  }

  if (colorSchemeColorComponents.loader) {
    const styles = getComponentColorStyles<BaseComponentColorNameType>(
      colorSchemeColorComponents.loader,
      "loader",
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
  }

  if (colorSchemeColorComponents.message) {
    const styles = getComponentColorStyles<BaseComponentColorNameType>(
      colorSchemeColorComponents.message,
      "message",
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
    if (colorSchemeColorComponents.message.messageHeader) {
      const styles = getComponentColorStyles<BaseComponentColorNameType>(
        colorSchemeColorComponents.message.messageHeader,
        "message-header",
      );
      if (styles.length > 0) {
        schemeStyles.push(...styles);
      }
    }
    if (colorSchemeColorComponents.message.messageBody) {
      const styles = getComponentColorStyles<BaseComponentColorNameType>(
        colorSchemeColorComponents.message.messageBody,
        "message-body",
      );
      if (styles.length > 0) {
        schemeStyles.push(...styles);
      }
    }
  }

  if (colorSchemeColorComponents.progress) {
    const styles = getComponentColorStyles<BaseComponentColorNameType>(
      colorSchemeColorComponents.progress,
      "progress",
    );
    if (styles.length > 0) {
      schemeStyles.push(...styles);
    }
  }

  return schemeStyles;
}

function getMinolithCssVariableStyles<
  BaseComponentColorNameType extends string,
>(
  cssVariableSetting?: MinolithCssVariables<BaseComponentColorNameType>,
): string[] {
  const minolithStyles: string[] = [];

  const rootStyles =
    getRootStyles<BaseComponentColorNameType>(cssVariableSetting);
  if (rootStyles.length > 0) {
    minolithStyles.push(`:root{${rootStyles.join("")}}`);
  }

  return minolithStyles;
}

function getRootStyles<BaseComponentColorNameType extends string>(
  cssVariableSetting?: MinolithCssVariables<BaseComponentColorNameType>,
): string[] {
  const rootStyles: string[] = [];

  if (cssVariableSetting) {
    if (cssVariableSetting.animation) {
      const animation = cssVariableSetting.animation;
      if (animation.speedHeavey) {
        rootStyles.push(
          `--${cssVariablePrefix}animation-speed-heavy: ${animation.speedHeavey};`,
        );
      }
      if (animation.speedSlower) {
        rootStyles.push(
          `--${cssVariablePrefix}animation-speed-slower: ${animation.speedSlower};`,
        );
      }
      if (animation.speedSlow) {
        rootStyles.push(
          `--${cssVariablePrefix}animation-speed-slow: ${animation.speedSlow};`,
        );
      }
      if (animation.speedNormal) {
        rootStyles.push(
          `--${cssVariablePrefix}animation-speed-normal: ${animation.speedNormal};`,
        );
      }
      if (animation.speedfFast) {
        rootStyles.push(
          `--${cssVariablePrefix}animation-speed-fast: ${animation.speedfFast};`,
        );
      }
      if (animation.speedfFaster) {
        rootStyles.push(
          `--${cssVariablePrefix}animation-speed-faster: ${animation.speedfFaster};`,
        );
      }
      if (animation.speedfFlash) {
        rootStyles.push(
          `--${cssVariablePrefix}animation-speed-flash: ${animation.speedfFlash};`,
        );
      }
    }

    if (cssVariableSetting.border) {
      const border = cssVariableSetting.border;
      if (border.borderWidthXThin) {
        rootStyles.push(
          `--${cssVariablePrefix}border-width-xthin: ${border.borderWidthXThin};`,
        );
      }
      if (border.borderWidthThin) {
        rootStyles.push(
          `--${cssVariablePrefix}border-width-thin: ${border.borderWidthThin};`,
        );
      }
      if (border.borderWidthMedium) {
        rootStyles.push(
          `--${cssVariablePrefix}border-width-medium: ${border.borderWidthMedium};`,
        );
      }
      if (border.borderWidthThick) {
        rootStyles.push(
          `--${cssVariablePrefix}border-width-thick: ${border.borderWidthThick};`,
        );
      }
      if (border.borderWidthXThick) {
        rootStyles.push(
          `--${cssVariablePrefix}border-width-xthick: ${border.borderWidthXThick};`,
        );
      }

      if (border.borderRadiusSmall) {
        rootStyles.push(
          `--${cssVariablePrefix}border-radius-small: ${border.borderRadiusSmall};`,
        );
      }
      if (border.borderRadiusMedium) {
        rootStyles.push(
          `--${cssVariablePrefix}border-radius-medium: ${border.borderRadiusMedium};`,
        );
      }
      if (border.borderRadiusLarge) {
        rootStyles.push(
          `--${cssVariablePrefix}border-radius-large: ${border.borderRadiusLarge};`,
        );
      }
    }

    if (cssVariableSetting.color) {
      const color = cssVariableSetting.color;
      const setColorDetailVariable = (
        colorName: string,
        lightness: string,
        oklch?: Oklch,
      ) => {
        if (oklch) {
          const oklchString = `${oklch.lightness}% ${oklch.chroma} ${oklch.hue}`;
          rootStyles.push(
            `--${cssVariablePrefix}color-${colorName}-${lightness}: oklch(${oklchString});`,
          );
        }
      };

      for (const colorName of colorNames) {
        if (color[colorName as keyof typeof color]) {
          const gradation = color[colorName as keyof typeof color] as Record<
            number,
            Oklch | undefined
          >;
          if (gradation) {
            setColorDetailVariable(colorName, "95", gradation[95]);
            setColorDetailVariable(colorName, "90", gradation[90]);
            setColorDetailVariable(colorName, "85", gradation[85]);
            setColorDetailVariable(colorName, "80", gradation[80]);
            setColorDetailVariable(colorName, "75", gradation[75]);
            setColorDetailVariable(colorName, "70", gradation[70]);
            setColorDetailVariable(colorName, "65", gradation[65]);
            setColorDetailVariable(colorName, "60", gradation[60]);
            setColorDetailVariable(colorName, "55", gradation[55]);
            setColorDetailVariable(colorName, "50", gradation[50]);
            setColorDetailVariable(colorName, "45", gradation[45]);
            setColorDetailVariable(colorName, "40", gradation[40]);
            setColorDetailVariable(colorName, "35", gradation[35]);
            setColorDetailVariable(colorName, "30", gradation[30]);
            setColorDetailVariable(colorName, "25", gradation[25]);
            setColorDetailVariable(colorName, "20", gradation[20]);
            setColorDetailVariable(colorName, "15", gradation[15]);
            setColorDetailVariable(colorName, "10", gradation[10]);
            setColorDetailVariable(colorName, "05", gradation[5]);
          }
        }
      }

      if (color.colorScheme) {
        if (color.colorScheme.default) {
          const styles = getColorVariables(
            "default",
            color.colorScheme.default,
          );
          if (styles.length > 0) {
            rootStyles.push(...styles);
          }
        }

        for (const colorName of colorNames) {
          if (color.colorScheme[colorName as keyof typeof color.colorScheme]) {
            const variable = color.colorScheme[
              colorName as keyof typeof color.colorScheme
            ] as
              | ComponentStatePseudoClass<BaseComponentColorNameType>
              | undefined;
            if (variable) {
              const styles = getColorVariables(colorName, variable);
              if (styles.length > 0) {
                rootStyles.push(...styles);
              }
            }
          }
        }

        if (color.colorScheme.components) {
          const components = color.colorScheme.components;
          const styles =
            getColorSchemeColorComponentsStyles<BaseComponentColorNameType>(
              components,
            );
          if (styles.length > 0) {
            rootStyles.push(...styles);
          }
        }
      }
    }

    if (cssVariableSetting.miscellaneous) {
      const miscellaneous = cssVariableSetting.miscellaneous;
      if (miscellaneous.zIndexTabula) {
        rootStyles.push(
          `--${cssVariablePrefix}z-index-tabula: ${miscellaneous.zIndexTabula};`,
        );
      }
      if (miscellaneous.zIndexModal) {
        rootStyles.push(
          `--${cssVariablePrefix}z-index-modal: ${miscellaneous.zIndexModal};`,
        );
      }
      if (miscellaneous.zIndexModalContent) {
        rootStyles.push(
          `--${cssVariablePrefix}z-index-tabula-content: ${miscellaneous.zIndexModalContent};`,
        );
      }
      if (miscellaneous.zIndexHeaderIsSticky) {
        rootStyles.push(
          `--${cssVariablePrefix}z-index-header-is-sticky: ${miscellaneous.zIndexHeaderIsSticky};`,
        );
      }
    }

    if (cssVariableSetting.typography) {
      const typography = cssVariableSetting.typography;
      if (typography.font) {
        if (typography.font.family) {
          if (typography.font.family.sansSerif) {
            rootStyles.push(
              `--${cssVariablePrefix}font-family-sans-serif: ${typography.font.family.sansSerif};`,
            );
          }
          if (typography.font.family.serif) {
            rootStyles.push(
              `--${cssVariablePrefix}font-family-serif: ${typography.font.family.serif};`,
            );
          }
          if (typography.font.family.monospace) {
            rootStyles.push(
              `--${cssVariablePrefix}font-family-monospace: ${typography.font.family.monospace};`,
            );
          }
          if (typography.font.family.main) {
            rootStyles.push(
              `--${cssVariablePrefix}font-family-main: ${typography.font.family.main};`,
            );
          }
          if (typography.font.family.accent) {
            rootStyles.push(
              `--${cssVariablePrefix}font-family-accent: ${typography.font.family.accent};`,
            );
          }
          if (typography.font.family.secondary) {
            rootStyles.push(
              `--${cssVariablePrefix}font-family-secondary: ${typography.font.family.secondary};`,
            );
          }
          if (typography.font.family.tertiary) {
            rootStyles.push(
              `--${cssVariablePrefix}font-family-tertiary: ${typography.font.family.tertiary};`,
            );
          }
          if (typography.font.family.asciiArt) {
            rootStyles.push(
              `--${cssVariablePrefix}font-family-ascii-art: ${typography.font.family.asciiArt};`,
            );
          }
          if (typography.font.family.code) {
            rootStyles.push(
              `--${cssVariablePrefix}font-family-code: ${typography.font.family.code};`,
            );
          }
        }
        if (typography.font.size) {
          if (typography.font.size.xsmall) {
            rootStyles.push(
              `--${cssVariablePrefix}font-size-xsmall: ${typography.font.size.xsmall};`,
            );
          }
          if (typography.font.size.small) {
            rootStyles.push(
              `--${cssVariablePrefix}font-size-small: ${typography.font.size.small};`,
            );
          }
          if (typography.font.size.normal) {
            rootStyles.push(
              `--${cssVariablePrefix}font-size-normal: ${typography.font.size.normal};`,
            );
          }
          if (typography.font.size.medium) {
            rootStyles.push(
              `--${cssVariablePrefix}font-size-medium: ${typography.font.size.medium};`,
            );
          }
          if (typography.font.size.large) {
            rootStyles.push(
              `--${cssVariablePrefix}font-size-large: ${typography.font.size.large};`,
            );
          }
          if (typography.font.size.xlarge) {
            rootStyles.push(
              `--${cssVariablePrefix}font-size-xlarge: ${typography.font.size.xlarge};`,
            );
          }
          if (typography.font.size.xxlarge) {
            rootStyles.push(
              `--${cssVariablePrefix}font-size-xxlarge: ${typography.font.size.xxlarge};`,
            );
          }
          if (typography.font.size.xxxlarge) {
            rootStyles.push(
              `--${cssVariablePrefix}font-size-xxxlarge: ${typography.font.size.xxxlarge};`,
            );
          }
          if (typography.font.size.xxxxlarge) {
            rootStyles.push(
              `--${cssVariablePrefix}font-size-xxxxlarge: ${typography.font.size.xxxxlarge};`,
            );
          }
          if (typography.font.size.xxxxxlarge) {
            rootStyles.push(
              `--${cssVariablePrefix}font-size-xxxxxlarge: ${typography.font.size.xxxxxlarge};`,
            );
          }
        }
        if (typography.font.weight) {
          if (typography.font.weight.light) {
            rootStyles.push(
              `--${cssVariablePrefix}font-weight-light: ${typography.font.weight.light};`,
            );
          }
          if (typography.font.weight.normal) {
            rootStyles.push(
              `--${cssVariablePrefix}font-weight-normal: ${typography.font.weight.normal};`,
            );
          }
          if (typography.font.weight.medium) {
            rootStyles.push(
              `--${cssVariablePrefix}font-weight-medium: ${typography.font.weight.medium};`,
            );
          }
          if (typography.font.weight.semibold) {
            rootStyles.push(
              `--${cssVariablePrefix}font-weight-semibold: ${typography.font.weight.semibold};`,
            );
          }
          if (typography.font.weight.bold) {
            rootStyles.push(
              `--${cssVariablePrefix}font-weight-bold: ${typography.font.weight.bold};`,
            );
          }
        }
      }
    }

    if (cssVariableSetting.components) {
      const dialogue = cssVariableSetting.components.dialogue;
      if (dialogue) {
        if (dialogue.avatarSizeDefault) {
          rootStyles.push(
            `--${cssVariablePrefix}dialogue-avatar-size-default: ${dialogue.avatarSizeDefault};`,
          );
        }
        if (dialogue.avatarSizeLarge) {
          rootStyles.push(
            `--${cssVariablePrefix}dialogue-avatar-size-large: ${dialogue.avatarSizeLarge};`,
          );
        }
        if (dialogue.avatarSizeDefault) {
          rootStyles.push(
            `--${cssVariablePrefix}dialogue-avatar-size-small: ${dialogue.avatarSizeSmall};`,
          );
        }
      }
    }
  }

  return rootStyles;
}

const minolithStyleUtility = {
  getMinolithCssVariableStyles,
  getRootStyles,
};

export default minolithStyleUtility;
