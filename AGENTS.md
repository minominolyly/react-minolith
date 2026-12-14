# AGENTS.md

## Purpose

- This repository provides the React component wrapper for the `minolith` Sass/CSS design system.
- Keep changes consistent with the existing component structure and public package API.
- This is an alpha library: preserve backward compatibility unless the change explicitly requires a breaking update.
- Maintain public APIs, type declarations, Storybook stories, and package builds together.

## Repository layout

- `src/react-minolith.ts`: top-level package exports.
- `src/base/`: base components such as `Minolith` and `Tabula`.
- `src/components/`: React wrappers for HTML elements and UI components.
- `src/layouts/`: layout components.
- `src/backgrounds/`: background pattern components.
- `src/contexts/`: React contexts.
- `src/models/`: shared internal prop types.
- `src/types/`: public utility types.
- `src/utilities/`: class-name and style utilities.
- `src/<category>/index.ts`: category barrel exports.
- `docs/`: Storybook MDX documentation.
- `.storybook/`: Storybook configuration.
- `dist/`: generated build output. It is ignored by Git and must not be edited directly.
- `storybook-static/`: generated Storybook output. It is ignored by Git and must not be edited directly.

Each feature directory should normally use the following file structure:

- `Foo.tsx`: component implementation.
- `FooProps.ts`: public prop types.
- `BaseFooProps.ts`: shared prop types.
- `Foo.module.scss`: component styles.
- `Foo.stories.tsx`: Storybook story.
- `index.ts`: default, named, and type exports.

## Development setup

- Use Node.js and npm.
- Install dependencies with `npm install` or `npm ci` when a lockfile is present.
- Run the development server with `npm run dev`.
- Build the library and generated type declarations with `npm run build`.
- Run Storybook with `npm run storybook`.
- Build Storybook with `npm run build-storybook`.

The build uses React 19, TypeScript 6, Emotion, Sass modules, Vite, and `vite-plugin-dts`.

## Editing conventions

- Use 2-space indentation and UTF-8.
- Use CRLF line endings, as configured by `.editorconfig`.
- Preserve trailing newline and remove trailing whitespace.
- Maintain TypeScript `strict` mode and prioritize type safety.
- Follow existing component structure, naming, export, and prop conventions.
- For client components, maintain the existing `"use client"` policy where necessary.
- Where the `as` prop replaces elements, use the same generics and type design as existing components.
- Build class names with the shared utilities:
  - `classNameUtility`
  - `emotionStyleUtility`
  - `minolithStyleUtility`
- Follow existing naming conventions for Emotion CSS custom properties and style names.
- Remove values that are not used during prop destructuring so invalid props are not passed to the DOM.
- Do not leave unused imports, variables, or parameters.
- Reuse existing types, utilities, style patterns, barrel exports, and naming patterns before adding equivalents.
- Avoid unrelated changes and do not revert or overwrite existing work in the tree.

## Change scope

- Modify `src/` for component behavior, styles, types, utilities, contexts, or exports.
- Modify `docs/` or `.storybook/` only when documentation or Storybook configuration needs to reflect the change.
- Add a colocated story for each public component in `src/**/*.stories.tsx`.
- Reflect the category and component name in each Storybook `title`.
- Include representative props and a `Minolith` wrapper when appropriate.
- When adding or renaming a component, background, layout, or utility, verify the relevant category `index.ts` and `src/react-minolith.ts`.
- Normally update both `src/<category>/<Name>/index.ts` and the `exports` field in `package.json` when publishing an individual subpath.
- Updating a category barrel is sufficient to expose an addition at the top level because `src/react-minolith.ts` re-exports category barrels.
- Update README or public examples when introducing or changing a public API or import method.
- When changing the public API, verify generated type declarations and preserve existing usage patterns.
- Do not commit generated files under `dist/` or `storybook-static/`.

## Validation

- After code changes, run `npm run lint`.
- For type, public API, or build changes, run `npm run lint` and `npm run build`.
- Run `npm test -- --run` for testable behavior changes.
- Run the smallest relevant test or Storybook validation for focused fixes, then run broader checks when feasible.
- Review `git --no-pager diff` before finishing and ensure generated directories are not part of the change.
