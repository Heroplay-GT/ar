import { Injectable } from '@angular/core';

export interface ARMarkerContent {
  markerId: string;
  markerType: 'hiro' | 'kanji' | 'pattern' | 'barcode';
  markerUrl?: string;
  contentType: 'model' | 'image' | 'video' | 'multi';
  modelUrl?: string;
  imageUrl?: string;
  videoUrl?: string;
  title?: string;
  description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ArContentService {

  // Base de datos de marcadores y su contenido
  private markersContent: ARMarkerContent[] = [
    {
      markerId: 'hiro',
      markerType: 'hiro',
      contentType: 'image',
      imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
      title: 'Marcador Hiro',
      description: 'Imagen de carro deportivo amarillo'
    },
    {
      markerId: 'kanji',
      markerType: 'kanji',
      contentType: 'model',
      modelUrl: 'https://cdn.jsdelivr.net/gh/hiukim/mind-ar-js@1.1.5/examples/image-tracking/assets/card-example/softmind/scene.gltf',
      title: 'Marcador Kanji',
      description: 'Modelo 3D'
    },
    {
      markerId: 'custom1',
      markerType: 'pattern',
      markerUrl: 'assets/markers/pattern-marker.patt',
      contentType: 'image',
      imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80',
      title: 'Marcador Personalizado 1',
      description: 'Otra imagen diferente'
    }
  ];

  constructor() { }

  // Obtener contenido de un marcador por su ID
  getMarkerContent(markerId: string): ARMarkerContent | undefined {
    return this.markersContent.find(m => m.markerId === markerId);
  }

  // Obtener todos los marcadores disponibles
  getAllMarkers(): ARMarkerContent[] {
    return this.markersContent;
  }

  // Agregar nuevo marcador con su contenido
  addMarkerContent(content: ARMarkerContent): void {
    const index = this.markersContent.findIndex(m => m.markerId === content.markerId);
    if (index >= 0) {
      this.markersContent[index] = content;
    } else {
      this.markersContent.push(content);
    }
  }

  // Eliminar marcador
  removeMarkerContent(markerId: string): void {
    this.markersContent = this.markersContent.filter(m => m.markerId !== markerId);
  }
}
