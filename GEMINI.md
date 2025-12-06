# Project Overview

This is a React.js single-page application built with Vite, designed as a landing page for a restaurant. It utilizes Tailwind CSS for styling, enhanced with DaisyUI components, and includes a custom color theme. The project also incorporates Framer Motion for animations (via the `motion` library) and Lucide React for icons.

## Technologies Used

*   **Framework**: React.js
*   **Build Tool**: Vite
*   **Styling**: Tailwind CSS, DaisyUI
*   **Animation**: Motion (likely Framer Motion)
*   **Icons**: Lucide React
*   **Linting**: ESLint

## Building and Running

To set up the project locally, ensure you have Node.js and pnpm installed.

1.  **Install Dependencies**:
    ```bash
    pnpm install
    ```

2.  **Run Development Server**:
    ```bash
    pnpm dev
    ```
    This will start the development server, usually accessible at `http://localhost:5173`.

3.  **Build for Production**:
    ```bash
    pnpm build
    ```
    This command compiles the project for production, outputting the static files into the `dist` directory.

4.  **Preview Production Build**:
    ```bash
    pnpm preview
    ```
    After building, this command serves the production build locally for previewing.

5.  **Run Linter**:
    ```bash
    pnpm lint
    ```
    This command runs ESLint to check for code style and quality issues.

## Development Conventions

*   **Code Structure**: Components are located in the `src/components` directory. Utility functions are in `src/utils`.
*   **Styling**: The project uses Tailwind CSS. Custom colors and a DaisyUI theme named `restaurant` are defined in `tailwind.config.js`.
*   **Linting**: ESLint is configured to maintain code quality and consistency. Please ensure all linting checks pass before committing changes.
*   **Animations**: Animations are implemented using the `motion` library, suggesting a preference for declarative animation patterns, likely Framer Motion.
