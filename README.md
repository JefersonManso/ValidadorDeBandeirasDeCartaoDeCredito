# Validador de Bandeiras de Cartão

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Um validador de números de cartão de crédito em JavaScript que verifica a validade do número usando o algoritmo de Luhn e identifica a bandeira (Visa, Mastercard, etc.) com base nos primeiros dígitos.

## Documento de Requisitos do Produto (PRD)

### Visão Geral

O projeto "Validador de Bandeiras de Cartão" foi desenvolvido para atender à necessidade de validação segura e identificação precisa de bandeiras de cartões de crédito em aplicações web e móveis. Com o aumento das transações online, é crucial garantir que os números de cartão inseridos pelos usuários sejam válidos e correspondam às bandeiras corretas para evitar erros de processamento e fraudes.

### Problema

Muitos sistemas de e-commerce e pagamentos online não validam adequadamente os números de cartão de crédito antes de enviá-los para processamento. Isso pode levar a:

- Rejeições de transações devido a números inválidos.
- Dificuldades na identificação da bandeira, o que afeta a escolha do gateway de pagamento.
- Riscos de segurança, pois números inválidos podem indicar tentativas de fraude.

### Solução

Este projeto oferece uma função JavaScript leve e eficiente que:

- Valida números de cartão usando o algoritmo de Luhn (padrão internacional).
- Identifica automaticamente a bandeira com base no BIN (Bank Identification Number).
- Suporta múltiplas bandeiras, incluindo Visa, Mastercard, American Express, Discover, JCB, Diners Club, EnRoute, Voyager, Hipercard e Aura.
- Retorna um objeto com status de validade e bandeira identificada.

### Objetivos

- **Segurança**: Garantir que apenas números válidos sejam aceitos.
- **Precisão**: Identificar corretamente a bandeira para otimizar o fluxo de pagamento.
- **Simplicidade**: Fácil integração em projetos JavaScript/Node.js.
- **Extensibilidade**: Suporte para novas bandeiras conforme necessário.

### Público-Alvo

- Desenvolvedores de aplicações web e móveis.
- Empresas de e-commerce.
- Gateways de pagamento e fintechs.

### Requisitos Funcionais

- Validar números de cartão de crédito.
- Identificar a bandeira do cartão.
- Retornar resultados em formato JSON.
- Suportar números com espaços ou traços.

### Requisitos Não Funcionais

- Linguagem: JavaScript (ES6+).
- Compatibilidade: Node.js e navegadores modernos.
- Performance: Validação em tempo real (< 1ms).
- Segurança: Não armazena dados sensíveis.

## Funcionalidades

- ✅ Validação usando algoritmo de Luhn
- ✅ Detecção de bandeira baseada em prefixos
- ✅ Suporte a múltiplas bandeiras
- ✅ Interface simples e retorno estruturado
- ✅ Código modular e exportável

## Instalação

1. Clone o repositório:

   ```bash
   git clone https://github.com/seu-usuario/validador-bandeiras-cartao.git
   cd validador-bandeiras-cartao
   ```

2. Instale as dependências (se houver):
   ```bash
   npm install
   ```

## Uso

```javascript
const { validarCartao } = require("./src/index");

const resultado = validarCartao("4111111111111111");
console.log(resultado); // { valido: true, bandeira: 'Visa' }
```

### Exemplos

- Visa: `4111111111111111` → `{ valido: true, bandeira: 'Visa' }`
- Mastercard: `5500000000000004` → `{ valido: true, bandeira: 'Mastercard' }`
- Inválido: `1234567890123456` → `{ valido: false, bandeira: null }`

## Contribuição

Contribuições são bem-vindas! Siga estes passos:

1. Fork o projeto.
2. Crie uma branch para sua feature (`git checkout -b feature/nova-bandeira`).
3. Commit suas mudanças (`git commit -am 'Adiciona suporte a nova bandeira'`).
4. Push para a branch (`git push origin feature/nova-bandeira`).
5. Abra um Pull Request.

## Licença

Este projeto está licenciado sob a MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.

## Contato

Para dúvidas ou sugestões, abra uma issue no GitHub ou entre em contato via email.
