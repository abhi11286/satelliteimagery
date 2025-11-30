import { create } from 'zustand'
import { DrawingFeature, MapState } from '../types'

interface MapStoreState extends MapState {
  searchQuery: string
  selectedArea: { name: string; bounds?: [[number, number], [number, number]] } | null
  addFeature: (feature: DrawingFeature) => void
  removeFeature: (id: string) => void
  clearFeatures: () => void
  setDrawingMode: (mode: 'none' | 'point' | 'polygon') => void
  toggleSatelliteLayer: () => void
  setSearchQuery: (query: string) => void
  setSelectedArea: (area: { name: string; bounds?: [[number, number], [number, number]] } | null) => void
  loadFromStorage: () => void
  saveToStorage: () => void
}

const STORAGE_KEY = 'satellite-viewer-state'

export const useMapStore = create<MapStoreState>((set, get) => ({
  features: [],
  drawingMode: 'none',
  isSatelliteVisible: true,
  searchQuery: '',
  selectedArea: null,

  addFeature: (feature) =>
    set((state) => ({
      features: [...state.features, feature],
    })),

  removeFeature: (id) =>
    set((state) => ({
      features: state.features.filter((f) => f.id !== id),
    })),

  clearFeatures: () =>
    set({
      features: [],
      drawingMode: 'none',
    }),

  setDrawingMode: (mode) =>
    set({
      drawingMode: mode,
    }),

  toggleSatelliteLayer: () =>
    set((state) => ({
      isSatelliteVisible: !state.isSatelliteVisible,
    })),

  setSearchQuery: (query) =>
    set({
      searchQuery: query,
    }),

  setSelectedArea: (area) =>
    set({
      selectedArea: area,
    }),

  loadFromStorage: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const state = JSON.parse(stored)
        set(state)
      }
    } catch (error) {
      console.error('Failed to load state from storage:', error)
    }
  },

  saveToStorage: () => {
    try {
      const state = get()
      const toStore = {
        features: state.features,
        isSatelliteVisible: state.isSatelliteVisible,
        selectedArea: state.selectedArea,
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore))
    } catch (error) {
      console.error('Failed to save state to storage:', error)
    }
  },
}))
