import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ConfirmModalComponent } from "../../../shared/components/confirm-modal/confirm-modal.component";

@Component({
  selector: 'app-categoria-form',
  standalone: true,
  imports: [RouterLink, CommonModule, ConfirmModalComponent],
  templateUrl: './categoria-form.component.html',
  styleUrl: './categoria-form.component.css'
})
export class CategoriaFormComponent implements OnInit {
  isEdit = false;
  showConfirmModal = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEdit = true;
      }
    });
  }

  saveChanges() {
    if (this.isEdit) {
      this.showConfirmModal = true;
    } else {
      this.executeSave();
    }
  }

  executeSave() {
    this.showConfirmModal = false;
    this.router.navigate(['/categorias']);
  }

  cancelSave() {
    this.showConfirmModal = false;
  }
}
