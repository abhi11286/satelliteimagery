# Drawing Tools Guide

## How Drawing Works in This Application

### Overview
The application has two drawing modes: **Point Drawing** and **Polygon Drawing**. All drawn features are displayed on the map in real-time and automatically saved to browser localStorage.

---

## Point Drawing Mode

### How to Use:
1. **Click the "Point" button** in the bottom-left control panel
   - The button will turn **green** when active
   - Instructions will appear: "👆 Click to add points"

2. **Click anywhere on the map** to add a point
   - A **green dot** will appear at that location
   - Each click adds a new point

3. **Click the "Point" button again** to disable drawing mode
   - The button returns to gray
   - You can still see all your points on the map

### Visual Indicators:
- **Green dots** = Points you've drawn
- **Green button** = Point drawing mode is active
- **Feature counter** shows total number of points and polygons

---

## Polygon Drawing Mode

### How to Use:
1. **Click the "Polygon" button** in the bottom-left control panel
   - The button will turn **green** when active
   - Instructions will appear: "👆 Click to add points, double-click to finish"

2. **Click on the map multiple times** to create polygon vertices
   - Each click adds a corner point
   - A **blue filled area** will form as you click
   - The polygon updates in real-time as you add points

3. **Double-click to finish the polygon**
   - The polygon is now complete and saved
   - You can start drawing a new polygon by clicking again

4. **Click the "Polygon" button again** to disable drawing mode
   - The button returns to gray
   - All your polygons remain visible on the map

### Visual Indicators:
- **Blue filled areas** = Polygons you've drawn
- **Blue outline** = Polygon boundaries
- **Green button** = Polygon drawing mode is active
- **Feature counter** shows total number of points and polygons

---

## Feature Management

### View Feature Count:
- The control panel shows "**Features: X**" where X is the total number of drawn items

### Clear All Features:
1. Click the **"Clear All"** button (appears when you have features)
2. All points and polygons will be removed from the map
3. The feature counter resets to 0

### Data Persistence:
- All drawn features are automatically saved to **localStorage**
- Features persist even after closing and reopening the browser
- Clearing features removes them from both the map and storage

---

## Technical Details

### Architecture:
- **Point Layer**: GeoJSON FeatureCollection with Point geometries
- **Polygon Layer**: GeoJSON FeatureCollection with Polygon geometries
- **Storage**: Browser localStorage with key `satellite-viewer-state`

### Data Structure:
```json
{
  "features": [
    {
      "id": "point-1701345600000",
      "type": "point",
      "coordinates": [7.6, 51.96],
      "timestamp": 1701345600000
    },
    {
      "id": "polygon-1701345600001",
      "type": "polygon",
      "coordinates": [[7.5, 51.9], [7.7, 51.9], [7.7, 52.0], [7.5, 52.0]],
      "timestamp": 1701345600001
    }
  ]
}
```

### Styling:
- **Points**: Green circles (6px radius) with white stroke
- **Polygons**: Blue fill (30% opacity) with blue outline (2px)
- **Active Button**: Green background when drawing mode is active

---

## Tips & Tricks

### For Points:
- Click rapidly to add multiple points quickly
- Points are perfect for marking specific locations or landmarks
- Useful for creating Area of Interest (AOI) markers

### For Polygons:
- Click at least 3 points to create a valid polygon
- The polygon automatically closes by connecting the last point to the first
- Double-click to finish - don't need to click on the first point again
- You can draw multiple polygons one after another

### Best Practices:
1. Use the satellite layer toggle to see features more clearly
2. Zoom in for precise point placement
3. Use polygons to define regions or boundaries
4. Clear features when starting a new project
5. Features are saved automatically - no need to manually save

---

## Troubleshooting

### Points/Polygons not appearing?
- Make sure the drawing mode button is **green** (active)
- Check that you're clicking on the **map area**, not the sidebar
- Zoom in to see small features more clearly

### Can't finish polygon?
- You need at least **3 points** to create a valid polygon
- **Double-click** to finish (not single-click)
- Make sure you're in polygon drawing mode (green button)

### Features disappeared?
- Check if you accidentally clicked "Clear All"
- Try refreshing the page - features are saved in localStorage
- Check browser console for any error messages

### Drawing feels slow?
- This is normal for complex polygons with many points
- Try zooming in to the area you're drawing
- Clear old features if you have many on the map

---

## Integration with Other Features

### Search & Area Selection:
- Use the sidebar to search for locations
- The map will pan to the selected area
- You can then draw points/polygons in that area

### Satellite Layer Toggle:
- Toggle the satellite layer on/off to see features more clearly
- Features remain visible regardless of satellite layer state

### Map Controls:
- Use zoom controls to get a better view for precise drawing
- Use scale control to understand distances
- Navigation controls help you pan around the map

---

## Keyboard Shortcuts

Currently supported:
- **Enter** in search box = Search for location

Future enhancements could include:
- **Escape** to cancel drawing
- **Delete** to remove last point
- **Ctrl+Z** to undo
