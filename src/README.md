# Project Structure

This project follows a feature-based and modular directory structure to ensure scalability and maintainability.

## Directory Overview

- **`src/components/`**: Reusable UI components.
  - `common/`: Basic atoms like buttons, inputs, modals.
  - `layout/`: Components that define the application's layout (Navbar, Footer, Sidebar).
- **`src/features/`**: Feature-specific logic and components. Each feature can have its own components, hooks, and services.
- **`src/pages/`**: Components that represent full pages, often associated with a route.
- **`src/hooks/`**: Custom, reusable React hooks.
- **`src/services/`**: API calls and interactions with external services.
- **`src/styles/`**: Global styles, theme definitions, and shared CSS modules.
- **`src/utils/`**: Pure utility functions, constants, and helper logic.
- **`src/context/`**: React Context providers for global state management.
- **`src/assets/`**: Static assets like images, fonts, and SVGs.

## Getting Started

1. `npm install`
2. `npm run dev`
