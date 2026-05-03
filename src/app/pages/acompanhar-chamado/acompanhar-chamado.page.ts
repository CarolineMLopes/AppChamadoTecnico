import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ChamadoService } from '../../services/chamado.service';
import { AuthService } from '../../services/auth.service';
import { Chamado } from '../../models/chamado.model';

@Component({
  selector: 'app-acompanhar-chamado',
  templateUrl: './acompanhar-chamado.page.html',
  styleUrls: ['./acompanhar-chamado.page.scss'],
  standalone: false
})
export class AcompanharChamadoPage {
  meusChamados: Chamado[] = [];
  nomeUsuario: string | null = null;

  constructor(
    private chamadoService: ChamadoService,
    private authService: AuthService,
    private navCtrl: NavController
  ) {}

  ionViewWillEnter() {
    this.nomeUsuario = this.authService.getNome();
    this.meusChamados = this.chamadoService.getChamados().filter(
      c => c.solicitante === this.nomeUsuario
    );
  }

  abrirNovoChamado() {
    this.navCtrl.navigateForward('/cadastrar-chamado');
  }

  getPriorityColor(prioridade: string): string {
    switch (prioridade) {
      case 'urgente': return 'danger';
      case 'alta':    return 'danger';
      case 'media':   return 'warning';
      case 'baixa':   return 'success';
      default:        return 'medium';
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'aberto':       return 'primary';
      case 'em_andamento': return 'warning';
      case 'concluido':    return 'success';
      case 'cancelado':    return 'danger';
      default:             return 'medium';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'aberto':       return 'alert-circle-outline';
      case 'em_andamento': return 'play-circle-outline';
      case 'concluido':    return 'checkmark-circle-outline';
      case 'cancelado':    return 'close-circle-outline';
      default:             return 'help-circle-outline';
    }
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = {
      aberto:       'Aberto',
      em_andamento: 'Em Atendimento',
      concluido:    'Concluído',
      cancelado:    'Cancelado'
    };
    return map[status] || status;
  }
}
