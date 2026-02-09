import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReclamationService } from '../../services/reclamation.service';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-reclamation-form',
  imports: [FormsModule, NgIf],
  templateUrl: './reclamation-form.component.html',
  styleUrl: './reclamation-form.component.css'
})
export class ReclamationFormComponent implements OnInit {
  reclamation: any = {
    message: '',
    subject: ''
  };
  
  user: any;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(
    private reclamationService: ReclamationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const token = sessionStorage.getItem('token');
    
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    const decodedToken: any = jwtDecode(token);
    this.user = decodedToken.user;
  }

  submitReclamation() {
    if (!this.reclamation.message || !this.reclamation.subject) {
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }

    const reclamationData = {
      ...this.reclamation,
      userId: this.user._id
    };

    this.reclamationService.addReclamation(reclamationData).subscribe({
      next: (response) => {
        this.successMessage = 'Réclamation envoyée avec succès !';
        this.errorMessage = '';
        
        // Reset form
        this.reclamation = { message: '', subject: '' };
        
        // Redirection après 2 secondes
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 2000);
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de l\'envoi de la réclamation';
        this.successMessage = '';
        console.error('Erreur:', error);
      }
    });
  }
}