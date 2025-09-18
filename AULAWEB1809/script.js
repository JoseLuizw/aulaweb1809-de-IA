
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('idadeForm');
    const resultado = document.getElementById('resultado');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const idade = parseInt(document.getElementById('idade').value, 10);
        if (isNaN(idade)) {
            resultado.textContent = 'Por favor, insira uma idade válida.';
            return;
        }
        if (idade >= 18) {
            resultado.textContent = 'Maior de idade';
        } else {
            resultado.textContent = 'Menor de idade';
        }
    });
});