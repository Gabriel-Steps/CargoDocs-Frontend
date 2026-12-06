import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InputComponent } from '../../components/input-component/input-component';
import { ButtonComponent } from '../../components/button-component/button-component';
import { AuthService } from '../../services/auth/auth-service';

@Component({
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent],
  selector: 'app-login-page',
  styleUrl: './login-page.scss',
  templateUrl: './login-page.html',
})
export class LoginPage {

  constructor(private router: Router) { }

  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);

  loginForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  private onSubmit(): void{
    if (this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }
    const credential = this.loginForm.getRawValue();

    this.authService.onLogin(credential).subscribe({
      next: (response) => {
        if(response.status && response.data){
          alert(`Seja bem-vindo ${response.data.name}`);
        }
      },
      error: (error) => {
        if(error.status === 401){
          alert("E-mail ou senha incorretos")
        }
      }
    })
  }
}
