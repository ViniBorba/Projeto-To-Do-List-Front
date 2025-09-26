// src/app/state/task.store.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task, TaskService, TaskRequest } from '../core/services/task.service';

interface State {
  loading: boolean;
  filter: { status?: Task['status']; search?: string };
  tasks: Task[];
}

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private readonly _state = new BehaviorSubject<State>({
    loading: false,
    filter: {},
    tasks: []
  });

  // Exposto para o DashboardComponent (mesmo shape que você usa)
  vm$: Observable<{ loading: boolean; filter: any; tasks: Task[] }> = this._state.asObservable();

  // ✅ Injeta o service (isto resolve "Property 'svc' does not exist")
  constructor(private svc: TaskService) {}

  // Snapshot atual do estado
  private get state(): State {
    return this._state.getValue();
  }

  /**
   * ✅ Atualizador de estado:
   * - Aceita objeto parcial (faz merge com estado atual)
   * - OU função (prev => next), igual você tentou usar
   * Isso resolve "Property 'setState' does not exist" (pois agora existe aqui)
   */
  private setState(next: Partial<State> | ((prev: State) => State)): void {
    if (typeof next === 'function') {
      const updater = next as (prev: State) => State;
      this._state.next(updater(this.state));
    } else {
      this._state.next({ ...this.state, ...next });
    }
  }

  /** Carrega a lista */
  load(): void {
    this.setState({ loading: true });
    this.svc.list().subscribe({
      next: (tasks: Task[]) => this.setState({ loading: false, tasks }),
      error: () => this.setState({ loading: false })
    });
  }

  /** Define filtros (status/search) */
  setFilter(filter: Partial<State['filter']>): void {
    this.setState({ filter: { ...this.state.filter, ...filter } });
  }

  /** Cria tarefa e adiciona na lista */
  create(req: TaskRequest): void {
    this.setState({ loading: true });
    this.svc.create(req).subscribe({
      next: (task: Task) =>
        this.setState({ loading: false, tasks: [...this.state.tasks, task] }),
      error: () => this.setState({ loading: false })
    });
  }

  /** ✅ Concluir tarefa (PATCH) e atualizar item */
  done(id: number): void {
    this.setState({ loading: true });
    this.svc.done(id).subscribe({
      next: (updated: Task) => {
        this.setState(prev => ({
          ...prev,
          loading: false,
          tasks: prev.tasks.map((t: Task) => (t.id === updated.id ? updated : t))
        }));
      },
      error: () => this.setState({ loading: false })
    });
  }

  /** Remover tarefa */
  remove(id: number): void {
    this.setState({ loading: true });
    this.svc.remove(id).subscribe({
      next: () =>
        this.setState({
          loading: false,
          tasks: this.state.tasks.filter((t: Task) => t.id !== id)
        }),
      error: () => this.setState({ loading: false })
    });
  }
}
