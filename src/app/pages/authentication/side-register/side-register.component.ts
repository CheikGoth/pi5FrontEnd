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
import {SharedServiceService as SharedService} from 'src/app/services/shared-service.service';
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
    name: new FormControl(null, [Validators.required, Validators.minLength(5)]),
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.minLength(6)]),
  });

  constructor(private router: Router, private authservice: AuthService, private sharedService: SharedService) {}
  
  // Form controls getter for easy access
  get f() {
    return this.SigGroup.controls;
  }

  // Submit function
  submit() {
    const email = this.SigGroup.value.email;
    if (this.SigGroup.valid) {
      if (email) {
        this.sharedService.setEmail(email); // Only set email if it exists
        console.log('Email shared:',this.sharedService.getEmail());
      } else {
        console.error('Email is null or undefined');
      }
      const data: SignupDTO = {
        name: this.SigGroup.value.name!,
        email: this.SigGroup.value.email!,
        password: this.SigGroup.value.password!,
      };

      this.authservice.signup(data).subscribe({
        next: (response) => {
        alert('Signup successful!'+ response);
          // Navigate to another route or show success message
          this.router.navigate(['/authentication/opt']); // Replace with your desired route
        },

        error: (err) => {
          alert('Signup failed.'+ err);
        },
      });
    } else {
      console.error('Form is invalid.');
    }
  }
}
