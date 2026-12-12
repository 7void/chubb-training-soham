import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  submitted = false;

  contactData = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  submitForm(form: NgForm) {

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    console.log('Contact form details:', form.value);

    this.submitted = true;

    form.resetForm();

  }
}