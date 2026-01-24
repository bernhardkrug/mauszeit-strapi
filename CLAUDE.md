# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is **mauszeit-strapi**, a Strapi 5 headless CMS backend. It provides a REST API for content management with TypeScript support throughout.

- **Strapi Version:** 5.33.3
- **Node Requirements:** >=20.0.0 <=24.x.x
- **Database:** SQLite (development), supports MySQL/PostgreSQL
- **Package Manager:** bun (bun.lock), npm/yarn compatible

## Common Commands

```bash
# Development - starts server with hot reload on http://localhost:1337
bun run develop

# Production build and start
bun run build          # Build admin panel
bun run start          # Start production server (no hot reload)

# Interactive console with Strapi context
bun run console

# Upgrade Strapi
bun run upgrade        # Upgrade to latest
bun run upgrade:dry    # Dry-run upgrade check
```

Admin panel: http://localhost:1337/admin

## Architecture

### Content Type Structure

Content types live in `src/api/<name>/` with this structure:
```
src/api/<name>/
├── content-types/<name>/schema.json   # Schema definition
├── controllers/<name>.ts              # Request handlers
├── routes/<name>.ts                   # Route definitions
├── services/<name>.ts                 # Business logic
```

Controllers, routes, and services use Strapi's factory pattern (`factories.createCoreController`, etc.) for standard CRUD operations. Customize by extending these factories.

### Configuration

All configuration in `config/`:
- `database.ts` - Database connection (SQLite default at `.tmp/data.db`)
- `server.ts` - Host/port settings
- `admin.ts` - Admin panel auth secrets
- `api.ts` - REST API defaults (pagination: 25 default, 100 max)
- `middlewares.ts` - Middleware pipeline
- `plugins.ts` - Plugin configurations (empty, ready for customization)

### Type Generation

TypeScript definitions auto-generate to `types/generated/`:
- `contentTypes.d.ts` - All content type schemas
- `components.d.ts` - Component schemas

These regenerate when content types change.

### Hooks and Extensions

- `src/index.ts` - Bootstrap and register hooks for app lifecycle
- `src/extensions/` - Override/extend built-in plugins

### Environment Variables

Key variables in `.env`:
- `HOST`, `PORT` - Server binding
- `APP_KEYS` - Session signing (4 comma-separated keys)
- `ADMIN_JWT_SECRET`, `API_TOKEN_SALT`, `JWT_SECRET` - Auth secrets
- `DATABASE_CLIENT`, `DATABASE_FILENAME` - Database config

## Current Content Types

- **Home** (`src/api/home/`) - Single type with required `header` string field, supports draft/publish workflow

## Built-in Plugins

Users-permissions, Upload, i18n, Content Releases, Review Workflows are pre-configured. Add custom plugins in `config/plugins.ts`.
