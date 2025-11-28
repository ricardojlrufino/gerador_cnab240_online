// Gerador de planilhas de exemplo

function gerarExemploTED() {
    const dadosExemplo = [
        {
            Nome: 'João da Silva',
            CPF_CNPJ: '12345678901',
            Banco: '001',
            Agencia: '1234',
            Conta: '12345',
            Digito: '6',
            Tipo_Conta: 'CORRENTE',
            Valor: 1500.50,
            Finalidade_TED: 'SALARIOS',
            Numero_Documento: 'DOC001',
            Data_Pagamento: '25/12/2025'
        },
        {
            Nome: 'Maria Oliveira Ltda',
            CPF_CNPJ: '12345678000190',
            Banco: '237',
            Agencia: '5678',
            Conta: '67890',
            Digito: '1',
            Tipo_Conta: 'PAGAMENTO',
            Valor: 3200.00,
            Finalidade_TED: 'FORNECEDORES',
            Numero_Documento: 'DOC002',
            Data_Pagamento: '30/12/2025'
        },
        {
            Nome: 'Pedro Santos',
            CPF_CNPJ: '98765432100',
            Banco: '341',
            Agencia: '9012',
            Conta: '34567',
            Digito: '8',
            Tipo_Conta: 'POUPANCA',
            Valor: 850.75,
            Finalidade_TED: 'CREDITO',
            Numero_Documento: 'DOC003',
            Data_Pagamento: '28/12/2025'
        }
    ];

    const worksheet = XLSX.utils.json_to_sheet(dadosExemplo);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Pagamentos TED');

    XLSX.writeFile(workbook, 'exemplo_TED.xlsx');
    showMessage('Planilha de exemplo TED baixada com sucesso!', 'success');
}

function gerarExemploPIX() {
    const dadosExemplo = [
        {
            Nome: 'Ana Costa',
            CPF_CNPJ: '11122233344',
            Banco: '077',
            Agencia: '00001',
            Conta: '98765',
            Digito: '4',
            Tipo_Conta: 'CORRENTE',
            Valor: 250.00,
            Forma_Iniciacao: 'TELEFONE',
            Chave_Pix: '11987654321',
            Numero_Documento: 'PIX001',
            Data_Pagamento: '26/12/2025'
        },
        {
            Nome: 'Carlos Ferreira',
            CPF_CNPJ: '55566677788',
            Banco: '341',
            Agencia: '1111',
            Conta: '22222',
            Digito: '3',
            Tipo_Conta: 'PAGAMENTO',
            Valor: 480.50,
            Forma_Iniciacao: 'EMAIL',
            Chave_Pix: 'carlos@email.com',
            Numero_Documento: 'PIX002',
            Data_Pagamento: '27/12/2025'
        },
        {
            Nome: 'Lucia Mendes',
            CPF_CNPJ: '99988877766',
            Banco: '237',
            Agencia: '3333',
            Conta: '44444',
            Digito: '5',
            Tipo_Conta: 'CORRENTE',
            Valor: 1020.00,
            Forma_Iniciacao: 'CPF_CNPJ',
            Chave_Pix: '99988877766',
            Numero_Documento: 'PIX003',
            Data_Pagamento: '29/12/2025'
        },
        {
            Nome: 'Roberto Lima',
            CPF_CNPJ: '33344455566',
            Banco: '001',
            Agencia: '5555',
            Conta: '66666',
            Digito: '7',
            Tipo_Conta: 'POUPANCA',
            Valor: 750.25,
            Forma_Iniciacao: 'ALEATORIA',
            Chave_Pix: 'e1234567-e89b-12d3-a456-426614174000',
            Numero_Documento: 'PIX004',
            Data_Pagamento: '31/12/2025'
        },
        {
            Nome: 'Fernanda Souza',
            CPF_CNPJ: '77788899900',
            Banco: '104',
            Agencia: '7777',
            Conta: '88888',
            Digito: '9',
            Tipo_Conta: 'CORRENTE',
            Valor: 620.00,
            Forma_Iniciacao: 'DADOS_BANCARIOS',
            Chave_Pix: '',
            Numero_Documento: 'PIX005',
            Data_Pagamento: '02/01/2026'
        }
    ];

    const worksheet = XLSX.utils.json_to_sheet(dadosExemplo);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Pagamentos PIX');

    XLSX.writeFile(workbook, 'exemplo_PIX.xlsx');
    showMessage('Planilha de exemplo PIX baixada com sucesso!', 'success');
}

function gerarExemploTRIBUTO() {
    const dadosExemplo = [
        {
            Nome: 'Prefeitura Municipal',
            Codigo_Barras: '83600000000123456789012345678901234567890123',
            Valor: 456.78,
            Data_Vencimento: '15/01/2026',
            Data_Pagamento: '10/01/2026',
            Numero_Documento: 'TRIB001'
        },
        {
            Nome: 'Receita Federal',
            Codigo_Barras: '85890000001234567890123456789012345678901234',
            Valor: 1234.56,
            Data_Vencimento: '20/01/2026',
            Data_Pagamento: '15/01/2026',
            Numero_Documento: 'TRIB002'
        },
        {
            Nome: 'INSS - Contribuição',
            Codigo_Barras: '82740000000987654321098765432109876543210987',
            Valor: 890.00,
            Data_Vencimento: '25/01/2026',
            Data_Pagamento: '20/01/2026',
            Numero_Documento: 'TRIB003'
        }
    ];

    const worksheet = XLSX.utils.json_to_sheet(dadosExemplo);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Pagamentos Tributos');

    XLSX.writeFile(workbook, 'exemplo_TRIBUTO.xlsx');
    showMessage('Planilha de exemplo TRIBUTO baixada com sucesso!', 'success');
}
