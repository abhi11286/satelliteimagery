# API Documentation

## Overview

This document describes the APIs and data structures used in the Satellite Imagery Viewer application.

## Table of Contents

1. [State Management API](#state-management-api)
2. [WMS Layer API](#wms-layer-api)
3. [Component Props](#component-props)
4. [Data Types](#data-types)
5. [LocalStorage Schema](#localstorage-schema)

---

## State Management API

### Zustand Store: `useMapStore`

The application uses Zustand for client-side state management. The store is accessible from any component.

#### Store State

```typescript
interface MapStoreState {
  // State
  features: DrawingFeature[]
  drawingMode: 'none' | 'point' | 'polygon'
  isSatelliteVisible: boolean

  // Actions
  addFeature: (feature: DrawingFeature) => void
  removeFeature: (id: string) => void
  clearFeatures: () => void
  setDrawingMode: (mode: 'none' | 'point' | 'polygon') => void
  toggleSatelliteLayer: () => void
  loadFromStorage: () => void
  saveToStorage: () => void
}
```

#### Usage Examples

**Reading State**:
```typescript
import { useMapStore } from './store/mapStore'

function MyComponent() {
  const { features, isSatelliteVisible } = useMapStore()
  
  return (
    <div>
      <p>Features: {features.length}</p>
      <p>Satellite: {isSatelliteVisible ? 'Visible' : 'Hidden'}</p>
    </div>
  )
}
```

**Updating State**:
```typescript
const { toggleSatelliteLayer, addFeature } = useMapStore()

// Toggle satellite layer
toggleSatelliteLayer()

// Add a new feature
addFeature({
  id: 'feature-1',
  type: 'point',
  coordinates: [7.6, 51.96],
  timestamp: Date.now()
})
```

**Persisting to LocalStorage**:
```typescript
const { saveToStorage, loadFromStorage } = useMapStore()

// Save current state
saveToStorage()

// Load from storage (typically on app init)
loadFromStorage()
```

**Subscribing to Changes**:
```typescript
// Subscribe to all state changes
const unsubscribe = useMapStore.subscribe(
  (state) => state.features,
  (features) => console.log('Features updated:', features)
)

// Unsubscribe
unsubscribe()
```

---

## WMS Layer API

### Endpoint

**Base URL**: `https://www.wms.nrw.de/geobasis/wms_nw_dop`

### Request Parameters

| Parameter | Type | Required | Example | Description |
|-----------|------|----------|---------|-------------|
| service | string | ✅ | WMS | Web Map Service identifier |
| version | string | ✅ | 1.1.1 | WMS protocol version |
| request | string | ✅ | GetMap | Request type (GetMap, GetCapabilities) |
| layers | string | ✅ | 3 | Layer ID to retrieve |
| styles | string | ❌ | (empty) | Style identifier |
| format | string | ✅ | image/jpeg | Output image format |
| transparent | boolean | ❌ | false | Transparency support |
| width | number | ✅ | 256 | Tile width in pixels |
| height | number | ✅ | 256 | Tile height in pixels |
| srs | string | ✅ | EPSG:25832 | Spatial Reference System |
| bbox | string | ✅ | {bbox-epsg-3857} | Bounding box coordinates |

### Response

**Format**: JPEG Image (256x256 pixels)

**Headers**:
```
Content-Type: image/jpeg
Content-Length: ~15KB (typical)
Cache-Control: public, max-age=86400
```

### Example Request

```
https://www.wms.nrw.de/geobasis/wms_nw_dop?
  service=WMS&
  version=1.1.1&
  request=GetMap&
  layers=3&
  styles=&
  format=image/jpeg&
  transparent=false&
  height=256&
  width=256&
  srs=EPSG:25832&
  bbox={bbox-epsg-3857}
```

### Layer Information

| Layer ID | Name | Description | Type |
|----------|------|-------------|------|
| 3 | DOP (Digital Orthophoto) | Satellite/aerial imagery | Raster |

### Coordinate Systems

| EPSG Code | Name | Usage |
|-----------|------|-------|
| EPSG:25832 | UTM Zone 32N | WMS native |
| EPSG:3857 | Web Mercator | MapLibre GL default |

---

## Component Props

### MapView Component

```typescript
interface MapViewProps {
  // No props - uses Zustand store directly
}
```

**Features**:
- Initializes MapLibre GL map
- Loads WMS layer
- Handles layer visibility toggling
- Manages map lifecycle

**Data Attributes**:
- `data-testid="map-container"` - For testing

### MapControls Component

```typescript
interface MapControlsProps {
  // No props - uses Zustand store directly
}
```

**Features**:
- Satellite layer toggle button
- Drawing mode buttons (Point, Polygon)
- Feature counter
- Clear all button

---

## Data Types

### DrawingFeature

Represents a user-drawn feature on the map.

```typescript
interface DrawingFeature {
  id: string                          // Unique identifier (UUID)
  type: 'point' | 'polygon'           // Feature type
  coordinates: number[] | number[][]  // GeoJSON coordinates
  timestamp: number                   // Unix timestamp (ms)
}
```

**Examples**:

Point Feature:
```typescript
{
  id: 'feature-abc123',
  type: 'point',
  coordinates: [7.6, 51.96],
  timestamp: 1699000000000
}
```

Polygon Feature:
```typescript
{
  id: 'feature-def456',
  type: 'polygon',
  coordinates: [
    [7.5, 51.9],
    [7.7, 51.9],
    [7.7, 52.0],
    [7.5, 52.0],
    [7.5, 51.9]
  ],
  timestamp: 1699000000000
}
```

### MapState

Represents the complete application state.

```typescript
interface MapState {
  features: DrawingFeature[]
  drawingMode: 'none' | 'point' | 'polygon'
  isSatelliteVisible: boolean
}
```

### WMSLayer

Represents a WMS layer configuration.

```typescript
interface WMSLayer {
  name: string      // Display name
  url: string       // WMS endpoint URL
  visible: boolean  // Visibility toggle
}
```

---

## LocalStorage Schema

### Storage Key

```
satellite-viewer-state
```

### Stored Data Structure

```typescript
{
  "satellite-viewer-state": {
    "features": DrawingFeature[],
    "isSatelliteVisible": boolean
  }
}
```

### Example Storage Content

```json
{
  "satellite-viewer-state": {
    "features": [
      {
        "id": "feature-1",
        "type": "point",
        "coordinates": [7.6, 51.96],
        "timestamp": 1699000000000
      },
      {
        "id": "feature-2",
        "type": "polygon",
        "coordinates": [
          [7.5, 51.9],
          [7.7, 51.9],
          [7.7, 52.0],
          [7.5, 52.0],
          [7.5, 51.9]
        ],
        "timestamp": 1699000001000
      }
    ],
    "isSatelliteVisible": true
  }
}
```

### Storage Limits

- **Max Size**: ~5-10MB (browser dependent)
- **Current Usage**: ~1-5KB (typical)
- **Persistence**: Until manually cleared

### Clearing Storage

```typescript
// Clear all app data
localStorage.removeItem('satellite-viewer-state')

// Clear entire localStorage
localStorage.clear()
```

---

## Error Handling

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| WMS tiles not loading | Network issue or WMS server down | Check network tab, verify WMS URL |
| Map not rendering | Canvas not supported | Use modern browser (Chrome, Firefox, Safari) |
| State not persisting | LocalStorage disabled | Enable LocalStorage in browser settings |

### Error Logging

```typescript
try {
  useMapStore.getState().saveToStorage()
} catch (error) {
  console.error('Failed to save state:', error)
}
```

---

## Performance Considerations

### Tile Caching

- MapLibre GL caches tiles automatically
- WMS server respects Cache-Control headers
- Typical cache duration: 24 hours

### Bundle Size

- MapLibre GL JS: ~50KB (gzipped)
- Zustand: ~2KB (gzipped)
- Total app: ~150KB (gzipped)

### Network Requests

- Initial map load: 1 request (style.json)
- WMS tiles: ~20-50 tiles per viewport
- Typical bandwidth: 200-500KB per session

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-11-30 | Initial release |

---

## Support

For issues or questions, please refer to:
- [MapLibre GL JS Documentation](https://maplibre.org/maplibre-gl-js/)
- [Zustand GitHub](https://github.com/pmndrs/zustand)
- [NRW Geobasis WMS](https://www.wms.nrw.de/)
