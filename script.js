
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
    elementoErro.textContent = "";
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
//(botão para selecionar sexo)//
  const botaoSexo = document.getElementById("btn-sexo");
  const caixaOpcaoSexo = document.getElementById("opcoes-sexo");
  const radiosSexo = document.querySelectorAll("input[name='sexo']");
  if (botaoSexo && caixaOpcaoSexo) {
    botaoSexo.addEventListener("click", function () {
    caixaOpcaoSexo.hidden = !caixaOpcaoSexo.hidden;
  });

  radiosSexo.forEach(function(radios){
   radios.addEventListener("change", function () {
   botaoSexo.textContent = radios.value + " ▾";
   caixaOpcaoSexo.hidden = true
   });
  });

  document.addEventListener("click", function (evento) {
     if (!botaoSexo.contains(evento.target) && !caixaOpcaoSexo.contains(evento.target)) {
     caixaOpcaoSexo.hidden = true
   }
  })
}

// (campo DD/MM/AAAA data de nascimento)//
function formatarDataNascimento(valor) {
  const apenasNumeros = valor.replace(/\D/g, "").slice(0, 8);
     if (apenasNumeros.length <= 2) {
     return apenasNumeros;
  }
     if (apenasNumeros.length <= 4) {
      return apenasNumeros.slice(0, 2) + "/" + apenasNumeros.slice(2)
  }
    return (
    apenasNumeros.slice(0, 2) +
    "/" +
    apenasNumeros.slice(2, 4) +
    "/" +
    apenasNumeros.slice(4)
  );
}

// (campo para DD do contato)//
function formatarTelefone(valor) {
  const apenasNumeros = valor.replace(/\D/g, "").slice(0, 11);
    if (apenasNumeros.length === 0) {
    return "";
  }
    if (apenasNumeros.length <= 2) {
    return "(" + apenasNumeros;
  }
    if (apenasNumeros.length <= 6) {
    return "(" + apenasNumeros.slice(0, 2) + ") " + apenasNumeros.slice(2);
  }
    if (apenasNumeros.length <= 10) {
    return (
      "(" +
      apenasNumeros.slice(0, 2) +
      ") " +
      apenasNumeros.slice(2, 6) +
      "-" +
      apenasNumeros.slice(6)
    );
  }

  return (
    "(" +
    apenasNumeros.slice(0, 2) +
    ") " +
    apenasNumeros.slice(2, 7) +
    "-" +
    apenasNumeros.slice(7)
  );
}

// (campo para pontuações no cpf (.-/))//
function formatarCPF(valor) {
  const apenasNumeros = valor.replace(/\D/g, "").slice(0, 11);
  if (apenasNumeros.length <= 3) {
    return apenasNumeros;
  }
  if (apenasNumeros.length <= 6) {
    return apenasNumeros.slice(0, 3) + "." + apenasNumeros.slice(3);
  }
  if (apenasNumeros.length <= 9) {
    return (
      apenasNumeros.slice(0, 3) +
      "." +
      apenasNumeros.slice(3, 6) +
      "." +
      apenasNumeros.slice(6)
    );
  }

  return (
    apenasNumeros.slice(0, 3) +
    "." +
    apenasNumeros.slice(3, 6) +
    "." +
    apenasNumeros.slice(6, 9) +
    "-" +
    apenasNumeros.slice(9)
  );
}

//(campo de validação de data,cpf, email, telefone)//
function validarCampo(nomeCampo) {
    if (nomeCampo === "data") {
    if (!validarDataNascimento(campoData.value)) {
        mostrarErro(
        campoData,
        erroData,
        "Insira uma data de nascimento válida (DD/MM/AAAA) e que não seja no futuro."
      );
      return false;
    }
    limparErro(campoData, erroData);
    return true;
  }

  if (nomeCampo === "cpf") {
    if (!validarCPF(campoCpf.value)) {
      mostrarErro(
        campoCpf,
        erroCpf,
        "Insira um CPF válido com 11 números."
      );
      return false;
    }
    limparErro(campoCpf, erroCpf);
    return true;
  }

  if (nomeCampo === "email") {
    if (!validarEmail(campoEmail.value)) {
      mostrarErro(
        campoEmail,
        erroEmail,
        "Insira um e-mail válido."
      );
      return false;
    }
    limparErro(campoEmail, erroEmail);
    return true;
  }

  if (nomeCampo === "telefone") {
    if (!validarTelefone(campoTelefone.value)) {
      mostrarErro(
        campoTelefone,
        erroTelefone,
        "Insira um número de telefone válido."
      );
      return false;
    }
    limparErro(campoTelefone, erroTelefone);
    return true;
  }

  return true;
}

// (validação enquanto digita / ao sair de cada campo)//
if (campoData) {
  campoData.addEventListener("input", function () {
    campoData.value = formatarDataNascimento(campoData.value);
    if (campoData.value.length === 10) {
      validarCampo("data");
    } else {
      limparErro(campoData, erroData);
    }
  });

  campoData.addEventListener("blur", function () {
    if (campoData.value.trim() !== "") {
      validarCampo("data");
    }
  });
}

if (campoCpf) {
  campoCpf.addEventListener("input", function () {
    campoCpf.value = formatarCPF(campoCpf.value);
    const digitos = campoCpf.value.replace(/\D/g, "");
     if (digitos.length === 11) {
      validarCampo("cpf");
    } 
    
    else {
      limparErro(campoCpf, erroCpf);
    }
  });

  campoCpf.addEventListener("blur", function () {
     if (campoCpf.value.trim() !== "") {
      validarCampo("cpf");
    }
  });
}

if (campoEmail) {
    campoEmail.addEventListener("input", function () {
      if (campoEmail.value.trim() !== "") {
      validarCampo("email");
    } 
    
    else {
      limparErro(campoEmail, erroEmail);
    }
  });

  campoEmail.addEventListener("blur", function () {
     if (campoEmail.value.trim() !== "") {
      validarCampo("email");
    }
  });
}

if (campoTelefone) {
  campoTelefone.addEventListener("input", function () {
    campoTelefone.value = formatarTelefone(campoTelefone.value);
    const digitos = campoTelefone.value.replace(/\D/g, "");
    if (digitos.length >= 10) {
      validarCampo("telefone");
    } else {
      limparErro(campoTelefone, erroTelefone);
    }
  });

  campoTelefone.addEventListener("blur", function () {
    if (campoTelefone.value.trim() !== "") {
      validarCampo("telefone");
    }
  });
}

//(botoes de cancelamento)//
    const botaoCancelar = document.getElementById("btn-cancelar");
    formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (mensagemSucesso) {
    mensagemSucesso.hidden = true;
  }

   const dataOk = validarCampo("data");
   const cpfOk = validarCampo("cpf");
   const emailOk = validarCampo("email");
   const telefoneOk = validarCampo("telefone");

   const formularioValido = dataOk && cpfOk && emailOk && telefoneOk;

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
    if (botaoSexo) botaoSexo.textContent = "Selecione uma opção ▾";
    if (caixaOpcaoSexo) caixaOpcaoSexo.hidden = true;
  });
}



