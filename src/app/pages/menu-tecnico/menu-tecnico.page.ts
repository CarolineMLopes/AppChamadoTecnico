import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavController, AlertController, IonicModule } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-menu-tecnico',
  templateUrl: './menu-tecnico.page.html',
  styleUrls: ['./menu-tecnico.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class MenuTecnicoPage {
  nomeUsuario: string | null = null;

  constructor(
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private authService: AuthService
  ) {}

  ionViewWillEnter() {
    this.nomeUsuario = this.authService.getNome();
  }

  irPara(rota: string) {
    this.navCtrl.navigateForward(rota);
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
}
