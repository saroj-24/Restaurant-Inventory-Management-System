# Reorder Planner

A full-stack restaurant inventory management system with AI-powered reorder planning. Built with React Native (mobile) and Express + MongoDB (backend).

---

## Project Structure

```
reorder-planner/
├── backend/          # Express + MongoDB REST API
├── mobile/           # React Native iOS/Android app
├── pnpm-workspace.yaml
└── README.md
```

---

## Features

- **Inventory Tracking** — Monitor stock levels with In Stock / Low Stock / Out of Stock status
- **AI Reorder Suggestions** — Claude-powered insights on what to reorder and how much
- **Order Management** — Add items to order; stock updates instantly across the app
- **Real-time Sync** — RTK Query invalidation keeps mobile UI in sync with backend
- **Item Images** — Food images served from backend with initials fallback
- **Search & Filter** — Search inventory by name with pull-to-refresh

---

## Tech Stack

### Backend
| Layer | Technology |
| Runtime | Node.js |
| Framework | Express |
| Database | MongoDB + Mongoose |
| Language | TypeScript |
| AI | Anthropic Claude API |
| Dev Server | ts-node-dev |

### Mobile
| Layer | Technology |
| Framework | React Native 0.85.3 |
| Language | TypeScript 5.8 |
| State | Redux Toolkit + RTK Query |
| Navigation | React Navigation v7 |
| Icons | react-native-vector-icons |

---

## Quick Start

### Prerequisites

- Node.js >= 22.11.0
- pnpm
- MongoDB running locally or a MongoDB Atlas URI
- Xcode 15+ (iOS) / Android Studio (Android)
- CocoaPods (iOS)

---

### 1. Clone and install

```sh
git clone https://github.com/your-username/reorder-planner.git
cd reorder-planner
pnpm install
```

---

### 2. Start the backend

```sh
cd backend
cp .env.example .env       # add your MONGODB_URI and ANTHROPIC_API_KEY
pnpm run seed              # seed the database with sample inventory
pnpm run dev               # starts on http://localhost:3000
```

Backend endpoints:
```
http://localhost:3000/api/inventory
http://localhost:3000/api/inventory/reorder-plan
http://localhost:3000/images/inventory/<item>.png
```

---

### 3. Start the mobile app

```sh
cd mobile
npm install
bundle install && bundle exec pod install   # iOS only
npm start                                   # start Metro
npm run ios                                 # run on iOS simulator
```

For a specific simulator:
```sh
npx react-native run-ios --simulator "iPhone 15 Pro Max"
```

---

##  Environment Variables

Create `backend/.env` from `.env.example`:

```env
MONGODB_URI=mongodb://localhost:27017/restaurant_inventory
ANTHROPIC_API_KEY=your_anthropic_key_here
PORT=3000
```

---

## API Reference

| Method | Endpoint | Description |
| GET | `/api/inventory` | List all inventory items |
| POST | `/api/inventory` | Create a new item |
| GET | `/api/inventory/reorder-plan` | Generate AI reorder plan |
| PATCH | `/api/inventory/:id/order` | Place an order, updates stock & status |

## Workspaces

This project uses pnpm workspaces:

```yaml
# pnpm-workspace.yaml
packages:
  - backend
  - mobile
```

Run scripts across packages:
```sh
pnpm --filter backend dev
pnpm --filter mobile start
```

---

## Sub-project READMEs

- [`backend/README.md`](./backend/README.md) — Backend setup, seeding, and API docs
- [`mobile/README.md`](./mobile/README.md) — Mobile setup, folder structure, and troubleshooting

---
