// Geração do CNAB 240 - Banco Inter
// Versão 1.20 - 03/02/2025
// Suporta: TED, PIX e Pagamento de Tributos

// Mapeamentos de ENUMs para códigos CNAB
const ENUM_MAPPINGS = {
    Tipo_Conta: {
        'CORRENTE': '01',
        'PAGAMENTO': '02',
        'POUPANCA': '03'
    },
    Finalidade_TED: {
        'SALARIOS': '00004',
        'FORNECEDORES': '00005',
        'CREDITO': '00010'
    },
    Forma_Iniciacao: {
        'TELEFONE': '01',
        'EMAIL': '02',
        'CPF_CNPJ': '03',
        'ALEATORIA': '04',
        'DADOS_BANCARIOS': '05'
    }
};

class CNAB240Generator {
    constructor(empresaData, tipoPagamento, numeroSequencial = null) {
        this.empresaData = empresaData;
        this.tipoPagamento = tipoPagamento; // TED, PIX ou TRIBUTO
        // Usa número sequencial fornecido ou gera baseado em timestamp
        this.sequencial = numeroSequencial || this.gerarNumeroSequencial();
        this.linhas = [];
        this.banco = '077'; // Banco Inter
    }

    gerarNumeroSequencial() {
        const now = new Date();
        const timestamp = now.getTime();
        return String(timestamp).slice(-7);
    }

    gerarHeaderArquivo() {
        const now = new Date();
        const linha =
            pad(this.banco, 3, '0') + // 001-003: Código do banco
            '0000' + // 004-007: Lote (0000 para header de arquivo)
            '0' + // 008: Tipo de registro (0 = header de arquivo)
            pad('', 9) + // 009-017: Uso exclusivo FEBRABAN
            '2' + // 018: Tipo de inscrição (2=CNPJ)
            padLeft(this.empresaData.cnpj.replace(/\D/g, ''), 14, '0') + // 019-032: CNPJ
            pad('', 20) + // 033-052: Convênio
            padLeft(this.empresaData.agencia, 5, '0') + // 053-057: Agência
            '9' + // 058: DV agência
            padLeft(this.empresaData.conta, 12, '0') + // 059-070: Conta
            pad(this.empresaData.digitoConta, 1) + // 071: DV conta
            pad('', 1) + // 072: DV ag/conta
            pad(this.empresaData.nomeEmpresa, 30) + // 073-102: Nome da empresa
            pad('BANCO INTER', 30) + // 103-132: Nome do banco
            pad('', 10) + // 133-142: Uso exclusivo FEBRABAN
            '1' + // 143: Código remessa (1 = remessa)
            this.formatarData(now, 'DDMMAAAA') + // 144-151: Data de geração
            this.formatarHora(now) + // 152-157: Hora de geração
            padLeft(this.sequencial.toString(), 7, '0') + // 158-164: Número sequencial (7 dígitos)
            '001' + // 165-167: Versão do layout
            padLeft('01600', 5, '0') + // 168-172: Densidade
            pad('', 20) + // 173-192: Reservado banco
            pad('', 20) + // 193-212: Reservado empresa
            pad('', 28); // 213-240: Uso exclusivo FEBRABAN

        this.linhas.push(linha);
    }

    gerarHeaderLote(loteNum, formaLancamento, tipoServico = '20') {
        const linha =
            pad(this.banco, 3, '0') + // 001-003: Código do banco
            padLeft(loteNum, 4, '0') + // 004-007: Número do lote
            '1' + // 008: Tipo de registro (1 = header de lote)
            'C' + // 009: Tipo de operação (C = crédito)
            pad(tipoServico, 2, '0') + // 010-011: Tipo de serviço
            pad(formaLancamento, 2, '0') + // 012-013: Forma de lançamento
            '046' + // 014-016: Versão do layout do lote
            pad('', 1) + // 017: Uso exclusivo FEBRABAN
            '2' + // 018: Tipo de inscrição (2=CNPJ)
            padLeft(this.empresaData.cnpj.replace(/\D/g, ''), 14, '0') + // 019-032: CNPJ
            pad('', 20) + // 033-052: Convênio
            padLeft(this.empresaData.agencia, 5, '0') + // 053-057: Agência
            '9' + // 058: DV agência
            padLeft(this.empresaData.conta, 12, '0') + // 059-070: Conta
            pad(this.empresaData.digitoConta, 1) + // 071: DV conta
            pad('', 1) + // 072: DV ag/conta
            pad(this.empresaData.nomeEmpresa, 30) + // 073-102: Nome da empresa
            pad('', 40) + // 103-142: Mensagem 1
            pad(this.empresaData.nomeEmpresa, 30) + // 143-172: Logradouro
            padLeft('', 5, '0') + // 173-177: Número
            pad('', 15) + // 178-192: Complemento
            pad('', 20) + // 193-212: Cidade
            padLeft('', 5, '0') + // 213-217: CEP
            pad('', 3) + // 218-220: Complemento CEP
            pad('', 2) + // 221-222: UF
            pad('', 8) + // 223-230: Uso exclusivo
            pad('', 10); // 231-240: Ocorrências

        this.linhas.push(linha);
    }

    // ==================== TRANSFERÊNCIAS VIA TED ====================
    gerarSegmentoA_TED(pagamento, sequencial, loteNum) {
        const valor = Math.round(parseFloat(pagamento.Valor) * 100);
        const tipoContaCodigo = this.converterEnum('Tipo_Conta', pagamento.Tipo_Conta || 'CORRENTE');
        const finalidadeCodigo = this.converterEnum('Finalidade_TED', pagamento.Finalidade_TED || 'CREDITO');

        const linha =
            pad(this.banco, 3, '0') + // 001-003
            padLeft(loteNum, 4, '0') + // 004-007
            '3' + // 008
            padLeft(sequencial, 5, '0') + // 009-013
            'A' + // 014
            '0' + // 015: Tipo de movimento
            '00' + // 016-017: Código de instrução
            '000' + // 018-020: Câmara de compensação
            padLeft(pagamento.Banco, 3, '0') + // 021-023: Banco favorecido
            padLeft(pagamento.Agencia, 5, '0') + // 024-028: Agência
            pad('', 1) + // 029: DV agência
            padLeft(pagamento.Conta, 12, '0') + // 030-041: Conta
            pad(pagamento.Digito, 1) + // 042: DV conta
            pad('', 1) + // 043: DV ag/conta
            pad(pagamento.Nome, 30) + // 044-073: Nome favorecido
            pad('', 20) + // 074-093: Documento empresa
            this.getDataPagamento() + // 094-101: Data pagamento
            'BRL' + // 102-104: Tipo moeda
            padLeft('', 15, '0') + // 105-119: Quantidade moeda
            padLeft(valor, 15, '0') + // 120-134: Valor pagamento
            pad('', 20) + // 135-154: Documento banco
            padLeft('', 8, '0') + // 155-162: Data real
            padLeft('', 15, '0') + // 163-177: Valor real
            pad('', 22) + // 178-199: Informação 2
            pad(tipoContaCodigo, 2, '0') + // 200-201: Tipo de conta
            pad('', 18) + // 202-219: Uso exclusivo
            pad(finalidadeCodigo, 5, '0') + // 220-224: Código finalidade TED
            pad('', 6) + // 225-230: Uso exclusivo
            pad('', 10); // 231-240: Ocorrências

        this.linhas.push(linha);
    }

    gerarSegmentoB_TED(pagamento, sequencial, loteNum) {
        const tipoInscricao = String(pagamento.CPF_CNPJ).replace(/\D/g, '').length > 11 ? '2' : '1';

        const linha =
            pad(this.banco, 3, '0') + // 001-003
            padLeft(loteNum, 4, '0') + // 004-007
            '3' + // 008
            padLeft(sequencial, 5, '0') + // 009-013
            'B' + // 014
            pad('', 3) + // 015-017: Uso exclusivo
            pad(tipoInscricao, 1) + // 018: Tipo de inscrição
            padLeft(String(pagamento.CPF_CNPJ).replace(/\D/g, ''), 14, '0') + // 019-032: CPF/CNPJ
            pad('', 35) + // 033-067: Logradouro
            pad('', 5) + // 068-072: Número
            pad('', 15) + // 073-087: Complemento
            pad('', 15) + // 088-102: Bairro
            pad('', 15) + // 103-117: Cidade
            padLeft('', 8, '0') + // 118-125: CEP
            pad('', 2) + // 126-127: UF
            pad('', 105) + // 128-232: Uso exclusivo
            padLeft(pagamento.ISPB || '00416968', 8, '0'); // 233-240: Código ISPB

        this.linhas.push(linha);
    }

    // ==================== TRANSFERÊNCIAS VIA PIX ====================
    gerarSegmentoA_PIX(pagamento, sequencial, loteNum) {
        const valor = Math.round(parseFloat(pagamento.Valor) * 100);
        const formaIniciacao = this.converterEnum('Forma_Iniciacao', pagamento.Forma_Iniciacao || 'DADOS_BANCARIOS');
        const tipoContaCodigo = this.converterEnum('Tipo_Conta', pagamento.Tipo_Conta || 'CORRENTE');

        // Se forma de iniciação for DADOS_BANCARIOS (05), preenche dados bancários
        const usaDadosBancarios = formaIniciacao === '05';

        const linha =
            pad(this.banco, 3, '0') + // 001-003
            padLeft(loteNum, 4, '0') + // 004-007
            '3' + // 008
            padLeft(sequencial, 5, '0') + // 009-013
            'A' + // 014
            '0' + // 015: Tipo de movimento
            '00' + // 016-017: Código de instrução
            '000' + // 018-020: Câmara de compensação
            (usaDadosBancarios ? padLeft(pagamento.Banco, 3, '0') : '000') + // 021-023
            (usaDadosBancarios ? padLeft(pagamento.Agencia, 5, '0') : '00000') + // 024-028
            (usaDadosBancarios ? '0' : '0') + // 029: DV agência
            (usaDadosBancarios ? padLeft(pagamento.Conta, 12, '0') : '000000000000') + // 030-041
            (usaDadosBancarios ? pad(pagamento.Digito, 1) : '0') + // 042: DV conta
            pad('', 1) + // 043: DV ag/conta
            (usaDadosBancarios ? pad(pagamento.Nome, 30) : pad('', 30)) + // 044-073
            pad('', 20) + // 074-093: Documento empresa
            this.getDataPagamento() + // 094-101: Data pagamento
            'BRL' + // 102-104: Tipo moeda
            padLeft('', 15, '0') + // 105-119: Quantidade moeda
            padLeft(valor, 15, '0') + // 120-134: Valor pagamento
            pad('', 20) + // 135-154: Documento banco
            padLeft('', 8, '0') + // 155-162: Data real
            padLeft('', 15, '0') + // 163-177: Valor real
            padLeft(String(pagamento.CPF_CNPJ).replace(/\D/g, ''), 14, '0') + // 178-191: CPF/CNPJ
            padLeft(pagamento.ISPB || '00416968', 8, '0') + // 192-199: ISPB
            pad(tipoContaCodigo, 2, '0') + // 200-201: Tipo de conta
            pad('', 29) + // 202-230: Uso exclusivo
            pad('', 10); // 231-240: Ocorrências

        this.linhas.push(linha);
    }

    gerarSegmentoB_PIX(pagamento, sequencial, loteNum) {
        const formaIniciacao = this.converterEnum('Forma_Iniciacao', pagamento.Forma_Iniciacao || 'DADOS_BANCARIOS');
        const tipoInscricao = String(pagamento.CPF_CNPJ).replace(/\D/g, '').length > 11 ? '2' : '1';
        const chavePix = formaIniciacao !== '05' ? (pagamento.Chave_Pix || '') : '';
        const txid = pagamento.TXID || '';

        const linha =
            pad(this.banco, 3, '0') + // 001-003
            padLeft(loteNum, 4, '0') + // 004-007
            '3' + // 008
            padLeft(sequencial, 5, '0') + // 009-013
            'B' + // 014
            pad(formaIniciacao, 3, '0') + // 015-017: Forma de iniciação
            pad(tipoInscricao, 1) + // 018: Tipo de inscrição
            padLeft(String(pagamento.CPF_CNPJ).replace(/\D/g, ''), 14, '0') + // 019-032: CPF/CNPJ
            pad(txid, 35) + // 033-067: TX ID
            pad('', 60) + // 068-127: Uso exclusivo
            pad(chavePix, 99) + // 128-226: Chave Pix
            pad('', 6) + // 227-232: Uso exclusivo
            padLeft(pagamento.ISPB || '00416968', 8, '0'); // 233-240: ISPB

        this.linhas.push(linha);
    }

    // ==================== PAGAMENTO DE CONVÊNIOS E TRIBUTOS ====================
    gerarSegmentoO_Tributo(pagamento, sequencial, loteNum) {
        const valorPagamento = Math.round(parseFloat(pagamento.Valor_Pagamento) * 100);

        const linha =
            pad(this.banco, 3, '0') + // 001-003
            padLeft(loteNum, 4, '0') + // 004-007
            '3' + // 008
            padLeft(sequencial, 5, '0') + // 009-013
            'O' + // 014
            '0' + // 015: Tipo de movimento
            '00' + // 016-017: Código de instrução
            pad(pagamento.Codigo_Barras, 44) + // 018-061: Código de barras
            pad(pagamento.Nome_Concessionaria, 30) + // 062-091: Nome concessionária
            this.formatarDataExcel(pagamento.Vencimento) + // 092-099: Data vencimento
            this.formatarDataExcel(pagamento.Data_Pagamento) + // 100-107: Data pagamento
            padLeft(valorPagamento, 15, '0') + // 108-122: Valor pagamento
            pad(pagamento.Seu_Numero || '', 20) + // 123-142: Seu número
            pad(pagamento.Nosso_Numero || '', 20) + // 143-162: Nosso número
            pad('', 68) + // 163-230: Uso exclusivo
            pad('', 10); // 231-240: Ocorrências

        this.linhas.push(linha);
    }

    // ==================== TRAILER DO LOTE ====================
    gerarTrailerLote(loteNum, qtdRegistros, valorTotal) {
        const linha =
            pad(this.banco, 3, '0') + // 001-003
            padLeft(loteNum, 4, '0') + // 004-007
            '5' + // 008: Tipo de registro (5 = trailer de lote)
            pad('', 9) + // 009-017: Uso exclusivo
            padLeft(qtdRegistros, 6, '0') + // 018-023: Quantidade de registros
            padLeft(Math.round(valorTotal * 100), 18, '0') + // 024-041: Somatório dos valores
            padLeft('', 18, '0') + // 042-059: Somatório de moedas
            padLeft('', 6, '0') + // 060-065: Número aviso débito
            pad('', 165) + // 066-230: Uso exclusivo
            pad('', 10); // 231-240: Ocorrências

        this.linhas.push(linha);
    }

    // ==================== TRAILER DO ARQUIVO ====================
    gerarTrailerArquivo(qtdLotes, qtdRegistros) {
        const linha =
            pad(this.banco, 3, '0') + // 001-003
            '9999' + // 004-007: Lote (9999 para trailer)
            '9' + // 008: Tipo de registro (9 = trailer de arquivo)
            pad('', 9) + // 009-017: Uso exclusivo
            padLeft(qtdLotes, 6, '0') + // 018-023: Quantidade de lotes
            padLeft(qtdRegistros, 6, '0') + // 024-029: Quantidade de registros
            padLeft('', 6, '0') + // 030-035: Qtd contas conciliação
            pad('', 205); // 036-240: Uso exclusivo

        this.linhas.push(linha);
    }

    // ==================== FUNÇÕES AUXILIARES ====================
    converterEnum(tipo, valor) {
        if (!valor) return '';
        const valorUpper = String(valor).toUpperCase().trim();
        return ENUM_MAPPINGS[tipo][valorUpper] || '';
    }

    formatarData(date, formato) {
        const dia = padLeft(date.getDate(), 2, '0');
        const mes = padLeft(date.getMonth() + 1, 2, '0');
        const ano = date.getFullYear();

        if (formato === 'DDMMAAAA') {
            return dia + mes + ano;
        }
        return dia + mes + ano;
    }

    formatarHora(date) {
        const hora = padLeft(date.getHours(), 2, '0');
        const min = padLeft(date.getMinutes(), 2, '0');
        const seg = padLeft(date.getSeconds(), 2, '0');
        return hora + min + seg;
    }

    formatarDataExcel(dataStr) {
        // Espera formato DD/MM/AAAA
        if (!dataStr) return '00000000';
        const partes = String(dataStr).split('/');
        if (partes.length === 3) {
            return padLeft(partes[0], 2, '0') + padLeft(partes[1], 2, '0') + partes[2];
        }
        return '00000000';
    }

    getDataPagamento() {
        const now = new Date();
        now.setDate(now.getDate() + 1); // D+1
        return this.formatarData(now, 'DDMMAAAA');
    }

    // ==================== GERAÇÃO PRINCIPAL ====================
    gerar(pagamentos) {
        this.gerarHeaderArquivo();

        const loteNum = 1;
        let valorTotal = 0;
        let sequencial = 1;

        // Determina forma de lançamento e tipo de serviço baseado no tipo de pagamento
        let formaLancamento, tipoServico;

        switch(this.tipoPagamento) {
            case 'TED':
                formaLancamento = '03';
                tipoServico = '20';
                this.gerarHeaderLote(loteNum, formaLancamento, tipoServico);

                pagamentos.forEach(pag => {
                    this.gerarSegmentoA_TED(pag, sequencial++, loteNum);
                    this.gerarSegmentoB_TED(pag, sequencial++, loteNum);
                    valorTotal += parseFloat(pag.Valor);
                });
                break;

            case 'PIX':
                formaLancamento = '45';
                tipoServico = '20';
                this.gerarHeaderLote(loteNum, formaLancamento, tipoServico);

                pagamentos.forEach(pag => {
                    this.gerarSegmentoA_PIX(pag, sequencial++, loteNum);
                    this.gerarSegmentoB_PIX(pag, sequencial++, loteNum);
                    valorTotal += parseFloat(pag.Valor);
                });
                break;

            case 'TRIBUTO':
                formaLancamento = '11';
                tipoServico = '22';
                this.gerarHeaderLote(loteNum, formaLancamento, tipoServico);

                pagamentos.forEach(pag => {
                    this.gerarSegmentoO_Tributo(pag, sequencial++, loteNum);
                    valorTotal += parseFloat(pag.Valor_Pagamento);
                });
                break;

            default:
                throw new Error('Tipo de pagamento não suportado: ' + this.tipoPagamento);
        }

        const qtdRegistrosLote = sequencial + 1; // +1 para o trailer do lote
        this.gerarTrailerLote(loteNum, qtdRegistrosLote, valorTotal);

        const qtdRegistrosTotal = this.linhas.length + 1; // +1 para o trailer do arquivo
        this.gerarTrailerArquivo(1, qtdRegistrosTotal);

        return {
            conteudo: this.linhas.join('\r\n'),
            stats: {
                totalPagamentos: pagamentos.length,
                valorTotal: valorTotal,
                totalRegistros: this.linhas.length
            }
        };
    }
}
