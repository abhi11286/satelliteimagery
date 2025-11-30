# Demo Instructions

Complete step-by-step guide to demonstrate the Satellite Imagery Viewer application.

---

## 🎯 Demo Overview

This demo showcases:
1. Application startup and map loading
2. WMS satellite layer functionality
3. Layer toggle controls
4. Drawing tools UI
5. LocalStorage persistence
6. Responsive design
7. Test suite execution

**Estimated Duration**: 10-15 minutes

---

## 📋 Pre-Demo Checklist

Before starting the demo:

- [ ] Node.js and npm installed
- [ ] Project cloned/downloaded
- [ ] Terminal/PowerShell open
- [ ] Modern browser available (Chrome, Firefox, Safari, Edge)
- [ ] Internet connection active
- [ ] No other app using port 5173

---

## 🚀 Demo Part 1: Application Startup

### Step 1.1: Install Dependencies

```bash
cd C:/Users/Abhisheak/Desktop/assignment
npm install
```

**Expected Output**:
```
added 150 packages in 2m 30s
```

**What's Happening**:
- Downloading React, TypeScript, Vite, MapLibre GL, and other dependencies
- Creating node_modules folder
- Installing dev tools for testing and building

### Step 1.2: Start Development Server

```bash
npm run dev
```

**Expected Output**:
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

**What's Happening**:
- Vite starts the development server
- Hot Module Replacement (HMR) enabled for instant updates
- Browser should automatically open to http://localhost:5173

### Step 1.3: Verify Application Loaded

**Visual Checks**:
- [ ] Browser opens to http://localhost:5173
- [ ] Blue gradient header visible with "Satellite Imagery Viewer" title
- [ ] Map container displays
- [ ] Control panel visible in bottom-left corner
- [ ] No red error messages in console (F12)

**Console Check** (Press F12):
- [ ] No errors in Console tab
- [ ] Network tab shows successful requests
- [ ] MapLibre GL canvas element present

---

## 🗺️ Demo Part 2: Map and WMS Layer

### Step 2.1: Explore the Map

**Actions**:
1. **Zoom In**: Scroll up on the map
   - Map should zoom in smoothly
   - Satellite imagery becomes more detailed
   
2. **Zoom Out**: Scroll down on the map
   - Map zooms out
   - Larger area visible
   
3. **Pan**: Click and drag the map
   - Map moves in the direction you drag
   - Smooth panning animation

4. **Use Zoom Controls**: Click +/- buttons (top-right)
   - Map zooms in/out with each click
   - Smooth animation

### Step 2.2: Verify WMS Layer

**Visual Verification**:
- Satellite imagery visible on map
- Imagery shows NRW region (Düsseldorf area)
- Tiles load as you pan/zoom
- No white/blank tiles (indicates successful loading)

**Network Verification** (F12 → Network):
1. Open Network tab
2. Zoom or pan the map
3. Look for requests to `wms.nrw.de`
4. Each request should return JPEG image (200 status)
5. Typical response size: 15-20 KB per tile

**Console Check**:
- No errors related to WMS
- No CORS errors
- Map initialization messages (if logging enabled)

---

## 🎛️ Demo Part 3: Layer Toggle Control

### Step 3.1: Initial State

**Observe**:
- Control panel in bottom-left corner
- Blue button labeled "Hide Satellite"
- Button has satellite icon
- Satellite layer visible on map

### Step 3.2: Hide Satellite Layer

**Action**:
1. Click the "Hide Satellite" button
2. Observe the button text changes to "Show Satellite"
3. Button background changes to gray
4. Map satellite layer disappears
5. Base map (street/terrain) becomes visible

**Expected Result**:
- Instant layer toggle (< 100ms)
- Button state updates immediately
- Map updates smoothly

### Step 3.3: Show Satellite Layer Again

**Action**:
1. Click the "Show Satellite" button
2. Observe the button text changes back to "Hide Satellite"
3. Button background returns to blue
4. Satellite layer reappears on map

**Expected Result**:
- Layer toggle works both directions
- Consistent button behavior
- Smooth layer transition

### Step 3.4: Toggle Multiple Times

**Action**:
1. Click the button 5-10 times rapidly
2. Observe smooth transitions
3. No errors in console

**Expected Result**:
- No lag or stuttering
- Responsive UI
- No console errors

---

## 🎨 Demo Part 4: Drawing Tools

### Step 4.1: Point Drawing Tool

**Action**:
1. Locate the "Point" button in the control panel
2. Click the "Point" button
3. Observe button changes to green background
4. Button text remains "Point"

**Expected Result**:
- Button highlights in green
- Drawing mode activated (UI only)
- No errors in console

### Step 4.2: Deactivate Point Tool

**Action**:
1. Click the "Point" button again
2. Observe button returns to gray background

**Expected Result**:
- Button deactivates
- Drawing mode returns to "none"
- Consistent toggle behavior

### Step 4.3: Polygon Drawing Tool

**Action**:
1. Click the "Polygon" button
2. Observe button changes to green background

**Expected Result**:
- Button highlights in green
- Drawing mode set to polygon
- Point button remains gray

### Step 4.4: Switch Between Tools

**Action**:
1. Click "Point" button - should turn green
2. Click "Polygon" button - Point turns gray, Polygon turns green
3. Click "Point" button again - Polygon turns gray, Point turns green

**Expected Result**:
- Only one tool can be active at a time
- Smooth transitions
- Consistent visual feedback

---

## 💾 Demo Part 5: LocalStorage Persistence

### Step 5.1: Add Features (Simulated)

**Note**: Drawing tools are UI-only in this version. To test persistence:

**Action**:
1. Open browser DevTools (F12)
2. Go to Application tab
3. Click "Local Storage"
4. Find "satellite-viewer-state" entry
5. Observe empty or existing data

### Step 5.2: Toggle Satellite and Verify Storage

**Action**:
1. Click "Hide Satellite" button
2. Open DevTools → Application → Local Storage
3. Click "satellite-viewer-state"
4. Observe the stored data includes `"isSatelliteVisible": false`

**Expected Result**:
```json
{
  "features": [],
  "isSatelliteVisible": false
}
```

### Step 5.3: Refresh Page and Verify Persistence

**Action**:
1. Press F5 to refresh the page
2. Wait for map to load
3. Observe satellite layer is still hidden
4. Button shows "Show Satellite"

**Expected Result**:
- State persists across page refresh
- Satellite remains hidden
- No data loss

### Step 5.4: Toggle Back and Verify

**Action**:
1. Click "Show Satellite" button
2. Refresh page (F5)
3. Observe satellite layer is visible again

**Expected Result**:
- State persists in both directions
- LocalStorage working correctly

---

## 📱 Demo Part 6: Responsive Design

### Step 6.1: Desktop View

**Current State**:
- Full-screen map
- Control panel positioned bottom-left
- Header spans full width
- All controls visible and accessible

### Step 6.2: Tablet View

**Action**:
1. Press F12 to open DevTools
2. Click device toggle (top-left of DevTools)
3. Select "iPad" or similar tablet
4. Observe layout changes

**Expected Result**:
- Map still fills screen
- Controls remain accessible
- No overlapping elements
- Touch-friendly button sizes

### Step 6.3: Mobile View

**Action**:
1. Select "iPhone 12" or similar mobile device
2. Observe layout on small screen

**Expected Result**:
- Map responsive
- Controls visible
- No horizontal scrolling
- Buttons remain clickable

### Step 6.4: Resize Window

**Action**:
1. Close DevTools (F12)
2. Resize browser window to various sizes
3. Observe responsive behavior

**Expected Result**:
- Layout adapts smoothly
- No broken elements
- Controls always accessible

---

## 🧪 Demo Part 7: Running Tests

### Step 7.1: Run All Tests

**Action**:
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

7 passed (2.5s)
```

**What's Happening**:
- Playwright launches browsers
- Runs each test in Chromium and Firefox
- Tests verify all functionality
- Generates HTML report

### Step 7.2: View Test Report

**Action**:
1. After tests complete, look for:
   ```
   To open last HTML report run:
   npx playwright show-report
   ```
2. Run that command:
   ```bash
   npx playwright show-report
   ```

**Expected Result**:
- Browser opens with detailed test report
- Shows all 7 tests passed
- Can click on individual tests to see details
- Screenshots and traces available

### Step 7.3: Interactive Test UI

**Action**:
```bash
npm run test:ui
```

**Expected Result**:
- Playwright Inspector opens
- Shows all tests in left panel
- Can click to run individual tests
- Watch test execution in real-time
- Inspect DOM and network requests

---

## 🏗️ Demo Part 8: Build for Production

### Step 8.1: Create Production Build

**Action**:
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

**What's Happening**:
- TypeScript compiled to JavaScript
- Code minified and optimized
- CSS bundled and purged
- Source maps generated
- Output in `dist/` folder

### Step 8.2: Verify Build Output

**Action**:
1. Open file explorer
2. Navigate to `dist/` folder
3. Observe files:
   - `index.html` (~0.5 KB)
   - `assets/index-[hash].js` (~145 KB)
   - `assets/index-[hash].css` (~5 KB)

**Expected Result**:
- All files present
- Reasonable file sizes
- No errors during build

### Step 8.3: Preview Production Build

**Action**:
```bash
npm run preview
```

**Expected Output**:
```
  ➜  Local:   http://localhost:4173/
```

**Action**:
1. Open browser to http://localhost:4173
2. Verify application works identically
3. Test all features (toggle, zoom, etc.)

**Expected Result**:
- Production build works perfectly
- Same functionality as dev build
- Faster load times (minified code)

---

## 📊 Demo Part 9: Performance Demonstration

### Step 9.1: Check Bundle Size

**Action**:
1. Open DevTools (F12)
2. Go to Network tab
3. Reload page (F5)
4. Observe network requests:

**Expected**:
- Initial HTML: ~0.5 KB
- JavaScript bundle: ~48 KB (gzipped)
- CSS bundle: ~1.5 KB (gzipped)
- WMS tiles: ~15-20 KB each
- Total initial load: ~70 KB

### Step 9.2: Monitor Performance

**Action**:
1. Go to Performance tab
2. Click record (red circle)
3. Zoom and pan map
4. Click stop
5. Analyze results

**Expected**:
- Smooth 60 FPS animations
- No jank or stuttering
- Quick layer toggle (<100ms)

### Step 9.3: Check Memory Usage

**Action**:
1. Go to Memory tab
2. Take heap snapshot
3. Observe memory usage

**Expected**:
- Application memory: 20-30 MB
- Total with map: 70-130 MB
- No memory leaks

---

## 🎬 Demo Script Summary

### Quick Demo (5 minutes)

1. **Startup** (1 min)
   - Run `npm install && npm run dev`
   - Show app loading

2. **Map Features** (2 min)
   - Zoom and pan
   - Show WMS tiles loading
   - Toggle satellite layer

3. **Drawing Tools** (1 min)
   - Click Point button
   - Click Polygon button
   - Show UI responsiveness

4. **Tests** (1 min)
   - Run `npm test`
   - Show all tests passing

### Full Demo (15 minutes)

1. **Setup** (2 min)
   - Install dependencies
   - Start dev server

2. **Map Exploration** (3 min)
   - Zoom, pan, rotate
   - Verify WMS tiles
   - Check network requests

3. **Controls** (3 min)
   - Toggle satellite layer
   - Test drawing tools
   - Verify button states

4. **Persistence** (2 min)
   - Toggle and refresh
   - Show LocalStorage
   - Verify state persists

5. **Testing** (3 min)
   - Run test suite
   - Show test report
   - Open interactive UI

6. **Production** (2 min)
   - Build for production
   - Preview production build
   - Show bundle sizes

---

## 🎯 Key Points to Highlight

### Architecture
- ✅ React + TypeScript for type safety
- ✅ Vite for fast development
- ✅ MapLibre GL JS for performance
- ✅ Zustand for simple state management

### Features
- ✅ WMS satellite layer integration
- ✅ Interactive map controls
- ✅ Responsive design
- ✅ LocalStorage persistence
- ✅ Drawing tools UI

### Quality
- ✅ 7 comprehensive tests
- ✅ Cross-browser testing
- ✅ TypeScript strict mode
- ✅ Production-ready build
- ✅ Complete documentation

---

## 📝 Demo Notes

### Common Questions

**Q: Why MapLibre GL JS?**
A: WebGL-based, open-source, excellent performance for satellite imagery

**Q: Why Zustand?**
A: Lightweight, minimal boilerplate, perfect for client-side state

**Q: Can I add real drawing?**
A: Yes! MapLibre GL Draw library is already in dependencies

**Q: How do I deploy?**
A: Run `npm run build` and deploy `dist/` folder to any static host

### Troubleshooting During Demo

| Issue | Solution |
|-------|----------|
| Port 5173 in use | Use `npm run dev -- --port 3000` |
| WMS tiles not loading | Check internet, verify NRW server status |
| Tests timeout | Increase timeout in playwright.config.ts |
| Build fails | Run `npm install` and try again |

---

## ✅ Demo Completion Checklist

- [ ] Application started successfully
- [ ] Map loaded with satellite imagery
- [ ] WMS tiles visible
- [ ] Layer toggle works
- [ ] Drawing tools respond to clicks
- [ ] LocalStorage persists state
- [ ] Tests all pass
- [ ] Production build created
- [ ] No console errors
- [ ] Responsive design verified

---

## 🎉 Demo Complete!

You've successfully demonstrated:
- ✅ Full-stack React application
- ✅ MapLibre GL JS integration
- ✅ WMS satellite layer
- ✅ Interactive controls
- ✅ State management
- ✅ Testing suite
- ✅ Production readiness

**Next Steps**:
1. Explore the code
2. Customize for your needs
3. Deploy to production
4. Add additional features

---

**Demo Created**: November 30, 2024
**Estimated Duration**: 10-15 minutes
**Difficulty**: Beginner-friendly
