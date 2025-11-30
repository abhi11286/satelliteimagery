# Step-by-Step Drawing Tutorial

## Tutorial 1: Drawing Your First Point

### What You'll Learn:
How to add a single point to the map

### Time Required: 2 minutes

### Steps:

**Step 1: Open the App**
```
1. Make sure the dev server is running
2. Open http://localhost:5173 in your browser
3. You should see the map with a control panel on the bottom-left
```

**Step 2: Locate the Point Button**
```
1. Look at the bottom-left control panel
2. Find the button labeled "Point"
3. It should be gray (inactive)
```

**Step 3: Activate Point Mode**
```
1. Click the "Point" button
2. The button turns GREEN
3. You'll see text: "👆 Click to add points"
```

**Step 4: Add a Point**
```
1. Move your mouse to the map area
2. Click anywhere on the map
3. A GREEN DOT appears where you clicked
4. Success! You've drawn a point!
```

**Step 5: Add More Points (Optional)**
```
1. Click the map again at a different location
2. Another green dot appears
3. Repeat as many times as you want
```

**Step 6: Stop Drawing**
```
1. Click the "Point" button again
2. The button turns GRAY
3. No more points can be added
4. Your points remain on the map
```

**Step 7: Verify Your Work**
```
1. Look at the bottom-left panel
2. You should see "Features: X" where X is your point count
3. All your green dots are visible on the map
```

---

## Tutorial 2: Drawing Your First Polygon

### What You'll Learn:
How to create a filled area on the map

### Time Required: 5 minutes

### Steps:

**Step 1: Activate Polygon Mode**
```
1. Look at the bottom-left control panel
2. Find the button labeled "Polygon"
3. Click it
4. The button turns GREEN
5. You'll see: "👆 Click to add points, double-click to finish"
```

**Step 2: Add First Vertex**
```
1. Click on the map at your first location
2. A BLUE OUTLINE appears (very small)
3. This is the start of your polygon
```

**Step 3: Add Second Vertex**
```
1. Click on the map at a different location
2. The blue outline expands
3. You now have a line between two points
```

**Step 4: Add Third Vertex**
```
1. Click on the map at a third location
2. The blue area now fills in
3. You have a triangle!
4. This is your first valid polygon
```

**Step 5: Add More Vertices (Optional)**
```
1. Keep clicking to add more corners
2. The polygon updates in real-time
3. You can add as many points as you want
```

**Step 6: Finish the Polygon**
```
1. When you're happy with the shape
2. DOUBLE-CLICK on the map
3. The polygon is now complete and saved
4. The blue area remains on the map
```

**Step 7: Verify Your Work**
```
1. Look at the bottom-left panel
2. You should see "Features: X" (includes your polygon)
3. The blue polygon is visible on the map
```

**Step 8: Draw Another Polygon (Optional)**
```
1. Click the "Polygon" button again (it's still green)
2. Start clicking to create a new polygon
3. You can draw multiple polygons!
```

**Step 9: Stop Drawing**
```
1. Click the "Polygon" button
2. The button turns GRAY
3. All your polygons remain on the map
```

---

## Tutorial 3: Combining Points and Polygons

### What You'll Learn:
How to use both drawing tools together

### Time Required: 10 minutes

### Steps:

**Step 1: Draw a Polygon**
```
1. Click "Polygon" button (turns green)
2. Click on map 4+ times to create a polygon
3. Double-click to finish
4. You now have 1 feature
```

**Step 2: Switch to Points**
```
1. Click "Polygon" button (turns gray)
2. Click "Point" button (turns green)
3. You're now in point drawing mode
```

**Step 3: Add Points Inside Polygon**
```
1. Click inside your polygon 3-5 times
2. Green dots appear inside the blue area
3. These represent specific locations within the region
```

**Step 4: Add Points Outside Polygon**
```
1. Click outside your polygon 2-3 times
2. Green dots appear outside the blue area
3. These represent other locations
```

**Step 5: Check Feature Count**
```
1. Look at the bottom-left panel
2. You should see "Features: X"
3. X = 1 polygon + number of points
4. Example: "Features: 9" (1 polygon + 8 points)
```

**Step 6: Draw Another Polygon**
```
1. Click "Point" button (turns gray)
2. Click "Polygon" button (turns green)
3. Create a new polygon in a different area
4. Double-click to finish
```

**Step 7: Review Your Work**
```
1. You now have multiple features
2. Blue polygons show regions
3. Green dots show specific points
4. Feature counter shows total count
```

---

## Tutorial 4: Testing Data Persistence

### What You'll Learn:
How features are automatically saved

### Time Required: 5 minutes

### Steps:

**Step 1: Draw Some Features**
```
1. Draw 2-3 points
2. Draw 1-2 polygons
3. You should see "Features: X" where X >= 3
```

**Step 2: Note the Features**
```
1. Remember how many features you have
2. Remember their approximate locations
3. Take a mental note of the colors and positions
```

**Step 3: Refresh the Page**
```
1. Press F5 or Ctrl+R to refresh
2. The page reloads
3. Wait for the map to fully load
```

**Step 4: Check if Features Persisted**
```
1. Look at the bottom-left panel
2. You should see "Features: X" with the same count
3. All your green dots and blue polygons are still there!
4. Success! Features are saved to localStorage
```

**Step 5: Close the Browser**
```
1. Close the browser tab or window
2. Wait a few seconds
3. Reopen the browser
4. Go back to http://localhost:5173
```

**Step 6: Verify Persistence Again**
```
1. The map loads
2. All your features are restored!
3. Feature counter shows the same count
4. This proves data persists between sessions
```

---

## Tutorial 5: Clearing Features

### What You'll Learn:
How to remove all features at once

### Time Required: 3 minutes

### Steps:

**Step 1: Draw Some Features**
```
1. Draw several points and polygons
2. You should see "Features: X" where X > 0
```

**Step 2: Locate Clear Button**
```
1. Look at the bottom-left control panel
2. Below the feature counter
3. You'll see a RED button labeled "Clear All"
4. This button only appears when you have features
```

**Step 3: Click Clear All**
```
1. Click the red "Clear All" button
2. All features disappear instantly
3. The map is now empty
4. Feature counter disappears
```

**Step 4: Verify Clearing**
```
1. No green dots on the map
2. No blue polygons on the map
3. No "Features: X" counter visible
4. The map is completely clear
```

**Step 5: Refresh to Confirm**
```
1. Press F5 to refresh the page
2. The map is still empty
3. Features are removed from localStorage too
4. Success! Clear All works completely
```

---

## Tutorial 6: Using Search with Drawing

### What You'll Learn:
How to combine location search with drawing

### Time Required: 10 minutes

### Steps:

**Step 1: Open Search Box**
```
1. Look at the left sidebar
2. Find the search box with placeholder "city, town, region..."
3. It has a yellow background
```

**Step 2: Search for a Location**
```
1. Type "Cologne" in the search box
2. Press Enter or click "Apply outline as base image"
3. The app searches for the location
4. You'll see "✓ Selected: Cologne, Germany"
```

**Step 3: Confirm Selection**
```
1. Click the "Confirm Area of Interest" button
2. A confirmation message appears
3. The location is now selected
```

**Step 4: Draw in the Selected Area**
```
1. Click "Point" button (turns green)
2. Click on the map to add points
3. You can now draw in the Cologne area
```

**Step 5: Draw Polygon**
```
1. Click "Point" button (turns gray)
2. Click "Polygon" button (turns green)
3. Create a polygon around the area
4. Double-click to finish
```

**Step 6: Review Combined Features**
```
1. You have:
   - Selected area (Cologne)
   - Points on the map
   - Polygons on the map
2. All features are saved
3. Everything works together!
```

---

## Tutorial 7: Advanced - Multiple Polygons

### What You'll Learn:
How to create complex multi-polygon drawings

### Time Required: 15 minutes

### Steps:

**Step 1: Start First Polygon**
```
1. Click "Polygon" button (turns green)
2. Click on map to create first polygon
3. Click 4+ times to create a shape
4. Double-click to finish
```

**Step 2: Start Second Polygon**
```
1. The "Polygon" button is still green
2. You can immediately start drawing again
3. Click on map to create second polygon
4. Click 4+ times to create a different shape
5. Double-click to finish
```

**Step 3: Create Third Polygon**
```
1. Repeat the process
2. Create a third polygon in a different area
3. Double-click to finish
```

**Step 4: Check Feature Count**
```
1. Look at the bottom-left panel
2. You should see "Features: 3"
3. All three polygons are visible on the map
```

**Step 5: Add Points Between Polygons**
```
1. Click "Polygon" button (turns gray)
2. Click "Point" button (turns green)
3. Add points in different areas
4. Points can be inside or outside polygons
```

**Step 6: Final Review**
```
1. You now have:
   - 3 blue polygons
   - Multiple green points
   - Feature counter shows total
2. All data is saved
3. Everything persists!
```

---

## Troubleshooting Guide

### Problem: Points/Polygons not appearing

**Solution:**
```
1. Check if the button is GREEN (active)
2. Make sure you're clicking on the MAP, not the sidebar
3. Try zooming in to see small features
4. Refresh the page and try again
```

### Problem: Can't finish polygon

**Solution:**
```
1. Make sure you have 3+ points
2. DOUBLE-CLICK to finish (not single-click)
3. Make sure you're in polygon mode (green button)
4. Try clicking away from existing points
```

### Problem: Features disappeared

**Solution:**
```
1. Check if you clicked "Clear All"
2. Refresh the page - features should restore
3. Check browser console for errors
4. Try clearing browser cache
```

### Problem: Drawing feels slow

**Solution:**
```
1. Zoom in to the area you're drawing
2. Clear old features if you have many
3. Close other browser tabs
4. Try a different browser
```

---

## Quick Reference

### Keyboard & Mouse
- **Click**: Add point or polygon vertex
- **Double-Click**: Finish polygon
- **Scroll**: Zoom in/out
- **Drag**: Pan around map
- **Enter**: Search for location

### Buttons
- **Point** (Green when active): Draw points
- **Polygon** (Green when active): Draw polygons
- **Clear All** (Red): Remove all features
- **Satellite** (Blue): Toggle imagery

### Colors
- 🟢 Green = Points, active buttons
- 🔵 Blue = Polygons, satellite layer
- 🔴 Red = Clear button
- ⚫ Gray = Inactive buttons

---

## Practice Exercises

### Exercise 1: Draw 5 Points
```
1. Activate point mode
2. Click on map 5 times
3. Verify "Features: 5"
4. Deactivate point mode
```

### Exercise 2: Draw 3 Polygons
```
1. Activate polygon mode
2. Create 3 different polygons
3. Verify "Features: 3"
4. Deactivate polygon mode
```

### Exercise 3: Mixed Drawing
```
1. Draw 2 polygons
2. Draw 5 points
3. Verify "Features: 7"
4. Clear all
5. Verify empty map
```

### Exercise 4: Persistence Test
```
1. Draw some features
2. Refresh page
3. Verify features persist
4. Close browser
5. Reopen
6. Verify features still there
```

---

## Congratulations! 🎉

You now know how to:
✅ Draw points on the map
✅ Draw polygons on the map
✅ Manage multiple features
✅ Clear features
✅ Use search with drawing
✅ Test data persistence

**Next Steps:**
1. Explore the application freely
2. Run the tests: `npm test`
3. Read the full documentation
4. Deploy the application

Happy drawing! 🎨
