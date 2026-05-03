import { Component } from '@angular/core';
import { AlertController, NavController } from '@ionic/angular';
import { ChamadoService } from '../services/chamado.service';
import { Chamado } from '../models/chamado.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  chamados: Chamado[] = [];

  constructor(
    private chamadoService: ChamadoService,
    private navCtrl: NavController,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    this.chamados = this.chamadoService.getChamados();
  }

  get chamadosAbertos(): number {
    return this.chamados.filter(c => c.status === 'aberto').length;
  }

  verDetalhes(id: string) {
    this.navCtrl.navigateForward(['/detalhes-chamado', id]);
  }

  novoChamado() {
    this.navCtrl.navigateForward(['/cadastrar-chamado']);
  }

  async excluir(id: string) {
    const alert = await this.alertCtrl.create({
      header: 'Excluir Chamado',
      message: 'Deseja remover este chamado?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: () => {
            this.chamadoService.excluirChamado(id);
            this.chamados = this.chamadoService.getChamados();
          }
        }
      ]
    });
    await alert.present();
  }

  getPriorityColor(prioridade: string) {
    switch (prioridade) {
      case 'urgente': return 'danger';
      case 'alta': return 'danger';
      case 'media': return 'warning';
      case 'baixa': return 'success';
      default: return 'medium';
    }
  }

  getStatusIcon(status: string) {
    switch (status) {
      case 'aberto': return 'alert-circle-outline';
      case 'em_andamento': return 'play-outline';
      case 'concluido': return 'checkmark-circle-outline';
      default: return 'help-circle-outline';
    }
  }
}
