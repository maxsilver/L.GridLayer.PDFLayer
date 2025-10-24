import * as L from 'leaflet';

/**
 * Options for configuring a PDFLayer
 */
interface PDFLayerOptions extends L.GridLayerOptions {
  /**
   * URL or path to the PDF document to render
   */
  pdf: string | ArrayBuffer;
  /**
   * The page number to render (1-indexed)
   */
  page: number;
  /**
   * The geographic bounds where the PDF page should be positioned on the map
   */
  bounds: L.LatLngBounds;
  /**
   * Minimum zoom level for the layer
   */
  minZoom?: number;
  /**
   * Maximum zoom level for the layer
   */
  maxZoom?: number;
  /**
   * Attribution text for the layer
   */
  attribution?: string;
}

/**
 * A Leaflet layer for rendering PDF documents with PDF.js
 * 
 * Renders PDF documents on a Leaflet map using PDF.js. Can be used to render
 * a geographic map in a PDF as an overlay, or, with L.CRS.Simple, to turn
 * Leaflet into a generic viewer for non-geographic PDF documents.
 */
declare class PDFLayer extends L.GridLayer {
  /**
   * Creates a new PDFLayer instance
   * @param options Configuration options for the PDF layer
   */
  constructor(options: PDFLayerOptions);

  /**
   * Internal promise for the PDF document
   */
  _documentPromise: Promise<any>;

  /**
   * Internal promise for the current PDF page
   */
  _pagePromise: Promise<any>;

  /**
   * Creates a tile with PDF content rendered on it
   */
  createTile(coords: L.Coords, done: L.DoneCallback): HTMLCanvasElement;

  addTo(map: L.Map): this;
}

/**
 * Factory function to create a PDFLayer
 * @param options Configuration options for the PDF layer
 * @returns A new PDFLayer instance
 */
declare function pdfLayer(options: PDFLayerOptions): PDFLayer;

export = PDFLayer;
