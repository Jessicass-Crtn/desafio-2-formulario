
// (aqui vão os campos do 1 ao 6 (formulario)) //

const formulario = document.getElementById ("form-inscricao");
const campoData = document.getElementById ("data-nascimento");
const campoCpf = document.getElementById ("cpf");
const campoEmail = document.getElementById ("email");
const campoTelefone = document.getElementById ("telefone");
const mensagemSucesso = document.getElementById ("mensagem-sucesso");

// (avisos de erro)//

const erroData = document.getElementById ("erro-data");
const erroCpf = document.getElementById ("erro-cpf");
const erroEmail = document.getElementById ("erro-email");
const erroTelefone = document.getElementById ("erro-telefone");

// (função de mensagem de erro embaixo dos campos)//

function mostrarErro (campo, elementoErro, mensagem) {
    elementoErro.textContent = mensagem;
    campo.classList.add("invalido");
}

//(função de limpar o erro pra confirmar que está tudo certo)//

function limparErro (campo, elementoErro) {
    elementoErro.textContent = mensagem;
    campo.classList.remove("invalido");
}

// (regras de validação: email, telefone)//

function validarEmail (valor){
    const texto = valor.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexEmail.test(texto);
}

function validarTelefone (valor) {
    if (/[a-zA-Z]/.test(valor)){
        return false;
    }

    const apenasNumeros = valor.replace(/\D/g,"")
    return apenasNumeros.length === 10 || apenasNumeros.length === 11;
}

//(regras de validação: data )//

function validarDataNascimento (valor){
    const texto = valor.trim();
    const partes = texto.split ("/");
    if (partes.length !==3) {
        return false;
    }

    const dia = Number(partes [0]);
    const mes = Number(partes [1]);
    const ano = Number(partes [2]);
    if (
    !Number.isInteger(dia) ||
    !Number.isInteger(mes) ||
    !Number.isInteger(ano) ||
    partes[2].length !== 4 ||
    mes < 1 ||
    mes > 12 ||
    dia < 1 ||
    dia > 31
    ) 
  {
    return false;
  }

    const dataDigitada = new Date(ano, mes - 1, dia);
    const dataExiste =
    dataDigitada.getFullYear() === ano &&
    dataDigitada.getMonth() === mes - 1 &&
    dataDigitada.getDate() === dia;
    if (!dataExiste) {
    return false;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  dataDigitada.setHours(0, 0, 0, 0);

  return dataDigitada <= hoje;
}

//(regras de validação: cpf )//

function validarCPF(valor) {
  const cpf = valor.replace(/\D/g, "");
  if (cpf.length !== 11) {
  return false;
  }

  if (/^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }

  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) {
  resto = 0;
  }

  if (resto !== Number(cpf[9])) {
  return false;
  }

  soma = 0;
  for (let i = 0; i < 10; i++) {
  soma += Number(cpf[i]) * (11 - i);
  }

  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) {
  resto = 0;
  }

  if (resto !== Number(cpf[10])) {
  return false;
  }
  return true;
}

// (botôes de cancelamento)//
  const botaoCancelar = document.getElementById("btn-cancelar");
    formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let formularioValido = true;
    if (mensagemSucesso) {
    mensagemSucesso.hidden = true;
  }

    if (!validarDataNascimento(campoData.value)) {
    
    mostrarErro(
      campoData,
      erroData,
      "Insira uma data de nascimento válida (DD/MM/AAAA) e que não seja no futuro."
    );
    formularioValido = false;
  } 
  
  else {
    limparErro(campoData, erroData);
  }

  if (!validarCPF(campoCpf.value)) {
    mostrarErro(
      campoCpf,
      erroCpf,
      "Insira um CPF válido com 11 números."
    );
    formularioValido = false;
  } 
  
  else {
    limparErro(campoCpf, erroCpf);
  }

  if (!validarEmail(campoEmail.value)) {
    mostrarErro(
      campoEmail,
      erroEmail,
      "Insira um e-mail válido."
    );
    formularioValido = false;
  } 
  
  else {
    limparErro(campoEmail, erroEmail);
  }
    
  if (!validarTelefone(campoTelefone.value)) {
    mostrarErro(
      campoTelefone,
      erroTelefone,
      "Insira um número de telefone válido."
    );
    formularioValido = false;
  } 
  
  else {
    limparErro(campoTelefone, erroTelefone);
  }

  if (formularioValido && mensagemSucesso) {
    mensagemSucesso.hidden = false;
  }
});

if (botaoCancelar) {
  botaoCancelar.addEventListener("click", function () {
    formulario.reset();
    limparErro(campoData, erroData);
    limparErro(campoCpf, erroCpf);
    limparErro(campoEmail, erroEmail);
    limparErro(campoTelefone, erroTelefone);
    if (mensagemSucesso) {
      mensagemSucesso.hidden = true;
    }
  });
}



