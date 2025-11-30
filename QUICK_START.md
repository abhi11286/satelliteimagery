# Quick Start Guide

**Get the app running in 5 minutes!**

---

## ⚡ 3-Step Setup

### Step 1: Install
```bash
cd C:/Users/Abhisheak/Desktop/assignment
npm install
```
⏱️ **Time**: 2-5 minutes

### Step 2: Start
```bash
npm run dev
```
⏱️ **Time**: 10 seconds

### Step 3: Open
Browser opens automatically to `http://localhost:5173`

✅ **Done!** The app is running.

---

## 🎮 What You Can Do

### Map Controls
- **Zoom**: Scroll wheel or +/- buttons
- **Pan**: Click and drag
- **Toggle Satellite**: Click blue button (bottom-left)

### Drawing Tools
- **Point**: Click "Point" button (turns green) → Click map to add points
- **Polygon**: Click "Polygon" button (turns green) → Click to add vertices → Double-click to finish
- **Clear**: Click "Clear All" to remove all features
- **Deactivate**: Click button again to stop drawing

👉 **See [DRAWING_GUIDE.md](./DRAWING_GUIDE.md) for detailed drawing instructions**

### Data Persistence
- **Automatic**: State saved to browser storage
- **Refresh**: Data persists after page reload

---

## 🧪 Run Tests

```bash
npm test
```

Expected: All 7 tests pass ✅

---

## 🏗️ Build for Production

```bash
npm run build
```

Output: `dist/` folder ready to deploy

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [README.md](./README.md) | Full documentation |
| [SETUP.md](./SETUP.md) | Detailed setup guide |
| [API.md](./API.md) | API reference |
| [DEMO.md](./DEMO.md) | Demo walkthrough |
| [INDEX.md](./INDEX.md) | Complete index |

---

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 5173 in use | `npm run dev -- --port 3000` |
| Module not found | `npm install` |
| WMS tiles not loading | Check internet connection |
| Tests fail | `npx playwright install` |

---

## 📋 Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Testing
npm test                 # Run all tests
npm run test:ui          # Interactive test UI
npm run test:debug       # Debug mode

# Maintenance
npm install              # Install dependencies
npm cache clean --force  # Clear npm cache
npm list                 # List packages
```

---

## 🎯 Key Features

✅ Interactive map with satellite imagery
✅ WMS layer from NRW Geobasis
✅ Layer toggle controls
✅ Drawing tools (Point & Polygon)
✅ LocalStorage persistence
✅ Responsive design
✅ Full TypeScript support
✅ 7 comprehensive tests

---

## 📊 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **MapLibre GL JS** - Mapping
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Playwright** - Testing

---

## 🚀 Next Steps

1. ✅ Run `npm install && npm run dev`
2. ✅ Explore the application
3. ✅ Run `npm test`
4. ✅ Read [README.md](./README.md)
5. ✅ Deploy with `npm run build`

---

**Ready?** Start with:
```bash
npm install && npm run dev
```

For more details, see [SETUP.md](./SETUP.md)
