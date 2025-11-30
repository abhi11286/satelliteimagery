# How Drawing Works - Technical Explanation

## Overview

The drawing system in this application allows users to create two types of features on an interactive map:
1. **Points** - Single location markers
2. **Polygons** - Multi-vertex areas

All features are rendered using MapLibre GL's GeoJSON layers and persisted to browser localStorage.

---

## Architecture

### Component Structure

```
App.tsx
├── MapView.tsx (Drawing Logic)
│   ├── Point Layer (GeoJSON)
│   ├── Polygon Layer (GeoJSON)
│   └── Event Handlers
├── MapControls.tsx (UI Controls)
│   ├── Point Button
│   ├── Polygon Button
│   └── Clear Button
└── useMapStore (Zustand)
    ├── State Management
    └── localStorage Persistence
```

### Data Flow

```
User Click
    ↓
Event Handler (MapView.tsx)
    ↓
Update State (Zustand Store)
    ↓
Update GeoJSON Data
    ↓
MapLibre Renders Layer
    ↓
Save to localStorage
```

---

## Point Drawing Implementation

### Step 1: Activate Point Mode

```typescript
// User clicks "Point" button
setDrawingMode('point')  // Zustand store updates
```

### Step 2: Map Click Handler

```typescript
const handleMapClick = (e: maplibregl.MapMouseEvent) => {
  if (drawingMode !== 'point') return
  
  const coords: [number, number] = [e.lngLat.lng, e.lngLat.lat]
  
  // Add to store
  addFeature({
    id: `point-${Date.now()}`,
    type: 'point',
    coordinates: coords,
    timestamp: Date.now()
  })
  
  // Add to GeoJSON layer
  pointsData.current.features.push({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: coords },
    properties: { id }
  })
  
  // Update map layer
  const source = map.current?.getSource('drawn-points')
  source?.setData(pointsData.current)
}
```

### Step 3: Rendering

```typescript
// MapLibre Layer Configuration
{
  id: 'drawn-points-layer',
  type: 'circle',
  source: 'drawn-points',
  paint: {
    'circle-radius': 6,
    'circle-color': '#22c55e',
    'circle-stroke-width': 2,
    'circle-stroke-color': '#fff'
  }
}
```

### Step 4: Data Structure

```javascript
// GeoJSON FeatureCollection
{
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [7.6, 51.96]
      },
      properties: {
        id: 'point-1701345600000'
      }
    }
  ]
}
```

---

## Polygon Drawing Implementation

### Step 1: Activate Polygon Mode

```typescript
setDrawingMode('polygon')  // Zustand store updates
polygonPoints.current = []  // Reset points array
```

### Step 2: First Click - Create Polygon

```typescript
const handleMapClick = (e: maplibregl.MapMouseEvent) => {
  if (drawingMode !== 'polygon') return
  
  const coords: [number, number] = [e.lngLat.lng, e.lngLat.lat]
  polygonPoints.current.push(coords)
  
  // First point - create new polygon
  if (polygonPoints.current.length === 1) {
    currentPolygonId.current = `polygon-${Date.now()}`
    
    polygonsData.current.features.push({
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [[...polygonPoints.current, polygonPoints.current[0]]]
      },
      properties: { id: currentPolygonId.current }
    })
  }
  
  // Update map
  const source = map.current?.getSource('drawn-polygons')
  source?.setData(polygonsData.current)
}
```

### Step 3: Subsequent Clicks - Update Polygon

```typescript
// On each new click, update the last polygon
const lastFeature = polygonsData.current.features[
  polygonsData.current.features.length - 1
]

if (lastFeature && lastFeature.geometry.type === 'Polygon') {
  const pts = polygonPoints.current
  // Close the polygon by adding first point at end
  lastFeature.geometry.coordinates = [[...pts, pts[0]]]
}

source?.setData(polygonsData.current)
```

### Step 4: Double-Click - Finish Polygon

```typescript
const handleDoubleClick = () => {
  if (drawingMode === 'polygon' && polygonPoints.current.length > 2) {
    // Save to store
    addFeature({
      id: currentPolygonId.current,
      type: 'polygon',
      coordinates: polygonPoints.current,
      timestamp: Date.now()
    })
    
    // Reset for next polygon
    polygonPoints.current = []
    currentPolygonId.current = null
  }
}
```

### Step 5: Rendering

```typescript
// Fill layer
{
  id: 'drawn-polygons-layer',
  type: 'fill',
  source: 'drawn-polygons',
  paint: {
    'fill-color': '#3b82f6',
    'fill-opacity': 0.3
  }
}

// Outline layer
{
  id: 'drawn-polygons-outline',
  type: 'line',
  source: 'drawn-polygons',
  paint: {
    'line-color': '#3b82f6',
    'line-width': 2
  }
}
```

### Step 6: Data Structure

```javascript
// GeoJSON FeatureCollection
{
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [7.5, 51.9],
          [7.7, 51.9],
          [7.7, 52.0],
          [7.5, 52.0],
          [7.5, 51.9]  // Closes the polygon
        ]]
      },
      properties: {
        id: 'polygon-1701345600001'
      }
    }
  ]
}
```

---

## State Management (Zustand)

### Store Structure

```typescript
interface MapStoreState {
  // Drawing state
  features: DrawingFeature[]
  drawingMode: 'none' | 'point' | 'polygon'
  
  // Area selection
  searchQuery: string
  selectedArea: { name: string; bounds?: [[number, number], [number, number]] } | null
  
  // Layer visibility
  isSatelliteVisible: boolean
  
  // Actions
  addFeature: (feature: DrawingFeature) => void
  removeFeature: (id: string) => void
  clearFeatures: () => void
  setDrawingMode: (mode: string) => void
  setSearchQuery: (query: string) => void
  setSelectedArea: (area: any) => void
  toggleSatelliteLayer: () => void
  loadFromStorage: () => void
  saveToStorage: () => void
}
```

### Feature Type

```typescript
interface DrawingFeature {
  id: string
  type: 'point' | 'polygon'
  coordinates: number[] | number[][]
  timestamp: number
}
```

---

## localStorage Persistence

### Storage Key
```javascript
const STORAGE_KEY = 'satellite-viewer-state'
```

### Saved Data
```javascript
{
  features: [
    {
      id: 'point-1701345600000',
      type: 'point',
      coordinates: [7.6, 51.96],
      timestamp: 1701345600000
    },
    {
      id: 'polygon-1701345600001',
      type: 'polygon',
      coordinates: [[7.5, 51.9], [7.7, 51.9], [7.7, 52.0]],
      timestamp: 1701345600001
    }
  ],
  isSatelliteVisible: true,
  selectedArea: {
    name: 'Cologne, Germany',
    bounds: [[6.8, 50.8], [7.2, 51.2]]
  }
}
```

### Save Trigger
```typescript
// Called after:
// 1. Drawing a point
// 2. Finishing a polygon
// 3. Toggling satellite layer
// 4. Confirming area selection
// 5. Clearing features
saveToStorage()
```

### Load Trigger
```typescript
// Called on app initialization
useEffect(() => {
  loadFromStorage()
}, [])
```

---

## Event Handling

### Map Click Events

```typescript
map.current.on('click', handleMapClick)
```

**Triggered when:**
- User clicks on map
- Drawing mode is active ('point' or 'polygon')

**Actions:**
- Point mode: Add point to layer
- Polygon mode: Add vertex to polygon

### Map Double-Click Events

```typescript
map.current.on('dblclick', handleDoubleClick)
```

**Triggered when:**
- User double-clicks on map
- Drawing mode is 'polygon'
- Polygon has 3+ vertices

**Actions:**
- Finalize polygon
- Reset polygon points array
- Save to store

### Cleanup

```typescript
return () => {
  map.current?.off('click', handleMapClick)
  map.current?.off('dblclick', handleDoubleClick)
}
```

---

## Performance Considerations

### Current Implementation
- ✅ Real-time rendering
- ✅ Efficient GeoJSON updates
- ✅ Minimal re-renders
- ✅ localStorage caching

### Scalability (1000s of features)

**Current Limits:**
- ~1000 points: Good performance
- ~100 polygons: Good performance
- ~10,000 points: Noticeable slowdown

**Optimization Strategies:**

1. **Virtual Scrolling**
   - Only render visible features
   - Implement viewport-based filtering

2. **Feature Clustering**
   - Group nearby points
   - Show cluster count

3. **Lazy Loading**
   - Load features on demand
   - Pagination for large datasets

4. **Web Workers**
   - Process features in background
   - Offload heavy computations

5. **Indexed Storage**
   - Use IndexedDB instead of localStorage
   - Faster access for large datasets

### Current Code Example

```typescript
// Efficient GeoJSON update
const source = map.current?.getSource('drawn-points')
source?.setData(pointsData.current)  // Single update call
```

---

## Error Handling

### Validation

```typescript
// Point validation
if (!coords || coords.length !== 2) {
  console.error('Invalid coordinates')
  return
}

// Polygon validation
if (polygonPoints.current.length < 3) {
  console.error('Polygon requires 3+ points')
  return
}
```

### Storage Error Handling

```typescript
try {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    const state = JSON.parse(stored)
    set(state)
  }
} catch (error) {
  console.error('Failed to load state from storage:', error)
}
```

---

## Browser Compatibility

### Supported Browsers
- ✅ Chrome/Chromium 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### API Requirements
- ✅ localStorage API
- ✅ Fetch API
- ✅ ES6+ JavaScript
- ✅ WebGL (for MapLibre)

---

## Testing

### Unit Tests
```typescript
// Test point addition
test('should add point to store', () => {
  const feature = { id: 'test', type: 'point', coordinates: [0, 0] }
  addFeature(feature)
  expect(store.features).toContain(feature)
})

// Test polygon completion
test('should finish polygon with 3+ points', () => {
  // Add 3 points
  // Double-click
  // Verify polygon in store
})
```

### E2E Tests (Playwright)
```typescript
// Test drawing workflow
test('should draw point on map', async ({ page }) => {
  await page.click('[data-testid="point-button"]')
  await page.click('.maplibregl-canvas')
  // Verify green dot appears
})
```

---

## Debugging Tips

### Check localStorage
```javascript
// In browser console
JSON.parse(localStorage.getItem('satellite-viewer-state'))
```

### Check GeoJSON Data
```javascript
// In MapView component
console.log('Points:', pointsData.current)
console.log('Polygons:', polygonsData.current)
```

### Check Drawing Mode
```javascript
// In browser console
// Use Zustand devtools or:
console.log(useMapStore.getState().drawingMode)
```

### Check Map Layers
```javascript
// In browser console
map.getStyle().layers.forEach(layer => console.log(layer.id))
```

---

## Future Enhancements

1. **Undo/Redo**
   - Track action history
   - Implement undo stack

2. **Feature Editing**
   - Move points
   - Edit polygon vertices
   - Delete individual features

3. **Advanced Shapes**
   - Lines/polylines
   - Circles
   - Rectangles

4. **Import/Export**
   - GeoJSON export
   - KML export
   - CSV export

5. **Styling**
   - Custom colors
   - Custom sizes
   - Custom icons

6. **Collaboration**
   - Share drawings
   - Real-time sync
   - Comments/annotations

---

## Summary

The drawing system is built on:
1. **MapLibre GL** for map rendering
2. **GeoJSON** for feature representation
3. **Zustand** for state management
4. **localStorage** for persistence
5. **React Refs** for efficient data management

This architecture provides:
- ✅ Real-time visual feedback
- ✅ Persistent storage
- ✅ Scalable design
- ✅ Clean separation of concerns
- ✅ Easy to extend and maintain
