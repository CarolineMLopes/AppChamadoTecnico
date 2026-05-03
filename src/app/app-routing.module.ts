import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';
import { TecnicoGuard } from './guards/tecnico.guard';
import { StaffGuard } from './guards/staff.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'cadastrar-usuario',
    loadChildren: () => import('./pages/cadastrar-usuario/cadastrar-usuario.module').then(m => m.CadastrarUsuarioPageModule)
  },
  {
    path: 'menu-admin',
    loadChildren: () => import('./pages/menu-admin/menu-admin.module').then(m => m.MenuAdminPageModule),
    canActivate: [AuthGuard, AdminGuard]
  },
  {
    path: 'menu-usuario',
    loadChildren: () => import('./pages/menu-usuario/menu-usuario.module').then(m => m.MenuUsuarioPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'menu-tecnico',
    loadChildren: () => import('./pages/menu-tecnico/menu-tecnico.module').then(m => m.MenuTecnicoPageModule),
    canActivate: [AuthGuard, TecnicoGuard]
  },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then(m => m.HomePageModule),
    canActivate: [AuthGuard, AdminGuard]
  },
  {
    path: 'cadastrar-chamado',
    loadChildren: () => import('./pages/cadastrar-chamado/cadastrar-chamado.module').then(m => m.CadastrarChamadoPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'acompanhar-chamado',
    loadChildren: () => import('./pages/acompanhar-chamado/acompanhar-chamado.module').then(m => m.AcompanharChamadoPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'detalhes-chamado/:id',
    loadChildren: () => import('./pages/detalhes-chamado/detalhes-chamado.module').then(m => m.DetalhesChamadoPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'lista-chamados-tecnico',
    loadChildren: () => import('./pages/lista-chamados-tecnico/lista-chamados-tecnico.module').then(m => m.ListaChamadosTecnicoPageModule),
    canActivate: [AuthGuard, TecnicoGuard]
  },
  {
    path: 'detalhe-chamado-tecnico/:id',
    loadChildren: () => import('./pages/detalhe-chamado-tecnico/detalhe-chamado-tecnico.module').then(m => m.DetalheChamadoTecnicoPageModule),
    canActivate: [AuthGuard, TecnicoGuard]
  },
  {
    path: 'cadastro-tecnico',
    loadChildren: () => import('./pages/cadastro-tecnico/cadastro-tecnico.module').then(m => m.CadastroTecnicoPageModule),
    canActivate: [AuthGuard, StaffGuard]
  },
  {
    path: 'lista-tecnicos',
    loadChildren: () => import('./pages/lista-tecnicos/lista-tecnicos.module').then(m => m.ListaTecnicosPageModule),
    canActivate: [AuthGuard, StaffGuard]
  },
  {
    path: 'resumo',
    loadChildren: () => import('./pages/resumo/resumo.module').then(m => m.ResumoPageModule),
    canActivate: [AuthGuard, AdminGuard]
  },
  {
    path: 'sobre',
    loadChildren: () => import('./pages/sobre/sobre.module').then(m => m.SobrePageModule),
    canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
