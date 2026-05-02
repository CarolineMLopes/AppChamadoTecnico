import { Component } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage {
  usuario = '';
  senha = '';

  constructor(
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {}

  async entrar() {
    if (!this.usuario.trim() || !this.senha.trim()) {
      this.mostrarErro('Usuário e senha são obrigatórios.');
      return;
    }
    if (this.usuario === 'admin' && this.senha === '1234') {
      this.navCtrl.navigateRoot('/menu');
    } else {
      this.mostrarErro('Usuário ou senha incorretos.');
    }
  }

  async mostrarErro(msg: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2500,
      color: 'danger',
      position: 'bottom'
    });
    toast.present();
  }
}
