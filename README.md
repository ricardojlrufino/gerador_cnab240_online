# Gerador CNAB 240

Sistema web para gerar arquivos CNAB 240 a partir de planilhas Excel.

## Estrutura do Projeto

```
gerador-cnap240/
├── index.html              # Interface principal da aplicação
└── js/
    ├── app.js              # Inicialização e configuração dos event listeners
    ├── utils.js            # Funções utilitárias e gerenciamento do LocalStorage
    ├── cnab-generator.js   # Classe para geração de arquivos CNAB 240
    └── excel-processor.js  # Processamento de arquivos Excel e prévia
```

## Responsabilidades dos Arquivos

### `app.js`
- Inicialização da aplicação
- Configuração dos event listeners
- Coordenação entre os módulos

### `utils.js`
- Formatação de moeda
- Formatação de CNPJ/CPF
- Funções de padding (esquerda/direita)
- Exibição de mensagens de alerta
- Gerenciamento do LocalStorage (salvar/carregar dados da empresa)

### `cnab-generator.js`
- Classe `CNAB240Generator`
- Geração de headers, trailers e segmentos
- Cálculo de datas e formatação de valores
- Montagem do arquivo CNAB completo

### `excel-processor.js`
- Processamento de arquivos Excel (.xlsx, .xls)
- Validação da estrutura das planilhas
- Geração de prévia do arquivo CNAB
- Download do arquivo gerado

## Como Usar

1. Preencha os dados da empresa (nome, CNPJ, banco, agência, conta)
2. Faça upload da planilha Excel com os pagamentos
3. O sistema gera automaticamente a prévia do arquivo CNAB
4. Clique em "Download CNAB 240" para baixar o arquivo

### Estrutura da Planilha Excel

A planilha deve conter as seguintes colunas:

- **Nome**: Nome do favorecido
- **CPF_CNPJ**: Documento (apenas números)
- **Banco**: Código do banco (3 dígitos)
- **Agencia**: Agência sem dígito
- **Conta**: Conta sem dígito
- **Digito**: Dígito verificador
- **Valor**: Valor do pagamento
- **Tipo_Conta**: CC (corrente) ou PP (poupança)

## Recursos

- ✅ Geração de arquivos CNAB 240 padrão FEBRABAN
- ✅ Suporte a múltiplos bancos
- ✅ Cache local dos dados da empresa
- ✅ Validação de estrutura da planilha
- ✅ Prévia do arquivo antes do download
- ✅ Interface moderna e responsiva

## Tecnologias

- HTML5
- CSS3 (com variáveis CSS)
- JavaScript ES6+
- [SheetJS](https://sheetjs.com/) para processamento de Excel
