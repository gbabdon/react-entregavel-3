# Carrinho de Compras com React + Tailwind

Atividade de React sobre estado (`useState`), imutabilidade e eventos.

Link do repositório: _(colocar aqui o link do GitHub)_

## Como rodar

```bash
npm install
npm run dev
```

Depois abrir o endereço que aparecer no terminal (normalmente http://localhost:5173).

## O que tem no projeto

- **Parte 1 - Contador** (`src/Contador.jsx`): contador com `useState`. O `console.log` mostra que o componente renderiza de novo a cada clique.
- **Parte 2 - Carrinho** (`src/Carrinho.jsx`): lista de produtos, adicionar e remover itens, total calculado e botão que fica verde com "Adicionado!" por 1 segundo.
- **Parte 3 - Checkout** (`src/Checkout.jsx`): formulário com validação. Se o nome estiver vazio, o campo fica com borda vermelha e aparece uma mensagem de erro.

## Parte 4 - Reflexão

**Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?**

O React decide se precisa renderizar o componente de novo comparando o valor antigo do estado com o novo. Para arrays e objetos ele compara a **referência** (o endereço na memória), não o conteúdo.

Quando fazemos `carrinho.push(item)`, o array continua sendo o mesmo na memória, só que com um item a mais. Como a referência não mudou, o React acha que nada mudou e a tela não atualiza. Além disso, mexer direto no estado pode causar bugs difíceis de achar, porque o valor anterior é perdido.

Com `setCarrinho([...carrinho, item])` o spread cria um **array novo** com os itens antigos mais o novo. A referência é diferente, então o React percebe a mudança e renderiza de novo, e o array antigo fica intacto. Por isso o estado deve ser sempre tratado como somente leitura e atualizado só pela função atualizadora (`setCarrinho`).
