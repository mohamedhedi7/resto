import { Component, OnInit } from '@angular/core';
import { ReclamationService } from '../../services/reclamation.service';
import { NgFor, NgIf, DatePipe, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-reclamations',
  imports: [NgFor, NgIf, DatePipe, FormsModule, SlicePipe],
  templateUrl: './admin-reclamations.component.html',
  styleUrl: './admin-reclamations.component.css'
})
export class AdminReclamationsComponent implements OnInit {
  reclamations: any[] = [];

  constructor(private reclamationService: ReclamationService) {}

  ngOnInit(): void {
    this.loadReclamations();
  }

  loadReclamations() {
    this.reclamationService.getAllReclamations().subscribe({
      next: (data) => {
        this.reclamations = data.reclamations;
      },
      error: (error) => {
        console.error('Erreur:', error);
      }
    });
  }

  updateStatus(id: string, status: string) {
    this.reclamationService.updateReclamationStatus(id, status).subscribe({
      next: (response) => {
        console.log(response.msg);
        this.loadReclamations(); // Refresh
      },
      error: (error) => {
        console.error('Erreur:', error);
      }
    });
  }

  deleteReclamation(id: string) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette réclamation ?')) {
      this.reclamationService.deleteReclamation(id).subscribe({
        next: (response) => {
          console.log(response.msg);
          this.loadReclamations(); // Refresh
        },
        error: (error) => {
          console.error('Erreur:', error);
        }
      });
    }
  }

  getStatusBadgeClass(status: string): string {
    switch(status) {
      case 'pending': return 'badge bg-warning';
      case 'in-progress': return 'badge bg-info';
      case 'resolved': return 'badge bg-success';
      default: return 'badge bg-secondary';
    }
  }

  getStatusText(status: string): string {
    switch(status) {
      case 'pending': return 'En attente';
      case 'in-progress': return 'En cours';
      case 'resolved': return 'Résolue';
      default: return status;
    }
  }
}