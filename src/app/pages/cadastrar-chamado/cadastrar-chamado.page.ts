import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavController, ToastController } from '@ionic/angular';
import { ChamadoService } from '../../services/chamado.service';
import { AuthService } from '../../services/auth.service';
import { Tecnico } from '../../models/tecnico.model';

@Component({
  selector: 'app-cadastrar-chamado',
  templateUrl: './cadastrar-chamado.page.html',
  styleUrls: ['./cadastrar-chamado.page.scss'],
  standalone: false
})
export class CadastrarChamadoPage implements OnInit {
  chamadoForm: FormGroup;
  tecnicos: Tecnico[] = [];

  setores = ['Administrativo', 'Comercial', 'Financeiro', 'RH', 'TI', 'Operações', 'Marketing', 'Jurídico', 'Outro'];

  constructor(
    private fb: FormBuilder,
    private chamadoService: ChamadoService,
    private authService: AuthService,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {
    this.chamadoForm = this.fb.group({
      solicitante: ['', Validators.required],
      setor:       ['', Validators.required],
      titulo:      ['', Validators.required],
      descricao:   ['', Validators.required],
      prioridade:  ['media', Validators.required],
      tecnicoResponsavel: ['', Validators.required],
      observacao:  ['']
    });
  }

  ngOnInit() {
    this.tecnicos = this.chamadoService.getTecnicos().filter(t => t.situacao === 'ativo');
    
    // Pré-preenche solicitante com o nome do usuário logado
    const nome = this.authService.getNome();
    if (nome) {
      this.chamadoForm.patchValue({ solicitante: nome });
    }
  }

  get f() {
    return this.chamadoForm.controls;
  }

  async salvar() {
    if (this.chamadoForm.invalid) {
      this.chamadoForm.markAllAsTouched();
      return;
    }

    this.chamadoService.adicionarChamado({
      ...this.chamadoForm.value,
      status: 'aberto'
    });

    const toast = await this.toastCtrl.create({
      message: 'Chamado aberto com sucesso!',
      duration: 2500,
      color: 'success',
      position: 'bottom'
    });
    toast.present();

    this.navCtrl.navigateRoot('/acompanhar-chamado');
  }
}
