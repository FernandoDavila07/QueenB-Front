import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importe CommonModule
import { FormsModule } from '@angular/forms'; // Importe FormsModule

// Importe o Leaflet e o D3
import * as L from 'leaflet';
import * as d3 from 'd3';

@Component({
  selector: 'app-homepage',
  standalone: true,
  // Adicione CommonModule e FormsModule
  imports: [CommonModule, FormsModule], 
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css'
})
export class HomepageComponent implements AfterViewInit {

  // Variáveis do Dropdown
  isDropdownOpen: boolean = false;
  filterOptions: string[] = ['Menor Custo', 'Menor Tempo', 'Menos Conexões'];
  selectedFilter: string = 'Menor Custo';

  // Variável do Mapa
  private map: any;

  constructor() { }

  ngAfterViewInit(): void {
    this.initMap();
  }

  // Função que cria o mapa
  private initMap(): void {
    this.map = L.map('map', { 
      center: [-23.5505, -46.6333], // Coordenadas de São Paulo
      zoom: 13 
    });

    const tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      minZoom: 3,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    });

    tiles.addTo(this.map);

    L.marker([-23.5505, -46.6333]).addTo(this.map)
      .bindPopup("Estação da Luz")
      .openPopup();
      
    // Correção do bug do mapa "quebrado"
    setTimeout(() => {
      this.map.invalidateSize();
    }, 100);
  }

  // Funções do Dropdown
  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  selectFilter(option: string): void {
    this.selectedFilter = option;
    this.isDropdownOpen = false; 
  }
}