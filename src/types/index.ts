export interface DrawingFeature {
  id: string
  type: 'point' | 'polygon'
  coordinates: number[] | number[][]
  timestamp: number
}

export interface MapState {
  features: DrawingFeature[]
  drawingMode: 'none' | 'point' | 'polygon'
  isSatelliteVisible: boolean
}

export interface WMSLayer {
  name: string
  url: string
  visible: boolean
}
