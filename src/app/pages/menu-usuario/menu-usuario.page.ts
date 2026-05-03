import { Component } from '@angular/core';
import { NavController, AlertController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-menu-usuario',
  templateUrl: './menu-usuario.page.html',
  styleUrls: ['./menu-usuario.page.scss'],
  standalone: false
})
export class MenuUsuarioPage {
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
