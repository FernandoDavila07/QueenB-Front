import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // Para o link "Entrar"
import { FormsModule } from '@angular/forms'; // Para os inputs

@Component({
  selector: 'app-cadastro',
  standalone: true,
  // Importe o CommonModule, FormsModule e RouterLink
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.css'
})
export class CadastroComponent {
  // Variáveis para o formulário
  username = '';
  email = '';
  password = '';
  confirmPassword = '';

  // Variáveis para os ícones de olho
  passwordVisible: boolean = false;
  confirmPasswordVisible: boolean = false;

  onSubmit() {
    console.log('Form data:', this.username, this.email, this.password);
    // TO-DO: Chamar serviço de cadastro
  }

  // Funções para alternar a visibilidade
  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  toggleConfirmPasswordVisibility(): void {
    this.confirmPasswordVisible = !this.confirmPasswordVisible;
  }
}