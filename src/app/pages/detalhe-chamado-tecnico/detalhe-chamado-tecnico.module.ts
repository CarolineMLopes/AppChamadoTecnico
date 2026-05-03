import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { DetalheChamadoTecnicoPageRoutingModule } from './detalhe-chamado-tecnico-routing.module';
import { DetalheChamadoTecnicoPage } from './detalhe-chamado-tecnico.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, DetalheChamadoTecnicoPageRoutingModule],
  declarations: [DetalheChamadoTecnicoPage]
})
export class DetalheChamadoTecnicoPageModule {}
