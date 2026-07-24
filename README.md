# Mod Report

Mod Report is a web application for creating and sharing structured Minecraft mod issue reports. It provides a easy way to report bugs by collecting mod information, environment details, issue descriptions, and log files from users in a single report. Each report is assigned a unique shareable link, making it easier for mod developers to understand, reproduce, and resolve reported issues.

## Features

- Create structured mod issue reports
- Generate shareable report links
- View reports in a clean, readable format
- Copy report links with one click
- Automatic report expiration

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Prisma ORM
- Prisma Postgres
- Zod

## Getting Started

### Clone the repository

```bash
git clone https://github.com/KalanaBamunuarachch/mod-report.git
cd mod-report
```

### Install dependencies
      
```bash
bun install
```

### Configure environment variables

Create a `.env` file:

```env
DATABASE_URL=your_database_url
```

### Run database migrations

```bash
bunx prisma migrate dev
```

### Start the development server

```bash
bun dev
```
