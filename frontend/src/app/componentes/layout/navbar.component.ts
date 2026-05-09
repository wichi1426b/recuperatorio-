import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-brand">
          <span class="logo"></span>
          <span class="brand-text">Pasanaku Manager</span>
        </div>
        
        <button class="menu-toggle" (click)="toggleMenu()">
          ☰
        </button>
        
        <div class="nav-links" [class.active]="menuAbierto()">
          <a routerLink="/usuarios" routerLinkActive="active">
             Usuarios
          </a>
          <a routerLink="/grupos" routerLinkActive="active">
             Grupos
          </a>
          <a routerLink="/deudores" routerLinkActive="active">
             Deudores
          </a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1rem 0;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    
    .nav-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .nav-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.5rem;
      font-weight: bold;
    }
    
    .logo {
      font-size: 2rem;
    }
    
    .brand-text {
      background: linear-gradient(135deg, #fff 0%, #e0e0e0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .menu-toggle {
      display: none;
      background: none;
      border: none;
      color: white;
      font-size: 1.5rem;
      cursor: pointer;
    }
    
    .nav-links {
      display: flex;
      gap: 1.5rem;
    }
    
    .nav-links a {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 8px;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .nav-links a:hover {
      background: rgba(255,255,255,0.2);
      transform: translateY(-2px);
    }
    
    .nav-links a.active {
      background: rgba(255,255,255,0.3);
      font-weight: bold;
    }
    
    @media (max-width: 768px) {
      .menu-toggle {
        display: block;
      }
      
      .nav-links {
        display: none;
        position: absolute;
        top: 70px;
        left: 0;
        right: 0;
        flex-direction: column;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 1rem;
        gap: 0.5rem;
      }
      
      .nav-links.active {
        display: flex;
      }
      
      .nav-links a {
        padding: 0.75rem 1rem;
      }
    }
  `]
})
export class NavbarComponent {
  menuAbierto = signal(false);
  
  toggleMenu(): void {
    this.menuAbierto.update(valor => !valor);
  }
}