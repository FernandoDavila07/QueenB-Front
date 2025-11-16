import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // 1. IMPORTE O ROUTER

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  // 2. INJETE O ROUTER NO CONSTRUTOR
  constructor(private router: Router) {}

  // 3. CRIE A FUNÇÃO DE LOGOUT
  logout(): void {
    // 4. NAVEGUE PARA A PÁGINA DE LOGIN
    this.router.navigate(['/login']);
  }
}