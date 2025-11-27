import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MarkerManagerPageRoutingModule } from './marker-manager-routing.module';
import { MarkerManagerPage } from './marker-manager.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MarkerManagerPageRoutingModule
  ],
  declarations: [MarkerManagerPage]
})
export class MarkerManagerPageModule {}
