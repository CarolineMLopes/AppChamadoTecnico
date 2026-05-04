import { Component } from '@angular/core';
import { AlertController, NavController } from '@ionic/angular';
import { ChamadoService } from '../../services/chamado.service';
import { Tecnico } from '../../models/tecnico.model';

@Component({
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
  standalone: false
})
export class ListaTecnicosPage {
  tecnicos: Tecnico[] = [];

  constructor(
    private chamadoService: ChamadoService,
    private alertCtrl: AlertController,
    private navCtrl: NavController
  ) {}

  ionViewWillEnter() {
    this.tecnicos = this.chamadoService.getTecnicos();
  }

  novoCadastro() {
    this.navCtrl.navigateForward('/cadastro-tecnico');
  }

  getSituacaoCount(situacao: Tecnico['situacao']): number {
    return this.tecnicos.filter(tecnico => tecnico.situacao === situacao).length;
  }

  async excluir(id: string) {
    const alert = await this.alertCtrl.create({
      header: 'Excluir Técnico',
      message: 'Deseja remover este técnico?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: () => {
            this.chamadoService.excluirTecnico(id);
            this.tecnicos = this.chamadoService.getTecnicos();
          }
        }
      ]
    });
    await alert.present();
  }
}
