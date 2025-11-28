// Processamento do arquivo Excel
let dadosProcessados = null;

// Função para validar colunas baseado no tipo de pagamento
function validarColunas(primeiraLinha, tipoPagamento) {
    let colunasObrigatorias = [];

    switch(tipoPagamento) {
        case 'TED':
            colunasObrigatorias = ['Nome', 'CPF_CNPJ', 'Banco', 'Agencia', 'Conta', 'Digito', 'Valor', 'Tipo_Conta', 'Finalidade_TED'];
            break;
        case 'PIX':
            colunasObrigatorias = ['CPF_CNPJ', 'Valor', 'Forma_Iniciacao', 'Tipo_Conta'];
            break;
        case 'TRIBUTO':
            colunasObrigatorias = ['Codigo_Barras', 'Nome_Concessionaria', 'Vencimento', 'Data_Pagamento', 'Valor_Pagamento'];
            break;
        default:
            colunasObrigatorias = ['Nome', 'CPF_CNPJ', 'Banco', 'Agencia', 'Conta', 'Digito', 'Valor', 'Tipo_Conta'];
    }

    const colunasFaltando = colunasObrigatorias.filter(col => !primeiraLinha.hasOwnProperty(col));

    return {
        valido: colunasFaltando.length === 0,
        colunasFaltando: colunasFaltando
    };
}

function processarArquivoExcel(file) {
    const fileStatus = document.getElementById('fileStatus');
    fileStatus.innerHTML = `
        <div class="file-selected">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <span><strong>${file.name}</strong> (${(file.size / 1024).toFixed(2)} KB)</span>
        </div>
    `;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet);

            if (jsonData.length === 0) {
                fileStatus.innerHTML += `
                    <div class="alert alert-error" style="margin-top: 1rem;">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        <div>A planilha está vazia. Adicione dados antes de processar.</div>
                    </div>
                `;
                return;
            }

            // Validar estrutura baseada no tipo de pagamento
            const tipoPagamento = document.getElementById('tipoPagamento').value;
            const validation = validarColunas(jsonData[0], tipoPagamento);

            if (!validation.valido) {
                console.log('Validação falhou:', validation);
                const colunasFaltandoLista = validation.colunasFaltando.map(col => `• <strong>${col}</strong>`).join('<br>');
                fileStatus.innerHTML += `
                    <div class="alert alert-error" style="margin-top: 1rem;">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        <div>
                            <div style="margin-bottom: 0.5rem;"><strong>Colunas obrigatórias faltando para ${tipoPagamento}:</strong></div>
                            ${colunasFaltandoLista}
                        </div>
                    </div>
                `;
                return;
            }

            dadosProcessados = jsonData;
            showMessage(`Arquivo processado com sucesso! ${jsonData.length} pagamento(s) encontrado(s).`, 'success');

            // Atualizar stats
            const valorTotal = jsonData.reduce((sum, row) => sum + parseFloat(row.Valor || 0), 0);
            document.getElementById('totalPagamentos').textContent = jsonData.length;
            document.getElementById('valorTotal').textContent = formatCurrency(valorTotal);
            document.getElementById('statsCard').style.display = 'block';

            // Gerar prévia
            gerarPrevia();
        } catch (error) {
            showMessage('Erro ao processar o arquivo: ' + error.message, 'error');
        }
    };
    reader.readAsArrayBuffer(file);
}

function gerarPrevia() {
    if (!dadosProcessados) return;

    const empresaData = {
        nomeEmpresa: document.getElementById('nomeEmpresa').value,
        cnpj: document.getElementById('cnpj').value,
        banco: document.getElementById('banco').value,
        agencia: document.getElementById('agencia').value,
        conta: document.getElementById('conta').value,
        digitoConta: document.getElementById('digitoConta').value
    };

    // Validar dados da empresa
    if (!empresaData.nomeEmpresa || !empresaData.cnpj || !empresaData.agencia || !empresaData.conta) {
        showMessage('Preencha todos os dados da empresa antes de gerar o arquivo.', 'error');
        return;
    }

    // Obter tipo de pagamento selecionado
    const tipoPagamento = document.getElementById('tipoPagamento').value;

    // Gerar número sequencial de remessa
    const numeroSequencial = gerarNumeroSequencial();
    window.numeroSequencialRemessa = numeroSequencial;

    try {
        const generator = new CNAB240Generator(empresaData, tipoPagamento, numeroSequencial);
        const resultado = generator.gerar(dadosProcessados);

        // Mostrar prévia (primeiras 10 linhas)
        const linhas = resultado.conteudo.split('\r\n');
        const previa = linhas.slice(0, 10).join('\n') +
            (linhas.length > 10 ? `\n\n... (${linhas.length - 10} linhas restantes)` : '');

        document.getElementById('preview').textContent = previa;
        document.getElementById('previewCard').style.display = 'block';
        document.getElementById('totalRegistros').textContent = resultado.stats.totalRegistros;

        // Guardar conteúdo completo para download
        window.cnabConteudo = resultado.conteudo;

        // Salvar dados da empresa no LocalStorage após geração bem-sucedida
        salvarDadosEmpresa();

        showMessage('Arquivo CNAB 240 gerado com sucesso!', 'success');
    } catch (error) {
        showMessage('Erro ao gerar CNAB: ' + error.message, 'error');
    }
}

function baixarArquivoCNAB() {
    if (!window.cnabConteudo) {
        showMessage('Nenhum arquivo CNAB foi gerado ainda.', 'error');
        return;
    }

    const blob = new Blob([window.cnabConteudo], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;

    // Gerar nome do arquivo no padrão: CI240_001_XXXXXXX.REM
    // CI240 = CNAB Inter 240
    // 001 = Versão do layout
    // XXXXXXX = Número sequencial (7 dígitos) baseado em timestamp
    const numeroSequencial = window.numeroSequencialRemessa || gerarNumeroSequencial();
    a.download = `CI240_001_${numeroSequencial}.REM`;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    showMessage('Download iniciado com sucesso!', 'success');
}

// Gera número sequencial de 7 dígitos baseado em timestamp
function gerarNumeroSequencial() {
    const now = new Date();
    // Pega os últimos 7 dígitos do timestamp em milissegundos
    const timestamp = now.getTime();
    const sequencial = String(timestamp).slice(-7);
    return sequencial;
}
