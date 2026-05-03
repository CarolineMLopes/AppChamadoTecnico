import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlertController, NavController, ToastController } from '@ionic/angular';
import { ChamadoService } from '../../services/chamado.service';
import { Chamado } from '../../models/chamado.model';

@Component({
  selector: 'app-detalhe-chamado-tecnico',
  templateUrl: './detalhe-chamado-tecnico.page.html',
  styleUrls: ['./detalhe-chamado-tecnico.page.scss'],
  standalone: false
})
export class DetalheChamadoTecnicoPage implements OnInit {
  chamado: Chamado | undefined;
  observacao = '';
  tentouConcluir = false;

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
      // Pré-preencher observação existente se houver
      this.observacao = this.chamado?.observacao ?? '';
    }
  }

  aceitarAtendimento() {
    if (!this.chamado) return;
    this.chamadoService.atualizarStatus(this.chamado.id, 'em_andamento', this.observacao);
    this.chamado = this.chamadoService.getChamadoById(this.chamado.id);
    this.showToast('Chamado aceito! Status: Em Andamento.', 'primary');
  }

  concluirChamado() {
    this.tentouConcluir = true;
    if (!this.chamado) return;

    if (!this.observacao.trim()) {
      this.showToast('A observação é obrigatória para concluir o chamado.', 'danger');
      return;
    }

    this.chamadoService.atualizarStatus(this.chamado.id, 'concluido', this.observacao.trim());
    this.showToast('Chamado concluído com sucesso!', 'success');
    this.navCtrl.back();
  }

  async cancelarChamado() {
    if (!this.chamado) return;

    const alert = await this.alertCtrl.create({
      header: 'Cancelar Chamado',
      message: 'Informe o motivo do cancelamento para continuar.',
      inputs: [
        {
          type: 'textarea',
          name: 'motivo',
          placeholder: 'Descreva o motivo do cancelamento...'
        }
      ],
      buttons: [
        { text: 'Não', role: 'cancel' },
        {
          text: 'Sim, cancelar',
          role: 'destructive',
          handler: (data) => {
            const obs = (data?.motivo || '').trim();
            if (!obs) {
              this.showToast('A observação é obrigatória para cancelar o chamado.', 'danger');
              return false;
            }
            this.chamadoService.atualizarStatus(this.chamado!.id, 'cancelado', obs);
            this.showToast('Chamado cancelado com sucesso!', 'danger');
            this.navCtrl.back();
            return true;
          }
        }
      ]
    });

    await alert.present();
  }

  private async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2500,
      color,
      position: 'bottom'
    });
    toast.present();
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
      case 'concluido':    return 'success';
      case 'cancelado':    return 'danger';
      default:             return 'medium';
    }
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
}
