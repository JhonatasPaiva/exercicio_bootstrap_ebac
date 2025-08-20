$(document).ready(function() {
    $('#telefone').mask('(00) 00000-0000', {
        placeholder:'(00) 00000-0000'
    })
})

$('form').validate({
    rules:{
        nome: {
            required: true
        },
        email: {
            required: true,
            email: true
        },
        telefone: {
            required: true
        },
        aceitoTermos: {
            required: true
        }
    },
    messages: {
        nome: 'Por favor, insira o seu nome.',
        email: 'Por favor, insira um e-mail válido.',
        telefone: 'Por favor, insira o seu telefone.',
        aceitoTermos: 'Por favor, leia e aceite os termos.',
    },
    submitHandler: function(form) {
        let mensagemSucesso = `<div class="alert alert-success text-center">Cadastro realizado!</div>`
        let containerMensagemSucesso = document.querySelector('.sucesso')
        let containerMensagemErro = document.querySelector('.erro')
        containerMensagemSucesso.innerHTML = mensagemSucesso
        containerMensagemErro.innerHTML = ''
        $('.sucesso').delay(700).fadeOut()

        setTimeout(function() {
            location.reload();
        },1000);

    },
    invalidHandler: function(evento, validador) {
        let camposIncorretos = validador.numberOfInvalids();
        if (camposIncorretos) {
            let mensagemErro = `<div class="alert alert-danger text-center">Existem ${camposIncorretos} campos incorretos!</div>`
            let containerMensagemSucesso = document.querySelector('.sucesso')
            let containerMensagemErro = document.querySelector('.erro')
            containerMensagemErro.innerHTML = mensagemErro
            containerMensagemSucesso.innerHTML = ''
        }
    }
    
})