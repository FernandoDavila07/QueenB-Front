import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { NovaRotaModalComponent } from '../../components/nova-rota-modal/nova-rota-modal.component';
// 1. IMPORTE O NOVO MODAL
import { RotaDetailsModalComponent } from '../../components/rota-details-modal/rota-details-modal.component';
import { Rota } from '../../interfaces/rota.model';

@Component({
  selector: 'app-ger-rotas',
  standalone: true,
  // 2. ADICIONE O NOVO MODAL AOS IMPORTS
  imports: [CommonModule, NovaRotaModalComponent, RotaDetailsModalComponent], 
  templateUrl: './ger-rotas.component.html',
  styleUrl: './ger-rotas.component.css'
})
export class GerRotasComponent {

  // Lógica do Modal de Edição/Criação
  isModalOpen = false;
  rotaParaEditar: Rota | null = null;

  // 3. (NOVO) Lógica do Modal de Detalhes
  isDetailsModalOpen = false;
  rotaParaDetalhes: Rota | null = null;

  // 4. (ATUALIZADO) Adicionei os dados que faltavam
  rotas: Rota[] = [
    { id: '001', origem: 'Guarulhos', destino: 'Congonhas', distancia: '150km', tempoEstimado: '1:52min', status: 'Ativo', dataCriacao: '11/11/2025' },
    { id: '002', origem: 'Galeão', destino: 'Campo de Marte', distancia: '450km', tempoEstimado: '3:30min', status: 'Ativo', dataCriacao: '10/11/2025' },
    { id: '003', origem: 'Ilhéus', destino: 'Santa Genoveva', distancia: '1200km', tempoEstimado: '8:15min', status: 'Inativo', dataCriacao: '09/11/2025' },
  ];

  constructor() { }

  // --- Funções do Modal de Edição/Criação ---
  toggleModal(open: boolean): void {
    this.isModalOpen = open;
    if (!open) {
      this.rotaParaEditar = null;
    }
  }

  abrirModalParaEditar(rota: Rota): void {
    this.rotaParaEditar = rota;
    this.isModalOpen = true;
  }

  salvarRota(dadosRota: Rota): void {
    if (this.rotaParaEditar && this.rotaParaEditar.id) {
      const index = this.rotas.findIndex(r => r.id === this.rotaParaEditar!.id);
      if (index !== -1) {
        this.rotas[index] = { ...this.rotaParaEditar, ...dadosRota };
      }
    } else {
      dadosRota.id = (this.rotas.length + 1).toString().padStart(3, '0');
      dadosRota.dataCriacao = new Date().toLocaleDateString('pt-BR'); // Data de hoje
      this.rotas.push(dadosRota);
    }
    this.toggleModal(false);
  }

  // 5. (NOVO) Funções para o Modal de Detalhes
  abrirModalDetalhes(rota: Rota): void {
    this.rotaParaDetalhes = rota;
    this.isDetailsModalOpen = true;
  }

  fecharModalDetalhes(): void {
    this.isDetailsModalOpen = false;
    this.rotaParaDetalhes = null;
  }

}