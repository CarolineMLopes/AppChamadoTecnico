import { Component } from '@angular/core';
import { NavController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false
})
export class MenuPage {
  constructor(
    private navCtrl: NavController,
    private alertCtrl: AlertController
  ) {}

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
          handler: () => this.navCtrl.navigateRoot('/login')
        }
      ]
    });
    await alert.present();
  }
}
