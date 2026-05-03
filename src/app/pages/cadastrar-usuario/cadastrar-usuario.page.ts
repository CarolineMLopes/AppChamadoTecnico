import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavController, ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cadastrar-usuario',
  templateUrl: './cadastrar-usuario.page.html',
  styleUrls: ['./cadastrar-usuario.page.scss'],
  standalone: false
})
export class CadastrarUsuarioPage {
  usuarioForm: FormGroup;

  departamentos = [
    'Administração',
    'RH',
    'Financeiro',
    'TI',
    'Comercial',
    'Marketing',
    'Operações',
    'Jurídico',
    'Logística',
    'Outro'
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {
    this.usuarioForm = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', Validators.required],
      departamento: ['', Validators.required],
      usuario: ['', Validators.required],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      confirmacaoSenha: ['', Validators.required]
    });
  }

  get f() {
    return this.usuarioForm.controls;
  }

  get senhasDiferentes(): boolean {
    return this.f['senha'].value !== this.f['confirmacaoSenha'].value;
  }

  async salvar() {
    if (this.usuarioForm.invalid) {
      this.usuarioForm.markAllAsTouched();
      return;
    }
    if (this.senhasDiferentes) {
      this.mostrarMensagem('As senhas não coincidem.', 'danger');
      return;
    }
    const { nome, email, telefone, departamento, usuario, senha } = this.usuarioForm.value;
    const sucesso = this.authService.cadastrarUsuario({ nome, email, telefone, departamento, usuario, senha });
    if (sucesso) {
      await this.mostrarMensagem('Conta criada com sucesso! Faça o login.', 'success');
      this.navCtrl.navigateBack('/login');
    } else {
      this.mostrarMensagem('Este nome de usuário já está em uso. Tente outro.', 'danger');
    }
  }

  async mostrarMensagem(msg: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2500,
      color,
      position: 'bottom'
    });
    toast.present();
  }
}
