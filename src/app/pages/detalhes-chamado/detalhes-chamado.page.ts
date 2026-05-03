import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlertController, NavController, ToastController } from '@ionic/angular';
import { ChamadoService } from '../../services/chamado.service';
import { Chamado } from '../../models/chamado.model';

@Component({
  selector: 'app-detalhes-chamado',
  templateUrl: './detalhes-chamado.page.html',
  styleUrls: ['./detalhes-chamado.page.scss'],
  standalone: false
})
export class DetalhesChamadoPage implements OnInit {
  chamado: Chamado | undefined;

  constructor(
    private route: ActivatedRoute,
    private chamadoService: ChamadoService,
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.chamado = this.chamadoService.getChamadoById(id);
    }
  }

  async confirmarExclusao() {
    const alert = await this.alertCtrl.create({
      header: 'Excluir Chamado',
      message: 'Tem certeza que deseja remover este chamado?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: () => {
            if (this.chamado) {
              this.chamadoService.excluirChamado(this.chamado.id);
              this.navCtrl.back();
            }
          }
        }
      ]
    });
    await alert.present();
  }

  async atualizarStatus() {
    if (!this.chamado) return;

    const alert = await this.alertCtrl.create({
      header: 'Atualizar Status',
      inputs: [
        { type: 'radio', label: 'Aberto', value: 'aberto', checked: this.chamado.status === 'aberto' },
        { type: 'radio', label: 'Em Atendimento', value: 'em_andamento', checked: this.chamado.status === 'em_andamento' },
        { type: 'radio', label: 'Concluído', value: 'concluido', checked: this.chamado.status === 'concluido' },
        { type: 'radio', label: 'Cancelado', value: 'cancelado', checked: this.chamado.status === 'cancelado' }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Confirmar',
          handler: async (novoStatus) => {
            const obsAlert = await this.alertCtrl.create({
              header: 'Observação',
              inputs: [{ type: 'textarea', name: 'obs', placeholder: 'Adicione uma observação (opcional)...' }],
              buttons: [
                { text: 'Pular', handler: () => this.salvarStatus(novoStatus, '') },
                { text: 'Salvar', handler: (data) => this.salvarStatus(novoStatus, data.obs || '') }
              ]
            });
            await obsAlert.present();
          }
        }
      ]
    });
    await alert.present();
  }

  salvarStatus(status: Chamado['status'], observacao: string) {
    if (!this.chamado) return;
    this.chamadoService.atualizarStatus(this.chamado.id, status, observacao);
    this.chamado = this.chamadoService.getChamadoById(this.chamado.id);
    this.showToast('Status atualizado com sucesso!');
  }

  async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    toast.present();
  }

  formatStatus(status: string): string {
    const map: Record<string, string> = {
      aberto:       'Aberto',
      em_andamento: 'Em Atendimento',
      concluido:    'Concluído',
      cancelado:    'Cancelado'
    };
    return map[status] || status;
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
      case 'em_andamento': return 'play-circle-outline';
      case 'concluido': return 'checkmark-circle-outline';
      default: return 'help-circle-outline';
    }
  }
}
