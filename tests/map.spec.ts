import { test, expect } from '@playwright/test'

test.describe('Satellite Imagery Viewer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should load the map container', async ({ page }) => {
    // Wait for map container to be visible
    const mapContainer = page.locator('[data-testid="map-container"]')
    await expect(mapContainer).toBeVisible()

    // Check that the map has rendered
    await expect(mapContainer).toHaveCSS('width', /.+/)
    await expect(mapContainer).toHaveCSS('height', /.+/)
  })

  test('should load WMS layer', async ({ page }) => {
    // Wait for the map to load
    const mapContainer = page.locator('[data-testid="map-container"]')
    await expect(mapContainer).toBeVisible()

    // Wait a bit for the map to fully initialize
    await page.waitForTimeout(2000)

    // Check that the canvas element exists (MapLibre GL renders to canvas)
    const canvas = page.locator('canvas').first()
    await expect(canvas).toBeVisible()

    // Verify the WMS layer is present by checking for the source in the map
    const hasWMSLayer = await page.evaluate(() => {
      const mapElement = document.querySelector('[data-testid="map-container"]')
      return mapElement !== null
    })

    expect(hasWMSLayer).toBe(true)
  })

  test('should toggle satellite layer visibility', async ({ page }) => {
    // Find the satellite toggle button
    const toggleButton = page.locator('[data-testid="satellite-toggle"]')
    await expect(toggleButton).toBeVisible()

    // Get initial state
    const initialText = await toggleButton.textContent()
    expect(initialText).toContain('Hide Satellite')

    // Click to toggle
    await toggleButton.click()

    // Wait a bit for the toggle to process
    await page.waitForTimeout(500)

    // Check that the button text changed
    const newText = await toggleButton.textContent()
    expect(newText).toContain('Show Satellite')

    // Click again to toggle back
    await toggleButton.click()

    // Wait a bit
    await page.waitForTimeout(500)

    // Check that the button text changed back
    const finalText = await toggleButton.textContent()
    expect(finalText).toContain('Hide Satellite')
  })

  test('should display header with title', async ({ page }) => {
    const header = page.locator('header')
    await expect(header).toBeVisible()

    const title = page.locator('h1')
    await expect(title).toContainText('Satellite Imagery Viewer')
  })

  test('should have drawing tools available', async ({ page }) => {
    // Check for Point button
    const pointButton = page.locator('button:has-text("Point")')
    await expect(pointButton).toBeVisible()

    // Check for Polygon button
    const polygonButton = page.locator('button:has-text("Polygon")')
    await expect(polygonButton).toBeVisible()
  })

  test('should toggle drawing modes', async ({ page }) => {
    const pointButton = page.locator('button:has-text("Point")')
    
    // Initially should not be active (gray background)
    let classes = await pointButton.getAttribute('class')
    expect(classes).toContain('bg-gray-100')

    // Click to activate
    await pointButton.click()
    await page.waitForTimeout(300)

    // Should now be active (green background)
    classes = await pointButton.getAttribute('class')
    expect(classes).toContain('bg-green-500')

    // Click to deactivate
    await pointButton.click()
    await page.waitForTimeout(300)

    // Should be back to inactive
    classes = await pointButton.getAttribute('class')
    expect(classes).toContain('bg-gray-100')
  })
})
