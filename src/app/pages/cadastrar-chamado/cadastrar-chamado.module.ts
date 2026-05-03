import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CadastrarChamadoPageRoutingModule } from './cadastrar-chamado-routing.module';
import { CadastrarChamadoPage } from './cadastrar-chamado.page';

@NgModule({
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule, CadastrarChamadoPageRoutingModule],
  declarations: [CadastrarChamadoPage]
})
export class CadastrarChamadoPageModule {}
