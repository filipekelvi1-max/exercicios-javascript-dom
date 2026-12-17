# BuscaCEP

Aplicação web simples para consultar endereços brasileiros a partir do CEP, utilizando JavaScript moderno e a API pública ViaCEP.

## Como executar

1. Baixe ou clone este repositório.
2. Abra a pasta `buscador-cep` no Visual Studio Code.
3. Inicie o arquivo `index.html` com a extensão Live Server (ou abra o arquivo diretamente no navegador).
4. Digite um CEP com oito números e clique em **Buscar endereço**.

## O que foi praticado

- Estruturação da página com HTML semântico.
- Estilização com CSS e adaptação para telas menores.
- Captura e atualização de elementos com `querySelector` e `textContent`.
- Consumo de API com `fetch`, `async/await` e `try/catch/finally`.
- Validação do CEP e tratamento de respostas da API, inclusive CEP inexistente.

## Testes sugeridos

- CEP válido: `30130010` ou `01001000`.
- CEP inexistente: `99999999`.
- Entrada incompleta: `1234`.

A consulta é feita em tempo real pela API pública [ViaCEP](https://viacep.com.br/).
