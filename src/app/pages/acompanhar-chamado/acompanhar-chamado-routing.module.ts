import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AcompanharChamadoPage } from './acompanhar-chamado.page';

const routes: Routes = [{ path: '', component: AcompanharChamadoPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AcompanharChamadoPageRoutingModule {}
