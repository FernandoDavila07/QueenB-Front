import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Aeroporto } from '../../interfaces/aeroporto.model';
import { NovoAeroportoModalComponent } from '../../components/novo-aeroporto-modal/novo-aeroporto-modal.component';
import { AeroportoDetailsModalComponent } from '../../components/aeroporto-details-modal/aeroporto-details-modal.component';

@Component({
  selector: 'app-aeroportos',
  standalone: true,
  imports: [CommonModule, NovoAeroportoModalComponent, AeroportoDetailsModalComponent],
  templateUrl: './aeroportos.component.html',
  styleUrl: './aeroportos.component.css'
})
export class AeroportosComponent {

  // Controle dos Modais
  isModalOpen = false;
  isDetailsModalOpen = false;
  
  aeroportoParaEditar: Aeroporto | null = null;
  aeroportoParaDetalhes: Aeroporto | null = null;

  // Mock de Dados
  aeroportos: Aeroporto[] = [
    { id: '1', codigoIata: 'GRU', nome: 'Aeroporto Internacional de Guarulhos', cidade: 'Guarulhos', pais: 'Brasil', latitude: -23.4356, longitude: -46.4731, dataCriacao: '10/01/2024' },
    { id: '2', codigoIata: 'JFK', nome: 'John F. Kennedy International', cidade: 'Nova York', pais: 'EUA', latitude: 40.6413, longitude: -73.7781, dataCriacao: '15/02/2024' },
    { id: '3', codigoIata: 'LHR', nome: 'Heathrow Airport', cidade: 'Londres', pais: 'Reino Unido', latitude: 51.4700, longitude: -0.4543, dataCriacao: '20/03/2024' },
  ];

  constructor() { }

  // --- Lógica de Criação/Edição ---
  toggleModal(open: boolean): void {
    this.isModalOpen = open;
    if (!open) {
      this.aeroportoParaEditar = null;
    }
  }

  abrirModalEditar(aeroporto: Aeroporto): void {
    this.aeroportoParaEditar = aeroporto;
    this.isModalOpen = true;
  }

  salvarAeroporto(dados: Aeroporto): void {
    if (this.aeroportoParaEditar && this.aeroportoParaEditar.id) {
      // Edição
      const index = this.aeroportos.findIndex(a => a.id === this.aeroportoParaEditar!.id);
      if (index !== -1) {
        this.aeroportos[index] = { ...this.aeroportoParaEditar, ...dados };
      }
    } else {
      // Criação
      dados.id = (this.aeroportos.length + 1).toString();
      dados.dataCriacao = new Date().toLocaleDateString('pt-BR');
      this.aeroportos.push(dados);
    }
    this.toggleModal(false);
  }

  // --- Lógica de Detalhes ---
  abrirModalDetalhes(aeroporto: Aeroporto): void {
    this.aeroportoParaDetalhes = aeroporto;
    this.isDetailsModalOpen = true;
  }

  fecharModalDetalhes(): void {
    this.isDetailsModalOpen = false;
    this.aeroportoParaDetalhes = null;
  }
}