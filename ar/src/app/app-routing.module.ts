import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'ar-viewer',
    loadChildren: () => import('./ar-viewer/ar-viewer.module').then( m => m.ArViewerPageModule)
  },
  {
    path: 'marker-manager',
    loadChildren: () => import('./marker-manager/marker-manager.module').then( m => m.MarkerManagerPageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
