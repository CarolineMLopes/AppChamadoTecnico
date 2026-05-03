import { Component } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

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
    private toastCtrl: ToastController,
    private authService: AuthService
  ) {}

  async entrar() {
    if (!this.usuario.trim() || !this.senha.trim()) {
      this.mostrarErro('Usuário e senha são obrigatórios.');
      return;
    }
    const perfil = this.authService.login(this.usuario.trim(), this.senha.trim());
    if (perfil === 'admin') {
      this.navCtrl.navigateRoot('/menu-admin');
    } else if (perfil === 'user') {
      this.navCtrl.navigateRoot('/menu-usuario');
    } else if (perfil === 'tecnico') {
      this.navCtrl.navigateRoot('/lista-chamados-tecnico');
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
