# react-minolith

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/minominolyly/react-minolith/blob/main/LICENSE)
[![NPM Version](https://img.shields.io/npm/v/react-minolith)](https://www.npmjs.com/package/react-minolith)
[![npm downloads](https://img.shields.io/npm/dm/react-minolith)](https://www.npmjs.com/package/react-minolith)

react-minolith is an open-source React component library that wraps [minolith](https://github.com/minominolyly/minolith) with typed React components.

It combines accessible HTML element wrappers, minolith utility classes, Emotion styles, Sass modules, and TypeScript props. The package supports top-level imports as well as individual subpath imports for smaller entry points.

## Features

- React 19 and strict TypeScript support
- Minolith utility props such as `fore`, `back`, `spacing`, `sizing`, `border`, and `positioning`
- Emotion-based CSS customization with the standard `css` prop
- Polymorphic `as` prop for replacing rendered elements
- Light and dark color scheme support
- Client-side custom CSS variable injection
- Ready-to-use backgrounds, layouts, HTML components, navigation, and forms
- Tree-friendly category and component subpath exports
- Storybook documentation and examples

## Requirements

- React `^19.0.0`
- React DOM `^19.0.0`
- `@emotion/react` `^11.14.0`

## Installation

```shell
npm install react-minolith @emotion/react
```

The package does not need a separate minolith runtime package in application code. Import the React components from `react-minolith` and wrap your application with `Minolith` as needed.

## Quick Start

```tsx
import { useState } from "react";
import {
  Button,
  Container,
  Footer,
  Header,
  Heading,
  Main,
  Minolith,
  Section,
} from "react-minolith";

export default function HelloWorldPage() {
  const [colorScheme, setColorScheme] = useState<"light" | "dark">("light");

  return (
    <Minolith colorScheme={colorScheme}>
      <Header>
        <Container>
          <Heading level={1}>react-minolith</Heading>
        </Container>
      </Header>

      <Main>
        <Container>
          <Section spacing={{ padding: { y: 1 } }}>
            <Button
              colorName="blue"
              spacing={{ margin: { top: 1 } }}
              onClick={() =>
                setColorScheme((current) =>
                  current === "light" ? "dark" : "light",
                )
              }
            >
              Toggle color scheme
            </Button>
          </Section>
        </Container>
      </Main>

      <Footer>
        <Container>© react-minolith</Container>
      </Footer>
    </Minolith>
  );
}
```

## Imports

Import several components from the package entry point:

```tsx
import { Button, Container, Heading, Minolith } from "react-minolith";
```

Import a category barrel:

```tsx
import { Button, Card } from "react-minolith/components";
import { Container, Column } from "react-minolith/layouts";
import { Dot, Stripe } from "react-minolith/backgrounds";
```

Import an individual component or utility:

```tsx
import Button from "react-minolith/components/Button";
import Container from "react-minolith/layouts/Container";
import classNameUtility from "react-minolith/utilities/classNameUtility";
```

Types are exported alongside components and can also be imported through package subpaths:

```tsx
import type { ButtonProps } from "react-minolith/components/Button";
import type { ColorName, ColorScheme } from "react-minolith";
```

## Component Categories

### Base

- `Minolith`
- `MinolithClientCustomCssVariablesProvider`
- `Tabula`

`Minolith` provides a color scheme context and the base Tabula wrapper. `Tabula` applies minolith utility props and CSS variables to a `div` or the element selected with `as`.

### Layouts

- `Centering`
- `Column`
- `Columns`
- `Container`

### HTML Components

- `Abbreviation`
- `Accordion` and accordion details/summary
- `Badge`
- `Blockquote`
- `Breadcrumb`, `Breadcrumbs`, and `BreadcrumbsNav`
- `Button`
- `Canvas`
- `Card`, `CardHeader`, `CardBody`, and `CardFooter`
- `Definition`
- `Delete`
- `DescriptionList`, `DescriptionTerm`, `DescriptionDetails`, and `DescriptionListItem`
- `Dialogue` and dialogue message/avatar/name parts
- `Div`
- `Figure`, `FigureContent`, and `FigureCaption`
- `Footer`
- `Form`
- `Hamburger`
- `Header`
- `Heading`
- `Input`
- `Insert`
- `Label`
- `Link`
- `Loader`
- `Main`
- `Message`, `MessageHeader`, and `MessageBody`
- `Modal` and `ModalContent`
- `Nav`, `NavAccordion`, `NavBrand`, `NavMenu`, and related brand/menu parts
- `Output`
- `Paragraph`
- `PreformattedText`
- `Progress`
- `Ruby` and ruby text/word/parentheses parts
- `Sample`
- `Section`
- `Span`
- `Textarea`

### Backgrounds

- `Dot`
- `Gingham`
- `Rhombus`
- `Stripe`
- `Zigzag`

### Utilities and Types

- `classNameUtility`
- `emotionStyleUtility`
- `minolithStyleUtility`
- Public utilities in `react-minolith/types`
- Shared internal models in `react-minolith/models`

Browse the full API and interactive examples in [Storybook](https://minominolyly.github.io/react-minolith/).

## Styling and Props

Most components accept shared styling props:

```tsx
<Button
  colorName="blue"
  fore={{ color: { default: { name: "blue", lightness: "800" } } }}
  back={{ color: { default: { name: "gray", lightness: "100" } } }}
  border={{ width: "thin", style: "solid" }}
  positioning={{ position: "relative" }}
  sizing={{ width: "100%", maxWidth: "20rem" }}
  spacing={{
    margin: { y: 1 },
    padding: { x: 2, y: 1 },
  }}
  className="custom-button"
  css={{ borderRadius: "0.5rem" }}
>
  Styled button
</Button>
```

Available shared props include:

| Prop | Purpose |
| --- | --- |
| `fore` | Foreground color configuration |
| `back` | Background color configuration |
| `highlighter` | Highlight color configuration |
| `border` | Border width, style, radius, and related properties |
| `positioning` | Position-related CSS properties |
| `sizing` | Width, height, aspect ratio, and size limits |
| `spacing` | Margin and padding values |
| `className` | Additional CSS class names |
| `css` | Emotion interpolation or styles |
| `as` | Replaces the default rendered HTML element |

The exact value shapes are defined by the exported prop types. Run strict TypeScript type checking or refer to the generated declarations in `dist/types` after building.

### Polymorphic Elements

Use `as` when a component should render a different element:

```tsx
<NavMenuItem as="a" href="/about">
  About
</NavMenuItem>

<Container as="main" isFluid>
  Content
</Container>
```

Passing native element props, such as `href`, `disabled`, or `aria-*`, remains available when the selected element supports them.

### Color Schemes

Set the application color scheme through `Minolith`:

```tsx
<Minolith colorScheme="dark">
  <Button colorName="violet">Dark theme button</Button>
</Minolith>
```

Supported values are `light` and `dark`. Components can also use semantic color names such as `primary`, `secondary`, `success`, `warning`, and `danger`, where supported.

Standard minolith color names include:

- `gray`
- `red`
- `coral`
- `orange`
- `yellow`
- `lime`
- `green`
- `cyan`
- `blue`
- `violet`
- `magenta`

### Custom CSS Variables

Use `MinolithClientCustomCssVariablesProvider` in a client component to insert custom minolith CSS variables:

```tsx
"use client";

import { MinolithClientCustomCssVariablesProvider } from "react-minolith";

export function AppProviders({ children }: React.PropsWithChildren) {
  return (
    <MinolithClientCustomCssVariablesProvider
      minolithCssVariables={
        {
          // Supply custom MinolithCssVariables values here.
        }
      }
    >
      {children}
    </MinolithClientCustomCssVariablesProvider>
  );
}
```

The provider uses React insertion effects and updates a shared style element when `minolithCssVariables` changes.

## Development

```shell
npm install
npm run dev
```

Available scripts:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Lint `src` with ESLint |
| `npm test -- --run` | Run the Vitest/Storybook test configuration once |
| `npm run build` | Build the library and generated declaration files |
| `npm run storybook` | Start Storybook on port `6006` |
| `npm run build-storybook` | Build the static Storybook site |
| `npm run preview` | Preview a Vite build |

Before submitting changes, run the smallest relevant validation:

```shell
npm run lint
npm test -- --run
npm run build
npm run build-storybook
```

Generated `dist/` and `storybook-static/` directories are excluded from source control.

## Repository Structure

```text
src/
  react-minolith.ts  # Package entry point
  backgrounds/       # Pattern backgrounds
  base/              # Minolith, Tabula, and providers
  components/        # HTML element wrappers
  contexts/          # React contexts
  layouts/           # Layout components
  models/            # Shared internal prop types
  types/             # Public utility types
  utilities/         # Class name and CSS utilities
docs/                # Storybook MDX documentation
.storybook/          # Storybook configuration
```

## Contributing

1. Follow the existing component, prop, barrel export, and Storybook patterns.
2. Update the component index and `package.json` exports for new public subpaths.
3. Keep strict TypeScript types and DOM props free from invalid custom properties.
4. Use the shared utility functions instead of duplicating class and Emotion style logic.
5. Run linting and the relevant build or test command before submitting.

Repository-specific agent instructions are available in [agent.md](./agent.md).

## License

This project is licensed under the terms of the [MIT license](https://github.com/minominolyly/react-minolith/blob/main/LICENSE).
