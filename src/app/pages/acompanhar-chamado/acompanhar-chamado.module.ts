import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { AcompanharChamadoPageRoutingModule } from './acompanhar-chamado-routing.module';
import { AcompanharChamadoPage } from './acompanhar-chamado.page';
import { StatusCountPipe } from '../../pipes/status-count.pipe';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, AcompanharChamadoPageRoutingModule],
  declarations: [AcompanharChamadoPage, StatusCountPipe]
})
export class AcompanharChamadoPageModule {}
