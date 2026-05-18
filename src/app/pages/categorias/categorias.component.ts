import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CategoriasService, Categoria } from '../../services/categorias.service';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [RouterLink, CommonModule, ConfirmModalComponent],
  templateUrl: './categorias.component.html',
  styleUrl: './categorias.component.css'
})
export class CategoriasComponent implements OnInit {
  categorias: Categoria[] = [];
  showDeleteModal = false;
  itemToDelete: number | null = null;

  constructor(private categoriasService: CategoriasService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.categorias = this.categoriasService.getCategorias();
  }

  confirmDelete(id: number) {
    this.itemToDelete = id;
    this.showDeleteModal = true;
  }

  executeDelete() {
    if (this.itemToDelete !== null) {
      this.categoriasService.softDeleteCategoria(this.itemToDelete);
      this.loadData();
    }
    this.showDeleteModal = false;
    this.itemToDelete = null;
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.itemToDelete = null;
  }
}
