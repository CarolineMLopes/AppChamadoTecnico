import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ListaChamadosTecnicoPageRoutingModule } from './lista-chamados-tecnico-routing.module';
import { ListaChamadosTecnicoPage } from './lista-chamados-tecnico.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, ListaChamadosTecnicoPageRoutingModule],
  declarations: [ListaChamadosTecnicoPage]
})
export class ListaChamadosTecnicoPageModule {}
