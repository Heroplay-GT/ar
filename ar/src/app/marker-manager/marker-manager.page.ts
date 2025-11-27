import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { ArContentService, ARMarkerContent } from '../services/ar-content.service';

@Component({
  selector: 'app-marker-manager',
  templateUrl: './marker-manager.page.html',
  styleUrls: ['./marker-manager.page.scss'],
  standalone: false,
})
export class MarkerManagerPage implements OnInit {
  markers: ARMarkerContent[] = [];

  constructor(
    private arContentService: ArContentService,
    private router: Router,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.loadMarkers();
  }

  loadMarkers() {
    this.markers = this.arContentService.getAllMarkers();
  }

  async addNewMarker() {
    const alert = await this.alertController.create({
      header: 'Nuevo Marcador',
      inputs: [
        {
          name: 'markerId',
          type: 'text',
          placeholder: 'ID del marcador (ej: hiro, kanji)'
        },
        {
          name: 'title',
          type: 'text',
          placeholder: 'Título'
        },
        {
          name: 'contentType',
          type: 'text',
          placeholder: 'Tipo: image, model, video'
        },
        {
          name: 'contentUrl',
          type: 'url',
          placeholder: 'URL del contenido'
        },
        {
          name: 'description',
          type: 'textarea',
          placeholder: 'Descripción'
        }
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Agregar',
          handler: (data) => {
            if (data.markerId && data.contentType && data.contentUrl) {
              const newMarker: ARMarkerContent = {
                markerId: data.markerId,
                markerType: 'hiro', // por defecto
                contentType: data.contentType as any,
                title: data.title,
                description: data.description
              };

              // Asignar URL según tipo
              if (data.contentType === 'image') {
                newMarker.imageUrl = data.contentUrl;
              } else if (data.contentType === 'model') {
                newMarker.modelUrl = data.contentUrl;
              } else if (data.contentType === 'video') {
                newMarker.videoUrl = data.contentUrl;
              }

              this.arContentService.addMarkerContent(newMarker);
              this.loadMarkers();
              return true;
            }
            return false;
          }
        }
      ]
    });

    await alert.present();
  }

  async editMarker(marker: ARMarkerContent) {
    const contentUrl = marker.imageUrl || marker.modelUrl || marker.videoUrl || '';
    
    const alert = await this.alertController.create({
      header: 'Editar Marcador',
      inputs: [
        {
          name: 'title',
          type: 'text',
          placeholder: 'Título',
          value: marker.title
        },
        {
          name: 'contentUrl',
          type: 'url',
          placeholder: 'URL del contenido',
          value: contentUrl
        },
        {
          name: 'description',
          type: 'textarea',
          placeholder: 'Descripción',
          value: marker.description
        }
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Guardar',
          handler: (data) => {
            const updatedMarker = { ...marker };
            updatedMarker.title = data.title;
            updatedMarker.description = data.description;

            if (marker.contentType === 'image') {
              updatedMarker.imageUrl = data.contentUrl;
            } else if (marker.contentType === 'model') {
              updatedMarker.modelUrl = data.contentUrl;
            } else if (marker.contentType === 'video') {
              updatedMarker.videoUrl = data.contentUrl;
            }

            this.arContentService.addMarkerContent(updatedMarker);
            this.loadMarkers();
            return true;
          }
        }
      ]
    });

    await alert.present();
  }

  async deleteMarker(markerId: string) {
    const alert = await this.alertController.create({
      header: '¿Eliminar marcador?',
      message: 'Esta acción no se puede deshacer',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            this.arContentService.removeMarkerContent(markerId);
            this.loadMarkers();
          }
        }
      ]
    });

    await alert.present();
  }

  viewMarker(markerId: string) {
    this.router.navigate(['/ar-viewer'], {
      queryParams: { markerId }
    });
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
