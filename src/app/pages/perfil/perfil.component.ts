import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 1. IMPORTE

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule], // 2. ADICIONE
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent {

  // 3. Variáveis para o formulário
  perfil = {
    usuario: 'carolina.pichelli',
    email: 'carolinapichellisouza@gmail.com',
    senha: '***********',
    confirmarSenha: ''
  };

  constructor() { }

  salvarPerfil() {
    console.log('Salvando perfil...', this.perfil);
    // ... (Aqui você chamaria o serviço de update) ...
  }

  fechar() {
    console.log('Fechando...');
    // (Aqui você pode navegar para a 'Tela Inicial')
    // this.router.navigate(['/home']);
  }
}