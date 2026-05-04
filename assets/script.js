function getChartTypes() {
  // Recupere o status marcado de cada caixa de seleção do tipo caractere.
  const uppercase = document.querySelector('#include-uppercase').checked;
  const lowercase = document.querySelector('#include-lowercase').checked;
  const number = document.querySelector('#include-number').checked;
  const specialCharacter = document.querySelector('#include-special-character').checked;

  // Inicialize uma matriz vazia para armazenar os tipos de caracteres selecionados.
  const charTypes = [];

  // Se a opção "maiúsculas" estiver selecionada, adicione caracteres maiúsculos à matriz charTypes.
  if (uppercase) {
    charTypes.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  }

  // Se a opção "maiúsculas" estiver selecionada, adicione caracteres maiúsculos à matriz charTypes.
  if (lowercase) {
    charTypes.push('abcdefghijklmnopqrstuvwxyz');
  }

  // Se um número for selecionado, adicione caracteres numéricos à matriz charTypes.
  if (number) {
    charTypes.push('0123456789');
  }

  // Se a opção specialCharacter for selecionada, adicione caracteres especiais à matriz charTypes.
  if (specialCharacter) {
    charTypes.push('!@#$%^&*()_-+={}[]|\\/?><:;"\'.,~`');
  }

  // Retorna a matriz dos tipos de caracteres selecionado
  return charTypes;
}

// Função para obter o tamanho de senha desejado.
function getPasswordSize() {
  // Recupere o valor inserido no campo de entrada de tamanho.
  const size = document.querySelector('#size').value;

  // Valide o tamanho: deve ser um número entre 4 e 128.
  if (isNaN(size) || size < 4 || size > 128) {
    // Exibir uma mensagem de erro se o tamanho for inválido.
    message('Tamanho inválido, digite um número entre 4 e 128!', 'danger');
  }

  // Retorna o tamanho validado.
  return size;
}

// Função para gerar uma senha com tamanho e tipos de caracteres especificados.

function generatePassword(size, charTypes) {
  let passwordGenerated = '';
  // Concatenar todos os tipos de caracteres selecionados em uma única string.
  const selectedChars = charTypes.join('');

  // Certifique-se de que haja pelo menos um caractere de cada tipo de caractere selecionado.
  charTypes.forEach(type => {
    passwordGenerated += type[Math.floor(Math.random() * type.length)];
  });

  // Gere os caracteres restantes aleatoriamente a partir dos tipos de caracteres selecionados.
  while (passwordGenerated.length < size) {
    passwordGenerated += selectedChars[Math.floor(Math.random() * selectedChars.length)];
  }

  // Embaralhe a sequência de senhas para aumentar a aleatoriedade.
  passwordGenerated = passwordGenerated.split('').sort(() => Math.random() - 0.5).join('');

  // Retorne a senha gerada
  return passwordGenerated;
}

// Função para exibir uma mensagem usando a biblioteca Toastify.
function message(text, status = 'success') {
  Toastify({
    text: text,
    duration: 2000,
    style: {
      background: status === 'success' ? '#84cc16' : '#dc2626',
      boxShadow: 'none'
    }
  }).showToast();
}


document.querySelector('#generate').addEventListener('click', function () {
  // Obtenha o tamanho de senha desejado
  const size = getPasswordSize();
  // Obtenha os tipos de caracteres selecionados
  const charTypes = getChartTypes();

  // Se o tamanho não for válido, devolva o produto e não prossiga com a compra.
  if (!size) {
    return;
  }

  // Se nenhum tipo de caractere for selecionado, exiba uma mensagem de erro e retorne.
  if (!charTypes.length) {
    message('Selecione pelo menos um tipo de caractere!', 'danger');
    return;
  }

  // Gere a senha com o tamanho e os tipos de caracteres especificados
  const passwordGenerated = generatePassword(size, charTypes);

  // Exibir a senha gerada
  document.querySelector('#password-container').classList.add('show');
  document.querySelector('#password').textContent = passwordGenerated;
});

// Ouvinte de evento para o botão "Copiar"
document.querySelector('#copy').addEventListener('click', function () {
  // Copie a senha gerada para a área de transferência.
  navigator.clipboard.writeText(document.querySelector('#password').textContent);
  // Exibir uma mensagem de sucesso
  message('Senha copiada com sucesso!', 'success');
});