import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MaterialModule } from '../../../material.module';
import { AuthService } from 'src/app/services/auth-service.service';
import { SignupDTO } from 'src/app/interfaces/SignupDTO';

@Component({
  selector: 'app-side-register',
  standalone: true,
  imports: [RouterModule, MaterialModule, FormsModule, ReactiveFormsModule],
  templateUrl: './side-register.component.html',
})
export class AppSideRegisterComponent {
  // Initialize the reactive form group
  SigGroup = new FormGroup({
    name: new FormControl(null, [Validators.required, Validators.minLength(6)]),
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required]),
  });

  constructor(private router: Router, private authservice: AuthService) {}

  // Form controls getter for easy access
  get f() {
    return this.SigGroup.controls;
  }

  // Submit function
  submit() {
    if (this.SigGroup.valid) {
      const data: SignupDTO = {
        name: this.SigGroup.value.name!,
        email: this.SigGroup.value.email!,
        password: this.SigGroup.value.password!,
      };

      this.authservice.signup(data).subscribe({
        next: (response) => {
          console.log('Signup successful!', response);
          // Navigate to another route or show success message
          this.router.navigate(['/success']); // Replace with your desired route
        },
        error: (err) => {
          console.error('Signup failed.', err);
        },
      });
    } else {
      console.error('Form is invalid.');
    }
  }
}
