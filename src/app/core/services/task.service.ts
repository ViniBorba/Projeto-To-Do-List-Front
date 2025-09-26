import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface Task {
  id: number; titulo: string; descricao: string;
  dataCriacao: string; dataVencimento: string | null;
  status: 'PENDENTE'|'EM_ANDAMENTO'|'CONCLUIDA';
}
export interface TaskRequest {
  titulo: string; descricao: string;
  dataVencimento: string | null;
  status: 'PENDENTE'|'EM_ANDAMENTO'|'CONCLUIDA';
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private base = `${environment.apiBase}/tasks`;
  constructor(private http: HttpClient) {}
  list(): Observable<Task[]> { return this.http.get<Task[]>(this.base); }
  create(req: TaskRequest): Observable<Task> { return this.http.post<Task>(this.base, req); }
  update(id: number, req: TaskRequest): Observable<Task> { return this.http.put<Task>(`${this.base}/${id}`, req); }
  remove(id: number) { return this.http.delete(`${this.base}/${id}`); }
  done(id: number): Observable<Task> { return this.http.patch<Task>(`${this.base}/${id}/done`, {}); }
}
