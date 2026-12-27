import { expect, test } from "vitest";
import baseComponentUtility from "./baseComponentUtility";

test("omits CSS module classes when unstyled", () => {
  const result = baseComponentUtility.getBaseComponentProps(
    { unstyled: true, className: "custom" },
    ["component"],
    { component: "component", variant: "variant" },
  );

  expect(result.className).toBe("custom");
});

test("keeps component, utility, and custom classes when styled", () => {
  const result = baseComponentUtility.getBaseComponentProps(
    { sizing: { aspectRatio: "16:9" }, className: "custom" },
    ["component"],
    { component: "component" },
  );

  expect(result.className).toBe("component aspect-ratio-16-9 custom");
});
