import type { Property } from "csstype";

type Gutter =
  | Property.Padding
  | number
  | {
      x?: Property.Padding | number;
      y?: Property.Padding | number;
    };

export type { Gutter as default };
