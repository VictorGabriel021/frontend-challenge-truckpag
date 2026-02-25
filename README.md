```markdown
# 🎬 Frontend Challenge - TruckPag

Projeto desenvolvido como parte do processo seletivo para a posição de **Desenvolvedor Front-End** na TruckPag.

O objetivo foi construir uma aplicação web para listagem de filmes com funcionalidades de favoritar, marcar como assistido e adicionar notas com avaliação (rating), aplicando boas práticas de arquitetura, testes e organização de código.

# 🚀 Tecnologias Utilizadas

- **React + TypeScript**
- **Vite**
- **Zustand** (gerenciamento de estado)
- **Axios** (infra de requisições HTTP)
- **tanstack/react-query**
- **Styled-components**
- **Material UI**
- **typescript-toastify**
- **Vitest + Testing Library** (testes unitários)
- **i18next** (internacionalização)

---

# 🏗️ Arquitetura Utilizada - MVVM

O projeto foi estruturado seguindo o padrão **MVVM (Model-View-ViewModel)** para separar responsabilidades e melhorar a escalabilidade.

## 📂 Estrutura de Pastas

```

src/
├── app/
│   └── movie/
│       ├── components/
│       │   ├── MovieCard/
│       │   └── MovieFilters/
│       │
│       ├── hooks/
│       │   ├── useMovieFilter.ts
│       │   └── useMovies.ts
│       │
│       ├── movie.css.ts
│       ├── movie.model.ts
│       ├── movie.type.ts
│       ├── movie.view.tsx
│       └── page.tsx
│
├── components/
│   ├── layout/
│   └── ui/
│
├── i18n/ (internacionalização)
│
├── infrastructure/
│   └── (camada reservada para abstrações HTTP, repositórios, etc.)
│
├── lib/
│   └── toasty.ts
│
├── providers/
│   ├── QueryProvider.tsx
│   └── ThemeProvider.tsx
│
├── services/
│   └── ghibliService.ts
│
├── stores/
│   ├── i18n.store.ts
│   └── theme.store.ts
│
├── test/
│   └── (estrutura preparada para testes)
│
└── themes/
    └── (configuração de cores e design system)

```

# ⭐ Funcionalidades Implementadas

- Listagem de filmes
- Busca por título e sinopse com destaque de texto
- Filtros dinâmicos
- Favoritar filmes
- Marcar como assistido
- Adicionar, editar e excluir notas com avaliação (1 a 5 estrelas)
- Persistência local com Zustand
- Toasts de feedback para ações do usuário
- Modal para criação, edição e exclusão de notas

---

# 🧪 Testes Unitários

Foi implementado um teste unitário para a funcionalidade **toggleFavorite** na store de filmes.

## 📂 Local dos testes

```

src/tests/movie/store/useMovieStore.test.ts

````

## ▶️ Executar os testes

```bash
npm install
npm run test
````

# 🔥 Decisões Técnicas Importantes

## 1️⃣ Zustand como ViewModel

Zustand foi escolhido por:

* API simples
* Menos boilerplate que Redux
* Performance superior

## 2️⃣ Separação do Axios em Infra

Criado um client HTTP centralizado para:

* Evitar duplicação de código
* Facilitar interceptors e mocks
* Melhor organização de serviços

## 3️⃣ MVVM no Frontend

MVVM foi adotado para:

* Separar UI da lógica de negócio
* Facilitar testes
* Melhor escalabilidade

## 4️⃣ Modais para CRUD de Notas

Uso de modais para:

* Criar nota
* Editar nota
* Confirmar exclusão

Motivo: melhorar UX e evitar navegação desnecessária.

## 5️⃣ Rating obrigatório (1 a 5)

Validação implementada para impedir nota sem avaliação, garantindo consistência de dados.

---

# 🎨 UI/UX Melhorias

* Títulos dinâmicos (Criar Nota / Editar Nota)
* Modal de confirmação para exclusão
* Destaque de texto na busca
* Grid responsivo de cards

---

# 📦 Como Executar o Projeto

```bash
# Instalar dependências
npm install

# Rodar projeto
npm run dev

# Rodar testes
npm run test
```

---

# 📝 Considerações Finais

Este projeto foi desenvolvido com foco em:

* Código limpo
* Escalabilidade
* Separação de responsabilidades
* Testabilidade
* Boas práticas de arquitetura

Caso tivesse mais tempo, adicionaria:

* Testes E2E com Cypress
* CI/CD com GitHub Actions
* Storybook para componentes
* Docker para execução do projeto

---

# 👤 Autor

**Victor Gabriel**

* GitHub: [https://github.com/VictorGabriel021](https://github.com/VictorGabriel021)
* LinkedIn: [https://www.linkedin.com/in/victor-gabriel021/](https://www.linkedin.com/in/victor-gabriel021/)

---

Obrigado pela oportunidade 🚀

```
```
