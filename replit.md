# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the Rali financial literacy mobile app for Indian teenagers.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5 (api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Mobile**: Expo (React Native) with Expo Router

## Artifacts

### Rali (`artifacts/rali`)
- **Type**: Expo mobile app
- **Purpose**: Gamified financial literacy for Indian teenagers (ages 14-18)
- **Key Features**:
  - Onboarding quiz — assigns Beginner / Intermediate / Advanced level
  - Daily financial scenarios with Indian context (UPI, food delivery, BGMI, pocket money)
  - Money Time Travel — see how decisions impact wealth over 1/5/10 years
  - Gamification — XP, coins, streaks, spin-the-wheel, daily challenges
  - Leaderboard — compete with friends
  - Dashboard — spending vs saving, category breakdown, weekly insights
  - Badges system
  - Dark, Gen-Z aesthetic (purple/neon green palette)
- **Persistence**: AsyncStorage (no backend needed)
- **Screens**: Onboarding, Home, Play, Scenarios, Dashboard, Profile

### API Server (`artifacts/api-server`)
- Express 5 + TypeScript backend

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Data Structure

All app data is stored locally via AsyncStorage:
- `rali_profile` — user profile (name, level, xp, coins, streak, badges, completedScenarios)
- `rali_history` — scenario results history

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
