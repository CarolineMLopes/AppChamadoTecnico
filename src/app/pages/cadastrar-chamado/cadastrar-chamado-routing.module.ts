import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CadastrarChamadoPage } from './cadastrar-chamado.page';

const routes: Routes = [{ path: '', component: CadastrarChamadoPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CadastrarChamadoPageRoutingModule {}
