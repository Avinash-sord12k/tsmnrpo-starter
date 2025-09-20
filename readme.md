# Monorepo: Template Setup for NestJS + Vite + Shared Packages

This repository demonstrates a monorepo setup designed for projects where multiple applications share common functionality, such as utilities, configs, types/interfaces, constants, and more.

# Structure

  Apps:
  - NestJS app – Backend application
  - Vite + React app – Frontend application

  - Shared package – A reusable package containing code that can be consumed by both apps (e.g., utilities, types, constants, etc.)

Purpose
  - The monorepo structure allows:
  - Centralized management of shared code and dependencies
  - Consistent configuration and type safety across apps
  - Easier development, testing, and deployment for multiple projects in a single repository

## Setup

```bash
npm install

# Build all packages
npm run build
```

## Structure
```bash
.
├── app
│   ├── nest
│   │   ├── package.json
│   │   ├── src
│   │   └── tsconfig.json
│   └── vite
│       ├── README.md
│       ├── eslint.config.js
│       ├── index.html
│       ├── package.json
│       ├── public
│       ├── src
│       ├── tsconfig.app.json
│       ├── tsconfig.json
│       ├── tsconfig.node.json
│       └── vite.config.ts
├── package
│   └── shared
│       ├── package.json
│       ├── src
│       ├── tsconfig.base.json
│       ├── tsconfig.cjs.json
│       ├── tsconfig.esm.json
│       └── tsconfig.types.json
├── package-lock.json
└── package.json
```