import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], 
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = '';
  password = '';

  // 1. ADICIONE ESTA VARIÁVEL
  passwordVisible: boolean = false;

  constructor(private router: Router) {}

  onSubmit() {
    console.log('Form data:', this.username, this.password);
    this.router.navigate(['/home']);
  }

  // 2. ADICIONE ESTA FUNÇÃO
  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }
}