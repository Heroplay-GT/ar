import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ArContentService } from '../services/ar-content.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor(
    private router: Router,
    private arContentService: ArContentService
  ) {}

  openARWithHiro() {
    // El sistema buscará automáticamente el contenido asociado al marcador 'hiro'
    this.router.navigate(['/ar-viewer'], {
      queryParams: {
        markerId: 'hiro'
      }
    });
  }

  openARWithKanji() {
    // El sistema buscará automáticamente el contenido asociado al marcador 'kanji'
    this.router.navigate(['/ar-viewer'], {
      queryParams: {
        markerId: 'kanji'
      }
    });
  }

  openARWithCustom() {
    // Marcador personalizado con su contenido
    this.router.navigate(['/ar-viewer'], {
      queryParams: {
        markerId: 'custom1'
      }
    });
  }

  openARWithImage() {
    // Aún puedes pasar parámetros manuales si el marcador no está en la BD
    this.router.navigate(['/ar-viewer'], {
      queryParams: {
        type: 'hiro',
        content: 'image',
        image: 'https://cdn.aframe.io/examples/ar/markerbased/nft/trex.png'
      }
    });
  }

  getAllMarkers() {
    return this.arContentService.getAllMarkers();
  }

  goToMarkerManager() {
    this.router.navigate(['/marker-manager']);
  }

}
