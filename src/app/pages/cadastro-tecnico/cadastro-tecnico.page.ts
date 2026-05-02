import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavController, ToastController } from '@ionic/angular';
import { ChamadoService } from '../../services/chamado.service';

@Component({
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
  standalone: false
})
export class CadastroTecnicoPage {
  tecnicoForm: FormGroup;

  especialidades = ['Hardware', 'Software', 'Redes', 'Infraestrutura', 'Suporte Geral'];

  constructor(
    private fb: FormBuilder,
    private chamadoService: ChamadoService,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {
    this.tecnicoForm = this.fb.group({
      nome: ['', Validators.required],
      especialidade: ['', Validators.required],
      contato: ['', Validators.required],
      situacao: ['ativo', Validators.required]
    });
  }

  get f() {
    return this.tecnicoForm.controls;
  }

  async salvar() {
    if (this.tecnicoForm.valid) {
      this.chamadoService.adicionarTecnico(this.tecnicoForm.value);
      const toast = await this.toastCtrl.create({
        message: 'Técnico cadastrado com sucesso!',
        duration: 2000,
        color: 'success',
        position: 'bottom'
      });
      toast.present();
      this.navCtrl.back();
    } else {
      this.tecnicoForm.markAllAsTouched();
    }
  }
}
