# Features Explained - Complete Walkthrough

## 🗺️ The Application Layout

```
┌─────────────────────────────────────────────────────────┐
│                    SATELLITE IMAGERY VIEWER              │
└─────────────────────────────────────────────────────────┘
│                                                           │
│  ┌──────────────┐  ┌──────────────────────────────────┐  │
│  │   SIDEBAR    │  │                                  │  │
│  │              │  │                                  │  │
│  │ Define Area  │  │         INTERACTIVE MAP          │  │
│  │ of Interest  │  │                                  │  │
│  │              │  │  🟢 Green dots = Points          │  │
│  │ [Search Box] │  │  🔵 Blue areas = Polygons        │  │
│  │              │  │                                  │  │
│  │ [Apply Btn]  │  │  ┌─────────────────────────────┐ │  │
│  │              │  │  │ Map Controls (Bottom-Left):  │ │  │
│  │ [Confirm Btn]│  │  │ • Satellite Toggle (Blue)    │ │  │
│  │              │  │  │ • Point Drawing (Green)      │ │  │
│  │              │  │  │ • Polygon Drawing (Green)    │ │  │
│  │              │  │  │ • Clear All (Red)            │ │  │
│  │              │  │  └─────────────────────────────┘ │  │
│  │              │  │                                  │  │
│  └──────────────┘  └──────────────────────────────────┘  │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

---

## 📍 Feature 1: Search & Area Selection

### What It Does:
Allows you to search for locations by name and define an Area of Interest (AOI).

### How to Use:

**Step 1: Search**
```
1. Type a location name in the search box
   Examples: "Cologne", "Düsseldorf", "Berlin", "New York"
2. Press Enter or click "Apply outline as base image"
3. The app searches using OpenStreetMap Nominatim API
```

**Step 2: Confirm**
```
1. After search, you'll see "✓ Selected: [location name]"
2. Click "Confirm Area of Interest" to save
3. A confirmation message appears
```

### Visual Feedback:
- 🟡 **Search Box**: Yellow background for input
- 🟠 **Apply Button**: Orange button (clickable when text entered)
- ⚫ **Confirm Button**: Gray button (enabled after selection)
- ✅ **Success Message**: Green checkmark with location name

### Data Saved:
```javascript
{
  selectedArea: {
    name: "Cologne, Germany",
    bounds: [[6.8, 50.8], [7.2, 51.2]]
  }
}
```

---

## 🛰️ Feature 2: Satellite Layer Toggle

### What It Does:
Shows/hides the WMS satellite imagery layer from NRW Geobasis.

### How to Use:

**Toggle On:**
```
1. Click the blue "Show Satellite" button
2. Satellite imagery appears on the map
3. Button changes to "Hide Satellite"
```

**Toggle Off:**
```
1. Click the blue "Hide Satellite" button
2. Satellite imagery disappears
3. Base map remains visible
4. Button changes to "Show Satellite"
```

### Visual Indicators:
- 🔵 **Blue Button**: Satellite layer is visible
- ⚫ **Gray Button**: Satellite layer is hidden

### Technical Details:
- **Source**: WMS layer from `https://www.wms.nrw.de/geobasis/wms_nw_dop`
- **Coverage**: North Rhine-Westphalia (NRW), Germany
- **Type**: Raster tiles (256x256px)
- **Attribution**: NRW Geobasis

---

## 📍 Feature 3: Point Drawing

### What It Does:
Allows you to mark specific locations on the map with green dots.

### How to Use:

**Activate:**
```
1. Click the "Point" button in the control panel
2. Button turns green
3. Instructions appear: "👆 Click to add points"
```

**Draw Points:**
```
1. Click anywhere on the map
2. A green dot appears at that location
3. Click again to add another point
4. Repeat as many times as needed
```

**Deactivate:**
```
1. Click the "Point" button again
2. Button returns to gray
3. Points remain on the map
4. No more points can be added
```

### Visual Indicators:
- 🟢 **Green Dots**: Points you've drawn
- 🟢 **Green Button**: Point drawing mode is active
- 📊 **Feature Counter**: Shows total points + polygons

### Data Structure:
```javascript
{
  id: "point-1701345600000",
  type: "point",
  coordinates: [7.6, 51.96],
  timestamp: 1701345600000
}
```

### Use Cases:
- Mark landmarks or points of interest
- Define specific locations for analysis
- Create waypoints for routes
- Mark areas for inspection

---

## 🔷 Feature 4: Polygon Drawing

### What It Does:
Allows you to draw filled areas (polygons) on the map for defining regions.

### How to Use:

**Activate:**
```
1. Click the "Polygon" button in the control panel
2. Button turns green
3. Instructions appear: "👆 Click to add points, double-click to finish"
```

**Draw Polygon:**
```
1. Click on the map to add the first vertex (corner)
2. A blue outline appears
3. Click again to add more vertices
4. The polygon updates in real-time
5. Minimum 3 points required
```

**Finish Polygon:**
```
1. Double-click to complete the polygon
2. The polygon is finalized and saved
3. You can immediately start drawing another polygon
```

**Deactivate:**
```
1. Click the "Polygon" button again
2. Button returns to gray
3. All polygons remain on the map
```

### Visual Indicators:
- 🔵 **Blue Filled Area**: Polygon interior (30% opacity)
- 🔵 **Blue Outline**: Polygon boundary (2px line)
- 🟢 **Green Button**: Polygon drawing mode is active
- 📊 **Feature Counter**: Shows total points + polygons

### Data Structure:
```javascript
{
  id: "polygon-1701345600001",
  type: "polygon",
  coordinates: [
    [7.5, 51.9],
    [7.7, 51.9],
    [7.7, 52.0],
    [7.5, 52.0]
  ],
  timestamp: 1701345600001
}
```

### Use Cases:
- Define Area of Interest (AOI)
- Mark regions for analysis
- Create boundaries for projects
- Outline survey areas
- Define zones or districts

---

## 🗑️ Feature 5: Clear All Features

### What It Does:
Removes all drawn points and polygons from the map and storage.

### How to Use:

**When It Appears:**
```
1. Only visible when you have drawn features
2. Shows "Features: X" where X is the count
3. Red "Clear All" button appears below
```

**Clear:**
```
1. Click the red "Clear All" button
2. All points and polygons disappear
3. Feature counter resets to 0
4. Data is removed from localStorage
```

**Confirmation:**
- No confirmation dialog (immediate action)
- Features are permanently deleted
- Can be undone by redrawing

### Visual Indicators:
- 🔴 **Red Button**: Clear all features
- 📊 **Feature Counter**: Shows current count

---

## 💾 Feature 6: Data Persistence

### What It Does:
Automatically saves all your work to browser storage so it persists between sessions.

### How It Works:

**Automatic Saving:**
```
1. Every time you draw a point or polygon
2. Every time you toggle the satellite layer
3. Every time you confirm an area selection
4. Data is saved to localStorage
```

**Automatic Loading:**
```
1. When you refresh the page
2. When you reopen the browser
3. All previous features are restored
4. All settings are restored
```

### Storage Details:
- **Storage Type**: Browser localStorage
- **Storage Key**: `satellite-viewer-state`
- **Max Size**: ~5-10MB (browser dependent)
- **Persistence**: Until manually cleared or browser cache cleared

### Data Saved:
```javascript
{
  features: [
    { id, type, coordinates, timestamp },
    // ... more features
  ],
  isSatelliteVisible: true,
  selectedArea: { name, bounds }
}
```

### Clearing Data:
```javascript
// Manual clear via app: Click "Clear All" button
// Manual clear via browser: 
// - Settings → Clear browsing data → Cookies and cached files
// - Or: localStorage.clear() in browser console
```

---

## 🎮 Feature 7: Map Interactions

### Zoom:
```
- Scroll wheel: Zoom in/out
- +/- buttons: Manual zoom control
- Double-click: Zoom to location
- Pinch (mobile): Zoom in/out
```

### Pan:
```
- Click and drag: Move around map
- Arrow keys: Pan in directions
- Touch and drag (mobile): Pan
```

### Layer Control:
```
- Satellite toggle: Show/hide imagery
- Drawing layers: Always visible when active
```

---

## 📊 Feature 8: Feature Counter

### What It Shows:
```
"Features: 5"
- 5 total items (points + polygons combined)
- Updates in real-time
- Only visible when count > 0
```

### Updates When:
```
1. You draw a new point
2. You finish drawing a polygon
3. You clear all features
4. Page loads with saved features
```

---

## 🔄 Complete User Flow

### Scenario: Define a Survey Area

```
1. START
   └─ App loads with map

2. SEARCH FOR LOCATION
   └─ Type "Cologne" in search box
   └─ Click "Apply outline as base image"
   └─ See "✓ Selected: Cologne, Germany"
   └─ Click "Confirm Area of Interest"

3. TOGGLE SATELLITE
   └─ Click "Show Satellite" button
   └─ Satellite imagery appears

4. DRAW SURVEY BOUNDARY
   └─ Click "Polygon" button (turns green)
   └─ Click on map 4+ times to create polygon
   └─ Double-click to finish
   └─ Blue polygon appears

5. MARK SURVEY POINTS
   └─ Click "Point" button (turns green)
   └─ Click on map 5+ times to add points
   └─ Green dots appear
   └─ Click "Point" button to deactivate

6. REVIEW
   └─ See "Features: 6" (1 polygon + 5 points)
   └─ All features visible on map
   └─ Data automatically saved

7. CLOSE & REOPEN
   └─ Close browser
   └─ Reopen application
   └─ All features are restored!

8. CLEAR (OPTIONAL)
   └─ Click "Clear All" to start fresh
   └─ All features removed
   └─ Ready for new project
```

---

## 🎯 Quick Reference

| Feature | Button Color | Action | Result |
|---------|--------------|--------|--------|
| Satellite | 🔵 Blue | Click | Toggle imagery |
| Point | 🟢 Green | Click map | Add green dot |
| Polygon | 🟢 Green | Click + Double-click | Add blue area |
| Clear | 🔴 Red | Click | Remove all |
| Search | 🟡 Yellow | Type + Enter | Find location |
| Confirm | ⚫ Gray | Click | Save selection |

---

## 💡 Pro Tips

1. **Zoom in** before drawing for precise placement
2. **Use satellite layer** to see terrain features
3. **Draw multiple polygons** one after another
4. **Double-click carefully** to finish polygons
5. **Features auto-save** - no need to manually save
6. **Refresh page** to test persistence
7. **Clear old features** before starting new projects
8. **Use search** to quickly navigate to areas

---

## 🚀 Next Steps

1. ✅ Explore all features
2. ✅ Draw some points and polygons
3. ✅ Close and reopen browser
4. ✅ Run tests: `npm test`
5. ✅ Read full documentation: `README.md`
