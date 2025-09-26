import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';
import { TaskStore } from '../../state/task.store';
import { AuthService } from '../../core/services/auth.service';
import { Task } from '../../core/services/task.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  vm$!: Observable<{ loading: boolean; filter: any; tasks: Task[] }>;
  form!: FormGroup;

  constructor(private store: TaskStore, private fb: FormBuilder, public auth: AuthService) {}

  ngOnInit(): void {
    this.vm$ = this.store.vm$;
    this.form = this.fb.group({
      titulo: [''],
      descricao: [''],
      dataVencimento: [''],
      status: ['PENDENTE']
    });
    this.store.load();
  }

  filterStatus(s: string){ this.store.setFilter({ status: s as any }); }
  search(q: string){ this.store.setFilter({ search: q }); }

  create(){
    const v = this.form.value as any;
    this.store.create({
      titulo: v.titulo,
      descricao: v.descricao,
      dataVencimento: v.dataVencimento || null,
      status: v.status
    });
    this.form.reset({ status: 'PENDENTE' });
  }

  done(id:number){ this.store.done(id); }
  delete(id:number){ this.store.remove(id); }
}