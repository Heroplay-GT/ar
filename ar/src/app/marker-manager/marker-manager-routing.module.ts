import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MarkerManagerPage } from './marker-manager.page';

const routes: Routes = [
  {
    path: '',
    component: MarkerManagerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MarkerManagerPageRoutingModule {}
