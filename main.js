document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-contato');
    const tabela = document.querySelector('#tabela-contatos tbody');

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // impede o recarregamento da página

        const nome = document.getElementById('nome').value.trim();
        const telefone = document.getElementById('telefone').value.trim();

        if (nome === '' || telefone === '') {
            alert('Por favor, preencha todos os campos!');
            return;
        }

        // Cria uma nova linha e adiciona à tabela
        const novaLinha = document.createElement('tr');

        const colunaNome = document.createElement('td');
        colunaNome.textContent = nome;

        const colunaTelefone = document.createElement('td');
        colunaTelefone.textContent = telefone;

        novaLinha.appendChild(colunaNome);
        novaLinha.appendChild(colunaTelefone);

        tabela.appendChild(novaLinha);

        // Limpa os campos após cadastrar
        form.reset();

        // Coloca o foco de volta no campo nome
        document.getElementById('nome').focus();
    });
});
