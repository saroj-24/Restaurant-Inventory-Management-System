# Reorder Planner — Mobile App

A React Native app for restaurant inventory management and AI-powered reorder planning. Built with TypeScript, Redux Toolkit, and RTK Query.

---

## Features

- **Inventory Management** — View all stock items with real-time status (In Stock / Low Stock / Out of Stock)
- **Reorder Plan** — AI-generated reorder suggestions based on daily usage and thresholds
- **AI Insight** — Claude-powered insight summarizing what needs urgent attention
- **Add to Order** — Order items directly from the app; stock updates instantly in the backend
- **Pull to Refresh** — Swipe down to fetch the latest inventory data
- **Search** — Filter inventory items by name in real time
- **Item Details** — View stock overview, reorder recommendation, and reasons per item

---

## Tech Stack

| Layer | Technology | Version |
| Framework | React Native | 0.85.3 |
| Language | TypeScript | ^5.8.3 |
| UI Library | React | 19.2.3 |
| State Management | Redux Toolkit | ^2.11.2 |
| API Layer | RTK Query (built into Redux Toolkit) | ^2.11.2 |
| React Redux | react-redux | ^9.2.0 |
| Navigation | React Navigation Native Stack | ^7.14.14 |
| Tab Navigation | React Navigation Bottom Tabs | ^7.15.13 |
| Icons | react-native-vector-icons | ^10.3.0 |
| Safe Area | react-native-safe-area-context | ^5.7.0 |
| Screens | react-native-screens | ^4.24.0 |
| Path Aliases | babel-plugin-module-resolver | ^5.0.3 |
| Backend | Express + MongoDB (see `/backend`) | — |

---



---

##Getting Started

### Prerequisites

- **Node.js** >= 22.11.0
- **Xcode** 15+ with iOS 18 SDK (for iOS)
- **Android Studio** (for Android)
- **CocoaPods** (for iOS native deps)
- **Backend server** running — see `/backend/README.md`

### 1. Install dependencies

```sh
npm install
```

### 2. Install iOS pods

```sh
bundle install
bundle exec pod install
```

### 3. Configure API URL

Open `src/config/api.ts` and set your backend URL:

```ts
// iOS Simulator — localhost works
const BASE_URL = 'http://localhost:3000/api';
export const IMAGE_BASE_URL = 'http://localhost:3000';

// Physical device — use your machine's local IP instead:
// const BASE_URL = 'http://192.168.x.x:3000/api';
// export const IMAGE_BASE_URL = 'http://192.168.x.x:3000';
```

### 4. Start Metro

```sh
npm start
```

### 5. Run the app

**iOS**
```sh
npm run ios

# Target a specific simulator
npx react-native run-ios --simulator "iPhone 15 Pro Max"
```

**Android**
```sh
npm run android
```

---

## API Endpoints Used

| Method | Endpoint | Description |
| GET | `/api/inventory` | Fetch all inventory items |
| GET | `/api/inventory/reorder-plan` | Get AI reorder suggestions |
| PATCH | `/api/inventory/:id/order` | Add ordered quantity, recalculates status |

---

## Data Flow

```
User places order
  → PATCH /api/inventory/:id/order
  → Backend recalculates status (in_stock / low_stock / out_of_stock)
  → RTK Query invalidates 'Inventory' tag
  → GET /api/inventory auto-refetches
  → UI updates instantly across all screens
```
## Scripts

```sh
# Start Metro bundler
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# TypeScript check
npm run typecheck

# Lint
npm run lint

# Run tests
npm test

# Clear Metro cache
npm start -- --reset-cache
```

---

**Metro bundler cache issues**
```sh
npm start -- --reset-cache
```

**iOS build fails after installing new packages**
```sh
bundle exec pod install
```

**Android build fails**
```sh
cd android && ./gradlew clean && cd ..
npm run android
```

**Node version mismatch**
> This project requires Node >= 22.11.0. Use `nvm use 22` or install the correct version from [nodejs.org](https://nodejs.org).

---