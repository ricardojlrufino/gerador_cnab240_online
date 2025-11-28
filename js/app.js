// Inicialização da aplicação
(function() {
    'use strict';

    // Carregar dados salvos ao iniciar a página
    window.addEventListener('DOMContentLoaded', function() {
        if (carregarDadosEmpresa()) {
            showMessage('Dados da empresa carregados do cache local.', 'info');
        }
    });

    // Máscaras para inputs
    document.getElementById('cnpj').addEventListener('input', function(e) {
        e.target.value = formatCNPJ(e.target.value);
    });

    // Monitorar mudanças nos campos da empresa para regerar prévia e salvar
    ['nomeEmpresa', 'cnpj', 'banco', 'agencia', 'conta', 'digitoConta'].forEach(id => {
        const element = document.getElementById(id);

        if (!element) {
            console.error('Elemento não encontrado:', id);
            return;
        }

        // Salvar ao digitar (input) - mais responsivo
        element.addEventListener('input', function() {
            // Debounce para não salvar a cada tecla
            clearTimeout(element.saveTimeout);
            element.saveTimeout = setTimeout(() => {
                salvarDadosEmpresa();
            }, 500);
        });

        // Salvar ao perder o foco
        element.addEventListener('blur', function() {
            clearTimeout(element.saveTimeout);
            salvarDadosEmpresa();
            if (dadosProcessados) {
                gerarPrevia();
            }
        });

        // Salvar também ao mudar (para select/dropdown)
        element.addEventListener('change', function() {
            clearTimeout(element.saveTimeout);
            salvarDadosEmpresa();
            if (dadosProcessados) {
                gerarPrevia();
            }
        });
    });

    // Upload do arquivo Excel
    document.getElementById('excelFile').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            processarArquivoExcel(file);
        }
    });

    // Download do arquivo CNAB
    document.getElementById('downloadBtn').addEventListener('click', function() {
        baixarArquivoCNAB();
    });

    // Monitorar mudança do tipo de pagamento para regerar prévia
    document.getElementById('tipoPagamento').addEventListener('change', function() {
        if (dadosProcessados) {
            gerarPrevia();
        }
    });
})();
