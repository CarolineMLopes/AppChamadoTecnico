import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CadastrarUsuarioPageRoutingModule } from './cadastrar-usuario-routing.module';
import { CadastrarUsuarioPage } from './cadastrar-usuario.page';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, IonicModule, CadastrarUsuarioPageRoutingModule],
  declarations: [CadastrarUsuarioPage]
})
export class CadastrarUsuarioPageModule {}
