import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, ToastController } from '@ionic/angular';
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
