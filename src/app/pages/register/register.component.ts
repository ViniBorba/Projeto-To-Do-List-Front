import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  form!: FormGroup;                // apenas declara
  loading = false; 
  msg = ''; 
  error = '';

  constructor(private fb: FormBuilder, private auth: AuthService) {
    // inicializa aqui
    this.form = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(3)]],
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true; this.error = '';
    const { username, password } = this.form.value as any;
    this.auth.register(username, password).subscribe({
      next: _ => { this.loading = false; this.msg = 'Conta criada! Faça login.'; },
      error: _ => { this.loading = false; this.error = 'Usuário já existe'; }
    });
  }
}
