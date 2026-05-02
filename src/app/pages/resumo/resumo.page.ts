import { Component } from '@angular/core';
import { ChamadoService } from '../../services/chamado.service';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
  standalone: false
})
export class ResumoPage {
  resumo: any = {};

  constructor(private chamadoService: ChamadoService) {}

  ionViewWillEnter() {
    this.resumo = this.chamadoService.getResumo();
  }
}
