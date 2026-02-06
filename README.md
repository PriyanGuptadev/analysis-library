# Library Asset Explorer

A simple, clean React + TypeScript application that allows users to browse, search, and explore analytics assets such as KPIs, layouts, and storyboards.

This project focuses on **core user flows, clarity, and usability**, rather than heavy visual design or backend integration.

---

## ✨ Features

### 1. Library Page

* Central place to browse all available analytics assets
* Assets are displayed as cards with name, description, and last updated date

### 2. Tabs (Filtering)

* **Featured** – Curated assets
* **KPI** – Key Performance Indicators
* **Layouts** – Dashboard layouts
* **Storyboards** – Story-based analytics

Tabs filter assets instantly without page reloads.

### 3. Search

* Search assets by name or description
* Real-time filtering as the user types
* Recent searches are stored locally (in state)
* Clear search option

### 4. Asset Details Modal

* Click on any asset card to view details
* Displays asset metadata and description
* Modal can be closed using the close button

### 5. Request Flow

* Request button available in the header
* Demonstrates how users can request new assets
* UI-only flow (no backend required)

### 6. Empty State Handling

* Helpful message shown when no assets match the search

---

## 🧠 Design Philosophy

* **Function-first UI** – focus on usability and interaction
* **Clean and centered layout** – avoids edge-to-edge stretching
* **Minimal dependencies** – no UI frameworks or icon libraries
* **Progressive disclosure** – details shown only when needed

The UI is intentionally simple and scalable, aligned with real-world product development practices.

---

## 🛠️ Tech Stack

* **React** (with Hooks)
* **TypeScript**
* **Vite**
* **Tailwind CSS**

---

## 📂 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── AssetCard.tsx
│   ├── AssetModal.tsx
│   ├── SearchBar.tsx
│   └── ...
├── pages/
│   └── LibraryPage.tsx
├── data/
│   └── mockData.ts    # Mock asset data
├── App.tsx
└── main.tsx
```

---

## 🚀 Getting Started

1. Install dependencies

```bash
npm install
```

2. Start the development server

```bash
npm run dev
```

3. Open the app in your browser

```
http://localhost:5173
```

---

## 📌 Notes

* This project uses **mock data** only
* No backend or API integration is required
* Advanced features (favorites, trending, KPI drill-downs) are intentionally out of scope

---

## ✅ Status

✔ Core requirements completed
✔ Functional testing done
✔ UI enhanced and polished
✔ Ready for review or submission

---

## 📄 License

This project is for demonstration and evaluation purposes.
