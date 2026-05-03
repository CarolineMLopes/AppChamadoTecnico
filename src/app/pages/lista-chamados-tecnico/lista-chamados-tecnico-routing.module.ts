import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ListaChamadosTecnicoPage } from './lista-chamados-tecnico.page';

const routes: Routes = [{ path: '', component: ListaChamadosTecnicoPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ListaChamadosTecnicoPageRoutingModule {}
