# Restaurant Inventory Management — Backend

A **Node.js + Express + TypeScript** REST API with **MongoDB** database and optional **Google Gemini AI** insights.

---


## Prerequisites

Make sure you have these installed:

| Tool | Version | Download |

| Node.js | >= 18.0.0 | https://nodejs.org |
| pnpm | >= 8.0.0 | `npm install -g pnpm` |
| MongoDB | >= 7.0 | https://www.mongodb.com/try/download/community |

---

## Getting Started

### 1. Install Dependencies

```bash
cd backend
pnpm install
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env
```

Open `.env` and fill in your values:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/restaurant_inventory
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Start MongoDB

**macOS:**
```bash
brew services start mongodb-community
```

**Windows:**
```bash
net start MongoDB
```

**Linux:**
```bash
sudo systemctl start mongod
```

### 4. Seed the Database

```bash
pnpm seed
```

Expected output:
```
Connecting to MongoDB...
Connected to MongoDB.
Clearing existing items...
Seeding inventory items...

Seeded 12 items:

  Tomato        IN STOCK      5 kg
  Milk          LOW STOCK     2 L
  Flour         OUT OF STOCK  0 kg
  ...

Seed complete!
```

### 5. Start the Development Server

```bash
pnpm dev
```

Expected output:
```
MongoDB Connected
Server running on http://localhost:3000
nventory API: http://localhost:3000/api/inventory
Reorder Plan:  http://localhost:3000/api/inventory/reorder-plan
```

---

## API Endpoints

### Health Check

```
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-05-10T10:00:00.000Z"
}
```

---

### Get All Inventory Items

```
GET /api/inventory
```

**Response:**
```json
{
  "items": [
    {
      "_id": "664abc123...",
      "name": "Flour",
      "quantity": 0,
      "unit": "kg",
      "threshold": 5,
      "avgDailyUsage": 2.5,
      "image": "flour",
      "description": "Essential baking ingredient.",
      "category": "Dry Goods",
      "status": "out_of_stock",
      "createdAt": "2026-05-10T09:00:00.000Z",
      "updatedAt": "2026-05-10T09:00:00.000Z"
    }
  ]
}
```

---

### Get Reorder Plan

```
GET /api/inventory/reorder-plan
```

Fetches suggestions for all low/out-of-stock items with optional AI insight.

**Response:**
```json
{
  "suggestions": [
    {
      "item": {  },
      "suggestedQuantity": 20,
      "priority": "high",
      "daysOfStockLeft": 0,
      "estimatedDaysAfterReorder": 8
    }
  ],
  "aiInsight": "Flour and Milk are critically low — reorder immediately.",
  "generatedAt": "2026-05-10T10:00:00.000Z",
  "allWellStocked": false
}
```

---

### Create Inventory Item

```
POST /api/inventory
```

**Request Body:**
```json
{
  "name": "Pepper",
  "quantity": 0,
  "unit": "kg",
  "threshold": 1,
  "avgDailyUsage": 0.3,
  "image": "pepper",
  "description": "Black pepper for seasoning.",
  "category": "Spices"
}
```

**Response:** `201 Created` with the saved item including auto-calculated status.

---

## Stock Status Logic

Status is automatically calculated on every save:

| Condition | Status |
| `quantity === 0` | `out_of_stock` |
| `quantity < threshold` | `low_stock` |
| `quantity >= threshold` | `in_stock` |

---

## Gemini AI (Optional)

The reorder plan includes an AI-generated insight when a valid `GEMINI_API_KEY` is set.

- If the key is missing → `aiInsight` returns `null`
- If Gemini fails or returns malformed response → `aiInsight` returns `null`
- The API **never returns a 500** due to Gemini failure — it always falls back gracefully

**Get a free API key:** https://aistudio.google.com/app/apikey

---

## Available Scripts

| Script | Command | Description |
| Start dev server | `pnpm dev` | Runs with hot reload 
| Seed database | `pnpm seed` | Clears and populates DB 
| Type check | `pnpm typecheck` | Runs `tsc --noEmit` 
| Build | `pnpm build` | Compiles to `dist/` |
| Start production | `pnpm start` | Runs compiled build 

---

## Environment Variables

| Variable | Required | Description |
| `PORT` | No | Server port (default: `3000`) 
| `MONGODB_URI` | Yes | MongoDB connection string 
| `GEMINI_API_KEY` | No | Google Gemini API key for AI insights 

---

## Testing the API

```bash
# Health check
curl http://localhost:3000/health

# Get all items
curl http://localhost:3000/api/inventory

# Get reorder plan
curl http://localhost:3000/api/inventory/reorder-plan

# Create a new item
curl -X POST http://localhost:3000/api/inventory \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pepper",
    "quantity": 0,
    "unit": "kg",
    "threshold": 1,
    "avgDailyUsage": 0.3,
    "image": "pepper",
    "description": "Black pepper for seasoning.",
    "category": "Spices"
  }'
```

---

## Database

### Local MongoDB

```
MONGODB_URI=mongodb://localhost:27017/restaurant_inventory
```

### MongoDB Atlas (Cloud)

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/restaurant_inventory
```

---

## Acceptance Criteria Met

| # | Criteria | Status |
| 1 | `pnpm seed` populates DB with various stock states 
| 2 | `GET /api/inventory/reorder-plan` returns suggestions 
| 3 | Gemini error → fallback null, never a 500 
| 7 | `tsc --noEmit` passes with zero errors 