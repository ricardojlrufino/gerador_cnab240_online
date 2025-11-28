# Gerador CNAB 240

Sistema web (estático) para gerar arquivos CNAB 240 a partir de planilhas Excel.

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

## Como Usar

1. Preencha os dados da empresa (nome, CNPJ, banco, agência, conta)
2. Faça upload da planilha Excel com os pagamentos
3. O sistema gera automaticamente a prévia do arquivo CNAB
4. Clique em "Download CNAB 240" para baixar o arquivo

### Estrutura da Planilha Excel

Na interface é possível ver a estrutura dos arquivos.

## Recursos

- ✅ Geração de arquivos CNAB 240 padrão FEBRABAN
- ✅ Pagamentos via PIX
- ✅ Pagamento via Código de Barras
- ✅ Pagamento de convênios
- ✅ Cache local dos dados da empresa
- ✅ Validação de estrutura da planilha
- ✅ Prévia do arquivo antes do download
- ✅ Interface moderna e responsiva

## Bancos Validados

- [x] Inter 
  - [x] Pagamento via PIX
  - [x] Pagamento via Código de Barras
  - [ ] Pagamento de convênios (Agua, Impostos, etc...)

## Tecnologias

- HTML5
- CSS3 (com variáveis CSS)
- JavaScript ES6+
- [SheetJS](https://sheetjs.com/) para processamento de Excel
