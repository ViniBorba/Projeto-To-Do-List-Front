// src/app/pages/login/login.component.ts
import { Component, NgZone } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  form!: FormGroup;
  loading = false; error = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private ngZone: NgZone        // << injete a Zone
  ) {
    this.form = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(3)]],
    });
  }

  ngOnInit() {
    // Se já estiver logado e cair no /login, redireciona:
    if (this.auth.isLogged()) this.router.navigate(['/dashboard']);
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true; this.error = '';

    const v = this.form.value as any;
    const username = (v.username ?? '').trim();
    const password = v.password ?? '';

    this.auth.login(username, password).subscribe({
      next: _ => {
        this.loading = false;
        // GARANTE change detection + navegação
        this.ngZone.run(() => this.router.navigate(['/dashboard']));
      },
      error: _ => {
        this.loading = false;
        this.error = 'Credenciais inválidas';
      }
    });
  }
}
