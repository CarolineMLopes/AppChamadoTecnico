import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavController, ToastController } from '@ionic/angular';
import { ChamadoService } from '../../services/chamado.service';
import { Tecnico } from '../../models/tecnico.model';

@Component({
  selector: 'app-novo-chamado',
  templateUrl: './novo-chamado.page.html',
  styleUrls: ['./novo-chamado.page.scss'],
  standalone: false
})
export class NovoChamadoPage implements OnInit {
  chamadoForm: FormGroup;
  tecnicos: Tecnico[] = [];

  constructor(
    private fb: FormBuilder,
    private chamadoService: ChamadoService,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {
    this.chamadoForm = this.fb.group({
      solicitante: ['', Validators.required],
      setor: ['', Validators.required],
      titulo: ['', Validators.required],
      descricao: ['', Validators.required],
      prioridade: ['media', Validators.required],
      tecnicoResponsavel: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.tecnicos = this.chamadoService.getTecnicos().filter(t => t.situacao === 'ativo');
  }

  get f() {
    return this.chamadoForm.controls;
  }

  async salvar() {
    if (this.chamadoForm.valid) {
      this.chamadoService.adicionarChamado(this.chamadoForm.value);

      const toast = await this.toastCtrl.create({
        message: 'Chamado criado com sucesso!',
        duration: 2000,
        color: 'success',
        position: 'bottom'
      });
      toast.present();
      this.navCtrl.back();
    } else {
      this.chamadoForm.markAllAsTouched();
    }
  }
}
