import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {
  FormGroup,
  FormControl,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';

import {SharedServiceService as  SharedService } from 'src/app/services/shared-service.service';
import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MaterialModule } from 'src/app/material.module';

@Component({
  selector: 'app-opt-verification',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    RouterModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './opt-verification.component.html',
  styleUrls: ['./opt-verification.component.scss'],
})
export class OptVerificationComponent implements OnInit {
  email: string | null = null; // Local variable to hold the received email
  protected readonly value = signal(''); // Signal for the input value
   a:any ;
  constructor(private sharedService: SharedService) {}

  // Lifecycle hook to handle subscriptions
  ngOnInit(): void {
    // Subscribe to the shared email
    a:this.sharedService. getEmail();
    console.log("this is "+this.sharedService. getEmail())
  }

  // Handle input change and limit to 6 digits
  protected onInput(event: Event): void {
    const input = (event.target as HTMLInputElement).value;

    // Limit the input to a maximum of 6 digits
    if (input.length <= 6) {
      this.value.set(input);
    } else {
      // If input exceeds 6 digits, truncate it
      (event.target as HTMLInputElement).value = input.slice(0, 6);
    }
  }
}
