import { useEffect } from 'react'
import { MapView } from './components/MapView'
import { MapControls } from './components/MapControls'
import { useMapStore } from './store/mapStore'

function App() {
  const { loadFromStorage, searchQuery, setSearchQuery, selectedArea, setSelectedArea, saveToStorage } = useMapStore()

  useEffect(() => {
    loadFromStorage()
  }, [loadFromStorage])

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    try {
      // Use Nominatim (OpenStreetMap) for geocoding
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&limit=1`
      )
      const data = await response.json()

      if (data.length > 0) {
        const result = data[0]
        setSelectedArea({
          name: result.display_name,
          bounds: [
            [parseFloat(result.boundingbox[2]), parseFloat(result.boundingbox[0])],
            [parseFloat(result.boundingbox[3]), parseFloat(result.boundingbox[1])],
          ],
        })
      }
    } catch (error) {
      console.error('Search failed:', error)
    }
  }

  const handleConfirm = () => {
    if (selectedArea) {
      saveToStorage()
      alert(`Area "${selectedArea.name}" confirmed!`)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', backgroundColor: '#f5f5f5' }}>
      {/* Left Sidebar */}
      <aside style={{ width: '280px', backgroundColor: '#f0ebe3', padding: '2rem 1.5rem', borderRight: '1px solid #ddd', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1rem', fontWeight: '600', color: '#d97706', marginBottom: '0.75rem' }}>Define Area of Interest</h2>
          <p style={{ fontSize: '0.875rem', color: '#666', marginBottom: '1rem' }}>Search or use vector tool to create your region.</p>
          
          {/* Search Box */}
          <input
            type="text"
            placeholder="city, town, region..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: '0.5rem',
              border: '1px solid #ddd',
              backgroundColor: '#fef3c7',
              fontSize: '0.875rem',
              marginBottom: '1rem',
              boxSizing: 'border-box'
            }}
          />
          
          {/* Apply Outline Button */}
          <button
            onClick={handleSearch}
            style={{
              width: '100%',
              padding: '0.75rem',
              backgroundColor: '#d97706',
              color: 'white',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: '500',
              marginBottom: '1rem',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#b45309')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#d97706')}
          >
            Apply outline as base image
          </button>
          
          <p style={{ fontSize: '0.75rem', color: '#999', marginBottom: '1rem' }}>You can always edit the shape of the area later</p>
          
          {selectedArea && (
            <p style={{ fontSize: '0.75rem', color: '#059669', marginBottom: '1rem', fontWeight: '500' }}>
              ✓ Selected: {selectedArea.name}
            </p>
          )}
        </div>

        {/* Confirm Button */}
        <button
          onClick={handleConfirm}
          disabled={!selectedArea}
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: selectedArea ? '#d1d5db' : '#e5e7eb',
            color: selectedArea ? '#374151' : '#9ca3af',
            borderRadius: '0.5rem',
            border: 'none',
            cursor: selectedArea ? 'pointer' : 'not-allowed',
            fontSize: '0.875rem',
            fontWeight: '500',
            marginTop: 'auto',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => selectedArea && (e.currentTarget.style.backgroundColor = '#cbd5e1')}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#d1d5db')}
        >
          Confirm Area of Interest
        </button>
      </aside>

      {/* Main Map Area */}
      <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <MapView />
        <MapControls />
      </main>
    </div>
  )
}

export default App
