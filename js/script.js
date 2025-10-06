const linkGerarSenha = document.getElementById('gerarSenhaLink');
const divFormGerarSenha = document.getElementById('formGerarSenha');

linkGerarSenha.addEventListener('click', mostrarFormGerarSenha);

function mostrarFormGerarSenha(event) {
    event.preventDefault();
    divFormGerarSenha.style.display = 'block';

    divFormGerarSenha.innerHTML = `
        <label for="tamanhoSenha">Tamanho da senha:</label>
        <input type="number" id="tamanhoSenha"  min="4" max="32">

        <div class="checkbox-group">
            <input type="checkbox" id="maiusculas" checked>
            <label for="maiusculas">Letras Maiúsculas</label>
        </div>

        <div class="checkbox-group">
            <input type="checkbox" id="minusculas" checked>
            <label for="minusculas">Letras Minúsculas</label>
        </div>

        <div class="checkbox-group">
            <input type="checkbox" id="numeros" checked>
            <label for="numeros">Números</label>
        </div>

        <div class="checkbox-group">
            <input type="checkbox" id="simbolos" checked>
            <label for="simbolos">Símbolos</label>
        </div>

        <button id="btnGerarSenha">Gerar Senha</button>
        <input type="text" id="senhaGerada" readonly>
    `;
}

divFormGerarSenha.addEventListener('click', gerarSenha);

function gerarSenha(event) {
    if(event.target && event.target.id == 'btnGerarSenha'){
        event.preventDefault(); // impede o submit ou reload

        const tamanhoSenha = parseInt(document.getElementById('tamanhoSenha').value);

        const incluirMaiusculas = document.getElementById('maiusculas').checked;
        const incluirMinusculas = document.getElementById('minusculas').checked;
        const incluirNumeros = document.getElementById('numeros').checked;
        const incluirSimbolos = document.getElementById('simbolos').checked;

        let caracteres = '';
        if(incluirMaiusculas) caracteres += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if(incluirMinusculas) caracteres += 'abcdefghijklmnopqrstuvwxyz';
        if(incluirNumeros) caracteres += '0123456789';
        if(incluirSimbolos) caracteres += '!@#$%^&*()_+[]{}|;:,.<>?';

        if(caracteres.length === 0) {
            alert('Selecione pelo menos um tipo de caractere!');
            return;
        }

        let senha = '';
        for(let i = 0; i < tamanhoSenha; i++) {
            senha += caracteres[Math.floor(Math.random() * caracteres.length)];
        }

        document.getElementById('senhaGerada').value = senha;
        document.getElementById('iSenha').value = senha;
    }
}
