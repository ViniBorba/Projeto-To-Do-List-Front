# 📌 ToDo App – Frontend (Angular 16)

Este é o **frontend** da aplicação de gerenciamento de tarefas.  
Desenvolvido em **Angular 16 + RxJS + SCSS**, ele consome a API REST do backend (Spring Boot).

---

## 🚀 Tecnologias
- [Angular 16](https://angular.io/)
- [RxJS](https://rxjs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Angular Forms / Reactive Forms](https://angular.io/guide/reactive-forms)
- [Angular Router](https://angular.io/guide/router)
- [HttpClient](https://angular.io/guide/http)

---

## 📦 Estrutura
```
frontend/
 ├── src/
 │   ├── app/
 │   │   ├── core/              # Serviços principais (auth, interceptors)
 │   │   ├── pages/             # Páginas (login, register, dashboard)
 │   │   ├── state/             # Store de tarefas
 │   │   └── app.module.ts      # Módulo principal
 │   ├── environments/          # Configurações de ambiente
 │   └── index.html
 ├── angular.json
 ├── package.json
 └── tsconfig.json
```

---

## ⚙️ Pré-requisitos
- Node.js `>=18`
- npm `>=9`
- Angular CLI `16.x`

Verifique versões:
```bash
node -v
npm -v
ng version
```

---

## 🔧 Instalação
Na raiz do frontend:
```bash
npm install
```

---

## ▶️ Executar em modo desenvolvimento
```bash
npm start
```

Abra [http://localhost:4200](http://localhost:4200) no navegador.

---

## 🛠️ Build para produção
```bash
npm run build
```
Saída gerada em `dist/`.

---

## 🔑 Autenticação
O frontend utiliza **JWT** armazenado no `localStorage` e enviado via **Authorization: Bearer** automaticamente pelo **interceptor** (`jwt.interceptor.ts`).

---

## 🌍 Variáveis de ambiente
Configurações em `src/environments/`:

- **environment.ts** (desenvolvimento)
- **environment.prod.ts** (produção)

Exemplo:
```ts
export const environment = {
  production: false,
  apiBase: 'http://localhost:8080/api'
};
```

---

## 📋 Funcionalidades
- Cadastro de usuário
- Login e logout
- Criar tarefa
- Listar tarefas
- Concluir tarefa
- Deletar tarefa
- (Opcional) Editar status da tarefa

---

## 🧪 Testes
```bash
ng test
```

---

## 📜 Licença
MIT
