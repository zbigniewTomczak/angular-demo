import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-forms-demo',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './forms-demo.component.html',
  styleUrl: './forms-demo.component.scss'
})
export class FormsDemoComponent {
  // Template-driven form data (using regular properties for ngModel)
  templateFormData = {
    name: '',
    email: '',
    age: ''
  };

  // Reactive form
  reactiveForm: FormGroup;
  submittedData = signal<any>(null);

  constructor(private fb: FormBuilder) {
    this.reactiveForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      age: ['', [Validators.required, Validators.min(18)]],
      country: ['', Validators.required]
    });
  }

  onSubmitTemplateForm() {
    console.log('Template Form Data:', this.templateFormData);
    alert('Template form submitted! Check console.');
  }

  onSubmitReactiveForm() {
    if (this.reactiveForm.valid) {
      this.submittedData.set(this.reactiveForm.value);
      console.log('Reactive Form Data:', this.reactiveForm.value);
    } else {
      alert('Please fill all required fields correctly!');
    }
  }

  get formControls() {
    return this.reactiveForm.controls;
  }
}

