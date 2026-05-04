import { Component } from '@angular/core';
import { NavController, AlertController } from '@ionic/angular';
import { ChamadoService } from '../../services/chamado.service';
import { AuthService } from '../../services/auth.service';
import { Chamado } from '../../models/chamado.model';

@Component({
  selector: 'app-lista-chamados-tecnico',
  templateUrl: './lista-chamados-tecnico.page.html',
  styleUrls: ['./lista-chamados-tecnico.page.scss'],
  standalone: false
})
export class ListaChamadosTecnicoPage {
  chamados: Chamado[] = [];
  nomeUsuario: string | null = null;

  constructor(
    private chamadoService: ChamadoService,
    private authService: AuthService,
    private navCtrl: NavController,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    this.nomeUsuario = this.authService.getNome();
    this.carregarChamados();
  }

  carregarChamados() {
    this.chamados = this.chamadoService.getChamados().filter(
      c => c.status === 'aberto' || c.status === 'em_andamento'
    );
  }

  getStatusCount(status: Chamado['status']): number {
    return this.chamados.filter(chamado => chamado.status === status).length;
  }

  verDetalhes(id: string) {
    this.navCtrl.navigateForward(['/detalhe-chamado-tecnico', id]);
  }

  async sair() {
    const alert = await this.alertCtrl.create({
      header: 'Sair',
      message: 'Deseja encerrar a sessão?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sair',
          handler: () => {
            this.authService.logout();
            this.navCtrl.navigateRoot('/login');
          }
        }
      ]
    });
    await alert.present();
  }

  getPriorityColor(prioridade: string): string {
    switch (prioridade) {
      case 'urgente': return 'danger';
      case 'alta':  return 'danger';
      case 'media': return 'warning';
      case 'baixa': return 'success';
      default:      return 'medium';
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'aberto':       return 'primary';
      case 'em_andamento': return 'warning';
      default:             return 'medium';
    }
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = {
      aberto:       'Aberto',
      em_andamento: 'Em Andamento'
    };
    return map[status] || status;
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'aberto':       return 'alert-circle-outline';
      case 'em_andamento': return 'play-circle-outline';
      default:             return 'help-circle-outline';
    }
  }
}
