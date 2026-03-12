# Autocomplete com Debounce

Este projeto é um estudo de autocomplete com debounce utilizando a API do GitHub para buscar usuários.

A aplicação permite pesquisar usuários em tempo real a partir de um campo de input, exibindo sugestões dinâmicas conforme o texto digitado. Para evitar requisições excessivas à API, foi implementado um hook customizado de debounce, que aguarda 300ms após a última digitação antes de disparar a busca.

A comunicação com a API é gerenciada pelo @tanstack/react-query, garantindo cache automático, controle de estado assíncrono e melhor performance nas requisições. A busca só é executada quando há conteúdo válido no input, utilizando a propriedade enabled da query.

## Tecnologias

- React

- TypeScript

- @tanstack/react-query

- Axios

- Tailwind CSS

## Como executar o projeto

1. Clone o repositório
   
`git clone <url-do-repositorio>`

3. Acesse a pasta do projeto
   
`cd nome-do-projeto`

5. Instale as dependências

É necessário ter o Node.js instalado.

`npm install`

4. Execute o projeto
   
`npm run dev`

6. Abra no navegador

Normalmente o projeto ficará disponível em:

http://localhost:5173

## O que foi explorado

- Consumo da API pública do GitHub

- Implementação de autocomplete

- Criação de um hook customizado de debounce

- Controle de requisições com React Query
