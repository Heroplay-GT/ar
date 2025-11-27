import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { ArContentService, ARMarkerContent } from '../services/ar-content.service';

declare var AFRAME: any;
declare var THREEx: any;

@Component({
  selector: 'app-ar-viewer',
  templateUrl: './ar-viewer.page.html',
  styleUrls: ['./ar-viewer.page.scss'],
  standalone: false,
})
export class ArViewerPage implements OnInit, AfterViewInit, OnDestroy {
  markerUrl: string = '';
  modelUrl: string = '';
  imageUrl: string = '';
  videoUrl: string = '';
  markerType: string = 'hiro';
  contentType: string = 'model';
  markerId: string = 'hiro';
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private arContentService: ArContentService
  ) {}

  ngOnInit() {
    // Obtener parámetros de la URL
    this.route.queryParams.subscribe(params => {
      this.markerId = params['markerId'] || params['type'] || 'hiro';
      
      // Buscar el contenido del marcador en el servicio
      const markerContent = this.arContentService.getMarkerContent(this.markerId);
      
      if (markerContent) {
        // El marcador tiene contenido definido
        console.log('Marcador encontrado en base de datos:', markerContent);
        this.markerType = markerContent.markerType;
        this.markerUrl = markerContent.markerUrl || '';
        this.contentType = markerContent.contentType;
        this.modelUrl = markerContent.modelUrl || '';
        this.imageUrl = markerContent.imageUrl || '';
        this.videoUrl = markerContent.videoUrl || '';
      } else {
        // Marcador no encontrado, usar parámetros de URL si existen
        console.log('Marcador no encontrado, usando parámetros de URL');
        this.markerUrl = params['marker'] || '';
        this.modelUrl = params['model'] || '';
        this.imageUrl = params['image'] || '';
        this.videoUrl = params['video'] || '';
        this.markerType = params['type'] || 'hiro';
        this.contentType = params['content'] || 'default';
      }
      
      console.log('AR Viewer initialized with:', {
        markerId: this.markerId,
        markerType: this.markerType,
        contentType: this.contentType,
        model: this.modelUrl,
        image: this.imageUrl,
        video: this.videoUrl
      });
    });
  }

  ngAfterViewInit() {
    this.loadArScene();
  }

  ngOnDestroy() {
    const container = document.getElementById('ar-container');
    if (container) {
      container.innerHTML = '';
    }
  }

  loadArScene() {
    setTimeout(() => {
      const container = document.getElementById('ar-container');
      if (!container) return;

      // Crear escena
      const scene = document.createElement('a-scene');
      scene.setAttribute('embedded', '');
      scene.setAttribute('arjs', 'sourceType: webcam; debugUIEnabled: false;');
      scene.setAttribute('vr-mode-ui', 'enabled: false');

      // Cámara
      const camera = document.createElement('a-entity');
      camera.setAttribute('camera', '');
      scene.appendChild(camera);

      // Crear marcador
      const marker = document.createElement('a-marker');
      
      if (this.markerType === 'hiro') {
        marker.setAttribute('preset', 'hiro');
      } else if (this.markerType === 'kanji') {
        marker.setAttribute('preset', 'kanji');
      } else if (this.markerType === 'pattern' && this.markerUrl) {
        marker.setAttribute('type', 'pattern');
        marker.setAttribute('url', this.markerUrl);
      }

      // Agregar contenido según el tipo
      if (this.contentType === 'image' && this.imageUrl) {
        const plane = document.createElement('a-plane');
        plane.setAttribute('src', this.imageUrl);
        plane.setAttribute('position', '0 0.5 0');
        plane.setAttribute('rotation', '-90 0 0');
        plane.setAttribute('width', '2');
        plane.setAttribute('height', '1.5');
        marker.appendChild(plane);

        // Texto debajo
        const text = document.createElement('a-text');
        text.setAttribute('value', 'Carro Deportivo');
        text.setAttribute('position', '0 -0.8 0');
        text.setAttribute('rotation', '-90 0 0');
        text.setAttribute('align', 'center');
        text.setAttribute('color', '#FFFFFF');
        text.setAttribute('width', '4');
        marker.appendChild(text);

      } else if (this.contentType === 'model' && this.modelUrl) {
        const model = document.createElement('a-entity');
        model.setAttribute('gltf-model', this.modelUrl);
        model.setAttribute('position', '0 0 0');
        model.setAttribute('scale', '0.5 0.5 0.5');
        marker.appendChild(model);

      } else {
        // Contenido por defecto
        const box = document.createElement('a-box');
        box.setAttribute('position', '0 0.5 0');
        box.setAttribute('color', '#4CC3D9');
        box.setAttribute('animation', 'property: rotation; to: 0 360 0; loop: true; dur: 5000');
        marker.appendChild(box);
      }

      scene.appendChild(marker);
      container.appendChild(scene);

      scene.addEventListener('loaded', () => {
        this.isLoading = false;
        console.log('AR Scene loaded');
      });

      marker.addEventListener('markerFound', () => {
        console.log('Marker detected!');
      });

    }, 500);
  }

  goBack() {
    this.navCtrl.back();
  }
}
