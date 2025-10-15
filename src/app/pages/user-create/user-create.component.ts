import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-user-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule, 
    MaterialModule
  ],
  templateUrl: './user-create.component.html',
  styleUrl: './user-create.component.css'
})
export class UserCreateComponent {
  userForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private usersService: UsersService,
    private router: Router 
  ) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required]],
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      console.log('Formulario válido:', this.userForm.value);

      this.usersService.createUser(this.userForm.value).subscribe({
        next: (newUser) => {
          console.log('Usuario creado exitosamente (simulado):', newUser);
          this.router.navigate(['/users']);
        },
        error: (err) => {
          console.error('Error al crear el usuario:', err);
        }
      });
    } else {
      console.log('El formulario no es válido');
    }
  }
}