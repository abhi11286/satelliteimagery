# Setup & Demo Instructions

## 📋 Prerequisites

Before starting, ensure you have:
- **Node.js**: v16 or higher
- **npm**: v7 or higher
- **Git**: For version control (optional)
- **Modern Browser**: Chrome, Firefox, Safari, or Edge

Check your versions:
```bash
node --version    # Should be v16+
npm --version     # Should be v7+
```

## 🚀 Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd C:/Users/Abhisheak/Desktop/assignment
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- React 18
- TypeScript
- Vite
- MapLibre GL JS
- Zustand
- Tailwind CSS
- Playwright (for testing)
- Lucide React (icons)

**Expected Time**: 2-5 minutes depending on internet speed

### Step 3: Verify Installation

Check that all dependencies are installed:
```bash
npm list --depth=0
```

You should see all packages listed without errors.

## 🎮 Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

**Expected Output**:
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

The browser should automatically open to `http://localhost:5173/`

### What You'll See

1. **Header**: "Satellite Imagery Viewer" with blue gradient background
2. **Map**: Interactive map centered on NRW, Germany (Düsseldorf area)
3. **Controls Panel** (bottom-left):
   - Satellite layer toggle button
   - Drawing tools (Point & Polygon buttons)
   - Feature counter (when features exist)
   - Clear all button (when features exist)

### Interacting with the App

#### Toggle Satellite Layer
1. Click the "Hide Satellite" button
2. The WMS satellite layer should disappear
3. Click "Show Satellite" to bring it back

#### Drawing Tools (UI Demo)
1. Click the "Point" button - it should turn green
2. Click again to deactivate
3. Click the "Polygon" button - it should turn green
4. Click again to deactivate

#### Map Interactions
- **Zoom**: Scroll wheel or +/- buttons (top-right)
- **Pan**: Click and drag the map
- **Rotate**: Right-click and drag (if supported)

## 🧪 Running Tests

### Playwright Setup

Playwright is already configured. First-time setup:

```bash
npx playwright install
```

This installs browser binaries for testing.

### Run All Tests

```bash
npm test
```

**Expected Output**:
```
Running 7 tests using 2 workers

✓ [chromium] › tests/map.spec.ts:6:3 › should load the map container
✓ [chromium] › tests/map.spec.ts:16:3 › should load WMS layer
✓ [chromium] › tests/map.spec.ts:28:3 › should toggle satellite layer visibility
✓ [chromium] › tests/map.spec.ts:56:3 › should display header with title
✓ [chromium] › tests/map.spec.ts:62:3 › should have drawing tools available
✓ [chromium] › tests/map.spec.ts:69:3 › should toggle drawing modes
✓ [firefox] › tests/map.spec.ts:6:3 › should load the map container
...

7 passed (2.5s)
```

### Interactive Test UI

For a visual test runner:

```bash
npm run test:ui
```

This opens Playwright's interactive UI where you can:
- See all tests
- Run individual tests
- Watch test execution
- Debug failures

### Debug Mode

For step-by-step debugging:

```bash
npm run test:debug
```

This opens the Playwright Inspector where you can:
- Step through each test action
- Inspect DOM elements
- Check network requests
- View console logs

### Test Coverage

The test suite includes:

1. **Map Loading** - Verifies map container renders
2. **WMS Layer Loading** - Confirms satellite layer loads
3. **Layer Toggle** - Tests show/hide functionality
4. **Header Display** - Checks title appears
5. **Drawing Tools** - Verifies buttons exist
6. **Drawing Mode Toggle** - Tests button state changes

## 📦 Building for Production

### Create Production Build

```bash
npm run build
```

**Expected Output**:
```
vite v5.0.0 building for production...
✓ 1234 modules transformed
dist/index.html                   0.45 kB │ gzip:   0.30 kB
dist/assets/index-abc123.js    145.67 kB │ gzip:  48.23 kB
dist/assets/index-def456.css     5.23 kB │ gzip:   1.45 kB

✓ built in 2.34s
```

### Preview Production Build

```bash
npm run preview
```

Opens the production build locally at `http://localhost:4173/`

## 🔧 Configuration Files

### Key Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite build configuration |
| `tsconfig.json` | TypeScript compiler options |
| `tailwind.config.js` | Tailwind CSS customization |
| `playwright.config.ts` | Playwright test configuration |
| `.env.example` | Environment variables template |

### Environment Variables

Create a `.env` file from the template:

```bash
cp .env.example .env
```

Edit `.env` to customize:
```
VITE_MAP_CENTER_LAT=51.96
VITE_MAP_CENTER_LNG=7.6
VITE_MAP_ZOOM=8
```

## 📁 Project Structure

```
assignment/
├── src/
│   ├── components/
│   │   ├── MapView.tsx          # Map container & WMS layer
│   │   └── MapControls.tsx      # UI control panel
│   ├── store/
│   │   └── mapStore.ts          # Zustand state management
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── App.tsx                  # Root component
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── tests/
│   └── map.spec.ts              # Playwright E2E tests
├── index.html                   # HTML entry point
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.js           # Tailwind configuration
├── playwright.config.ts         # Playwright configuration
├── package.json                 # Dependencies & scripts
├── README.md                    # Main documentation
├── API.md                       # API documentation
└── SETUP.md                     # This file
```

## 🐛 Troubleshooting

### Issue: "Port 5173 already in use"

**Solution**:
```bash
# Kill the process using port 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or use a different port:
npm run dev -- --port 3000
```

### Issue: "Module not found" errors

**Solution**:
```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install
```

### Issue: WMS tiles not loading

**Possible Causes**:
- Network connectivity issue
- WMS server temporarily down
- Browser CORS restrictions

**Solution**:
1. Check browser console for errors (F12)
2. Verify internet connection
3. Try accessing WMS URL directly in browser
4. Check NRW Geobasis website status

### Issue: Tests fail with "Timeout"

**Solution**:
```bash
# Increase timeout in playwright.config.ts
use: {
  timeout: 10000, // 10 seconds
}
```

### Issue: "Cannot find module 'maplibre-gl'"

**Solution**:
```bash
npm install maplibre-gl --save
npm install @types/maplibre-gl --save-dev
```

## 📊 Performance Tips

### Optimize Development Experience

1. **Use VS Code Extensions**:
   - Tailwind CSS IntelliSense
   - ES7+ React/Redux/React-Native snippets
   - TypeScript Vue Plugin

2. **Enable Fast Refresh**:
   - Already configured in Vite
   - Changes appear instantly without full reload

3. **Monitor Bundle Size**:
   ```bash
   npm run build
   # Check dist/ folder size
   ```

## 🔐 Security Considerations

### Current Implementation

- ✅ No sensitive data stored
- ✅ Client-side only (no backend exposure)
- ✅ HTTPS recommended for production
- ✅ No user authentication needed

### Production Recommendations

1. **Enable HTTPS**: Use SSL/TLS certificates
2. **Add CSP Headers**: Content Security Policy
3. **Sanitize User Input**: If adding user features
4. **Rate Limiting**: If adding backend API
5. **CORS Configuration**: Properly configure CORS

## 📚 Learning Resources

### Getting Started with Technologies

- **React**: https://react.dev/
- **TypeScript**: https://www.typescriptlang.org/docs/
- **Vite**: https://vitejs.dev/guide/
- **MapLibre GL JS**: https://maplibre.org/maplibre-gl-js/
- **Zustand**: https://github.com/pmndrs/zustand
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Playwright**: https://playwright.dev/docs/intro

## 🎯 Next Steps

After setup, you can:

1. **Explore the Code**: Read through components and store
2. **Modify Styling**: Edit Tailwind classes in components
3. **Add Features**: Implement actual drawing functionality
4. **Deploy**: Push to Netlify, Vercel, or your hosting
5. **Extend Tests**: Add more test cases

## 📞 Support

If you encounter issues:

1. Check the [README.md](./README.md) for architecture details
2. Review [API.md](./API.md) for API documentation
3. Check browser console (F12) for error messages
4. Verify all dependencies are installed: `npm list`
5. Try clearing cache: `npm cache clean --force`

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] `npm install` completes without errors
- [ ] `npm run dev` starts the server
- [ ] Browser opens to http://localhost:5173
- [ ] Map displays with satellite layer visible
- [ ] Satellite toggle button works
- [ ] Drawing tool buttons respond to clicks
- [ ] `npm test` runs all tests successfully
- [ ] `npm run build` creates dist folder
- [ ] No console errors in browser (F12)

## 🎉 You're All Set!

Your Satellite Imagery Viewer is ready to use. Start the dev server with:

```bash
npm run dev
```

Happy mapping! 🗺️
