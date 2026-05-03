import { Pipe, PipeTransform } from '@angular/core';
import { Chamado } from '../models/chamado.model';

@Pipe({ name: 'statusCount', standalone: false })
export class StatusCountPipe implements PipeTransform {
  transform(chamados: Chamado[], status: string): number {
    return chamados.filter(c => c.status === status).length;
  }
}
