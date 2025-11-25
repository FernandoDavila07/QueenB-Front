import { Routes } from '@angular/router';

// Páginas principais
import { LoginComponent } from './pages/login/login.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';

// A "Moldura" (Pai)
import { HomeComponent } from './pages/home/home.component'; 

// As "Telas" (Filhos)
import { HomepageComponent } from './pages/homepage/homepage.component'; // A que você criou
import { GerRotasComponent } from './pages/ger-rotas/ger-rotas.component';
import { AeroportosComponent } from './pages/aeroportos/aeroportos.component'; // 1. IMPORTE O COMPONENTE

import { PerfilComponent } from './pages/perfil/perfil.component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'cadastro', component: CadastroComponent },
    
    // ROTA "PAI" (A MOLDURA)
    { 
      path: 'home', 
      component: HomeComponent, // Carrega a sidebar e o <router-outlet>
      children: [
        // Rota filha padrão (quando a URL for só /home)
        { path: '', component: HomepageComponent }, 
        
        // Rota filha (quando a URL for /home/rotas)
        { path: 'rotas', component: GerRotasComponent },

        { path: 'aeroportos', component: AeroportosComponent },
        

        { path: 'perfil', component: PerfilComponent }
      ]
    },
    
    // Redirecionamento padrão (continua mandando para o login)
    { path: '', redirectTo: 'login', pathMatch: 'full' }
];