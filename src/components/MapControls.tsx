import { useMapStore } from '../store/mapStore'
import { Satellite, Trash2, Circle, Hexagon } from 'lucide-react'

export const MapControls = () => {
  const {
    isSatelliteVisible,
    toggleSatelliteLayer,
    drawingMode,
    setDrawingMode,
    clearFeatures,
    features,
    saveToStorage,
  } = useMapStore()

  const handleToggleSatellite = () => {
    toggleSatelliteLayer()
    saveToStorage()
  }

  const handleDrawingMode = (mode: 'none' | 'point' | 'polygon') => {
    setDrawingMode(mode)
  }

  const handleClear = () => {
    clearFeatures()
    saveToStorage()
  }

  return (
    <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', backgroundColor: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '1rem', zIndex: 10 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Layer Toggle */}
        <button
          onClick={handleToggleSatellite}
          data-testid="satellite-toggle"
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: isSatelliteVisible ? '#3b82f6' : '#e5e7eb',
            color: isSatelliteVisible ? 'white' : '#374151',
            fontSize: '0.875rem',
            fontWeight: '500',
            transition: 'all 0.2s'
          }}
        >
          <Satellite size={18} />
          <span>
            {isSatelliteVisible ? 'Hide' : 'Show'} Satellite
          </span>
        </button>

        {/* Drawing Tools */}
        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '0.75rem' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: '600', color: '#4b5563', marginBottom: '0.5rem' }}>Drawing Tools</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button
              onClick={() => handleDrawingMode(drawingMode === 'point' ? 'none' : 'point')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                borderRadius: '0.25rem',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: drawingMode === 'point' ? '#22c55e' : '#f3f4f6',
                color: drawingMode === 'point' ? 'white' : '#374151',
                fontSize: '0.875rem',
                fontWeight: '500',
                transition: 'all 0.2s'
              }}
            >
              <Circle size={18} />
              <span>Point</span>
            </button>

            <button
              onClick={() => handleDrawingMode(drawingMode === 'polygon' ? 'none' : 'polygon')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                borderRadius: '0.25rem',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: drawingMode === 'polygon' ? '#22c55e' : '#f3f4f6',
                color: drawingMode === 'polygon' ? 'white' : '#374151',
                fontSize: '0.875rem',
                fontWeight: '500',
                transition: 'all 0.2s'
              }}
            >
              <Hexagon size={18} />
              <span>Polygon</span>
            </button>
          </div>
          
          {/* Instructions */}
          {drawingMode !== 'none' && (
            <p style={{ fontSize: '0.7rem', color: '#059669', marginTop: '0.5rem', fontStyle: 'italic' }}>
              {drawingMode === 'point' ? '👆 Click to add points' : '👆 Click to add points, double-click to finish'}
            </p>
          )}
        </div>

        {/* Features Info */}
        {features.length > 0 && (
          <div className="border-t pt-3">
            <p className="text-xs font-semibold text-gray-600 mb-2">
              Features: {features.length}
            </p>
            <button
              onClick={handleClear}
              className="w-full flex items-center gap-2 px-4 py-2 rounded bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
            >
              <Trash2 size={18} />
              <span className="text-sm">Clear All</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
