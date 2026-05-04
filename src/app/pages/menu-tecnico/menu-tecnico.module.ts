import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { MenuTecnicoPageRoutingModule } from './menu-tecnico-routing.module';
import { MenuTecnicoPage } from './menu-tecnico.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MenuTecnicoPageRoutingModule
  ],
  declarations: [MenuTecnicoPage]
})
export class MenuTecnicoPageModule {}
