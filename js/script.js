const senha = document.getElementById('userPassword')
const confirmarSenha = document.getElementById('confirmPassword')

function validarSenha() {
    if (senha.value !== confirmarSenha.value) {
        confirmarSenha.setCustomValidity('As senhas não coincidem!')
    } else {
        confirmarSenha.setCustomValidity("")
    }
}