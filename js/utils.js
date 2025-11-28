// Utilitários gerais

// LocalStorage - Gerenciamento de dados da empresa
const STORAGE_KEY = 'cnab240_empresa_data';

function salvarDadosEmpresa() {
    try {
        const empresaData = {
            nomeEmpresa: document.getElementById('nomeEmpresa').value,
            cnpj: document.getElementById('cnpj').value,
            banco: document.getElementById('banco').value,
            agencia: document.getElementById('agencia').value,
            conta: document.getElementById('conta').value,
            digitoConta: document.getElementById('digitoConta').value
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(empresaData));
        console.log('Dados da empresa salvos:', empresaData);
    } catch (error) {
        console.error('Erro ao salvar dados da empresa:', error);
    }
}

function carregarDadosEmpresa() {
    const dadosSalvos = localStorage.getItem(STORAGE_KEY);
    if (dadosSalvos) {
        try {
            const empresaData = JSON.parse(dadosSalvos);
            document.getElementById('nomeEmpresa').value = empresaData.nomeEmpresa || '';
            document.getElementById('cnpj').value = empresaData.cnpj || '';
            document.getElementById('banco').value = empresaData.banco || '001';
            document.getElementById('agencia').value = empresaData.agencia || '';
            document.getElementById('conta').value = empresaData.conta || '';
            document.getElementById('digitoConta').value = empresaData.digitoConta || '';
            return true;
        } catch (error) {
            console.error('Erro ao carregar dados salvos:', error);
            return false;
        }
    }
    return false;
}

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

function showMessage(message, type = 'info') {
    const messagesDiv = document.getElementById('messages');
    const icons = {
        success: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>',
        error: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>',
        info: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
    };

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = `${icons[type]}<span>${message}</span>`;
    messagesDiv.innerHTML = '';
    messagesDiv.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.style.opacity = '0';
        setTimeout(() => alertDiv.remove(), 300);
    }, 5000);
}

function pad(str, length, char = ' ') {
    str = String(str || '');
    return str.length >= length ? str.substring(0, length) : str + char.repeat(length - str.length);
}

function padLeft(str, length, char = '0') {
    str = String(str || '');
    return str.length >= length ? str.substring(0, length) : char.repeat(length - str.length) + str;
}

function formatCNPJ(value) {
    value = value.replace(/\D/g, '');
    if (value.length <= 11) {
        return value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    }
    return value.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
}
