# Guia de Padrões de Código para o Bolão Os Mafiosos Frontend

Este documento resume os principais padrões de arquitetura, ferramentas e convenções utilizadas neste repositório. Utilize-o como referência sempre que for gerar novo código para garantir consistência com o projeto.

## Ferramentas e Frameworks

- **React 18** com **TypeScript**.
- **Vite** para build e dev server.
- **Tailwind CSS** para estilização.
- **React Router DOM** para roteamento de páginas.
- **Axios** para chamadas à API (configurado em `src/api/axios.ts`).

## Estrutura de Pastas

```
src/
  api/          # Configuração de axios
  components/
    layout/     # Componente Layout e componentes estruturais
    ui/         # Componentes reutilizáveis (Button, Input, Card, Modal, Navbar)
  pages/        # Cada página da aplicação
  routes/       # Definições de rotas e ProtectedRoute
  index.css     # Estilos globais com Tailwind
```

Utilize o alias `@/` configurado em `vite.config.ts` para importar caminhos relativos a `src`.

## Convenções de Código

- Sempre crie componentes funcionais com **React Hooks** (`useState`, `useEffect`, etc.).
- Escreva todo código em **TypeScript** e defina interfaces para tipar dados.
- Prefira composição de componentes e evite lógica de negócios pesada em componentes de UI.
- Utilize os componentes de `src/components/ui` sempre que possível para manter a consistência visual (ex.: `Button`, `Input`, `Card`, `Modal`).
- As páginas devem ser colocadas em `src/pages/<nome>` e renderizadas dentro do componente `Layout`.
- Para chamadas HTTP, use exclusivamente o cliente Axios já configurado (`import api from '@/api/axios'`). Se houver necessidade de outra biblioteca, proponha antes de utilizar.
- Navegação entre páginas deve usar `react-router-dom` e o componente `ProtectedRoute` para rotas autenticadas.
- As estilizações devem seguir o padrão de classes do **Tailwind CSS** existente no projeto.

## Boas Práticas

- Mantenha o código limpo e legível, com funções e componentes pequenos.
- Evite duplicação de lógica. Centralize utilidades quando necessário.
- Se precisar adicionar nova dependência ou framework, registre a proposta antes de implementá-la.

Este guia deve ser incluído nos prompts enviados ao Codex para assegurar que o código gerado siga o padrão deste repositório.