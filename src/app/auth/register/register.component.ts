import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  registerData = {
    email: '',
    password: '',
    username: '',
    phone: '',
    role: 'USER'
  };

  onRegister() {
    console.log('Registration form submitted');
  }

  formReset() {
    this.registerData = {
      email: '',
      password: '',
      username: '',
      phone: '',
      role: 'USER'
    };
  }

}
