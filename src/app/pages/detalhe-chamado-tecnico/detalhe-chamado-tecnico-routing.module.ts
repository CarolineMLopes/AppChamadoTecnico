import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DetalheChamadoTecnicoPage } from './detalhe-chamado-tecnico.page';

const routes: Routes = [{ path: '', component: DetalheChamadoTecnicoPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DetalheChamadoTecnicoPageRoutingModule {}
