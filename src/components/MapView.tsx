import { useEffect, useRef, useState } from 'react'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useMapStore } from '../store/mapStore'

// Ensure MapLibre GL CSS is loaded
if (typeof window !== 'undefined') {
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = 'https://unpkg.com/maplibre-gl@latest/dist/maplibre-gl.css'
  document.head.appendChild(link)
}

export const MapView = () => {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<maplibregl.Map | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const { isSatelliteVisible, loadFromStorage, drawingMode, addFeature } = useMapStore()
  const polygonPoints = useRef<[number, number][]>([])
  const currentPolygonId = useRef<string | null>(null)
  const pointsData = useRef<GeoJSON.FeatureCollection>({ type: 'FeatureCollection', features: [] })
  const polygonsData = useRef<GeoJSON.FeatureCollection>({ type: 'FeatureCollection', features: [] })

  useEffect(() => {
    loadFromStorage()
  }, [loadFromStorage])

  useEffect(() => {
    if (!mapContainer.current) return

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [7.6, 51.96],
      zoom: 8,
    })

    map.current.addControl(new maplibregl.NavigationControl(), 'top-right')
    map.current.addControl(new maplibregl.ScaleControl(), 'bottom-left')

    map.current.on('load', () => {
      if (!map.current) return

      // Add WMS layer source
      map.current.addSource('nw-dop', {
        type: 'raster',
        tiles: [
          'https://www.wms.nrw.de/geobasis/wms_nw_dop?service=WMS&version=1.1.1&request=GetMap&layers=3&styles=&format=image/jpeg&transparent=false&height=256&width=256&srs=EPSG:25832&bbox={bbox-epsg-3857}',
        ],
        tileSize: 256,
        attribution: 'NRW Geobasis',
      })

      // Add WMS layer
      map.current.addLayer(
        {
          id: 'nw-dop-layer',
          type: 'raster',
          source: 'nw-dop',
          minzoom: 0,
          maxzoom: 20,
          layout: {
            visibility: isSatelliteVisible ? 'visible' : 'none',
          },
        },
        'water'
      )

      // Add drawing layers
      map.current.addSource('drawn-points', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
      })

      map.current.addLayer({
        id: 'drawn-points-layer',
        type: 'circle',
        source: 'drawn-points',
        paint: {
          'circle-radius': 6,
          'circle-color': '#22c55e',
          'circle-stroke-width': 2,
          'circle-stroke-color': '#fff',
        },
      })

      map.current.addSource('drawn-polygons', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
      })

      map.current.addLayer({
        id: 'drawn-polygons-layer',
        type: 'fill',
        source: 'drawn-polygons',
        paint: {
          'fill-color': '#3b82f6',
          'fill-opacity': 0.3,
        },
      })

      map.current.addLayer({
        id: 'drawn-polygons-outline',
        type: 'line',
        source: 'drawn-polygons',
        paint: {
          'line-color': '#3b82f6',
          'line-width': 2,
        },
      })

      setMapLoaded(true)
    })

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [])

  // Update layer visibility when satellite toggle changes
  useEffect(() => {
    if (map.current && mapLoaded) {
      map.current.setLayoutProperty(
        'nw-dop-layer',
        'visibility',
        isSatelliteVisible ? 'visible' : 'none'
      )
    }
  }, [isSatelliteVisible, mapLoaded])

  // Handle drawing mode
  useEffect(() => {
    if (!map.current || !mapLoaded) return

    const handleMapClick = (e: maplibregl.MapMouseEvent) => {
      if (drawingMode === 'none') return

      const coords: [number, number] = [e.lngLat.lng, e.lngLat.lat]

      if (drawingMode === 'point') {
        // Add point
        const id = `point-${Date.now()}`
        addFeature({
          id,
          type: 'point',
          coordinates: coords,
          timestamp: Date.now(),
        })

        pointsData.current.features.push({
          type: 'Feature',
          geometry: { type: 'Point', coordinates: coords },
          properties: { id },
        } as GeoJSON.Feature)

        const source = map.current?.getSource('drawn-points') as maplibregl.GeoJSONSource
        if (source) {
          source.setData(pointsData.current)
        }
      } else if (drawingMode === 'polygon') {
        // Add polygon point
        polygonPoints.current.push(coords)

        // Draw temporary polygon
        if (polygonPoints.current.length > 0) {
          if (polygonPoints.current.length === 1) {
            // First point - create new polygon
            currentPolygonId.current = `polygon-${Date.now()}`
            polygonsData.current.features.push({
              type: 'Feature',
              geometry: {
                type: 'Polygon',
                coordinates: [[...polygonPoints.current, polygonPoints.current[0]]],
              },
              properties: { id: currentPolygonId.current },
            } as GeoJSON.Feature)
          } else {
            // Update existing polygon
            const lastFeature = polygonsData.current.features[polygonsData.current.features.length - 1]
            if (lastFeature && lastFeature.geometry.type === 'Polygon') {
              const pts = polygonPoints.current
              lastFeature.geometry.coordinates = [[...pts, pts[0]]]
            }
          }

          const source = map.current?.getSource('drawn-polygons') as maplibregl.GeoJSONSource
          if (source) {
            source.setData(polygonsData.current)
          }
        }
      }
    }

    const handleDoubleClick = () => {
      if (drawingMode === 'polygon' && polygonPoints.current.length > 2) {
        // Finish polygon
        const id = currentPolygonId.current || `polygon-${Date.now()}`
        addFeature({
          id,
          type: 'polygon',
          coordinates: polygonPoints.current,
          timestamp: Date.now(),
        })

        polygonPoints.current = []
        currentPolygonId.current = null
      }
    }

    map.current.on('click', handleMapClick)
    map.current.on('dblclick', handleDoubleClick)

    return () => {
      map.current?.off('click', handleMapClick)
      map.current?.off('dblclick', handleDoubleClick)
    }
  }, [drawingMode, mapLoaded, addFeature])

  return (
    <div
      ref={mapContainer}
      className="w-full h-full"
      data-testid="map-container"
    />
  )
}
