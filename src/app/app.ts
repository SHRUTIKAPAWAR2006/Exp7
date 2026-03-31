import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule], // ✅ IMPORTANT
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  itemForm: FormGroup;
  items: any[] = [];

  constructor(private fb: FormBuilder) {
    this.itemForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  addItem() {
    if (this.itemForm.valid) {
      this.items.push(this.itemForm.value);
      this.itemForm.reset();
    }
  }
}