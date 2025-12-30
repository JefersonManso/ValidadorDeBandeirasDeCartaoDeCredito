function validarCartao(numero) {
  // Remove espaços e traços do número
  numero = numero.replace(/\s|-/g, "");

  // Verifica se o número contém apenas dígitos
  if (!/^\d+$/.test(numero)) {
    return { valido: false, bandeira: null };
  }

  // Algoritmo de Luhn para validação
  let soma = 0;
  let deveDobrar = false;
  for (let i = numero.length - 1; i >= 0; i--) {
    let digito = parseInt(numero.charAt(i));
    if (deveDobrar) {
      digito *= 2;
      if (digito > 9) digito -= 9;
    }
    soma += digito;
    deveDobrar = !deveDobrar;
  }

  if (soma % 10 !== 0) {
    return { valido: false, bandeira: null };
  }

  // Determina a bandeira com base nos primeiros dígitos
  let bandeira = null;
  if (numero.startsWith("4")) {
    bandeira = "Visa";
  } else if (/^5[1-5]/.test(numero) || /^2[2-7]/.test(numero)) {
    bandeira = "Mastercard";
  } else if (/^3[47]/.test(numero)) {
    bandeira = "American Express";
  } else if (/^6(?:011|5)/.test(numero)) {
    bandeira = "Discover";
  } else if (/^35(?:2[89]|[3-8][0-9])/.test(numero)) {
    bandeira = "JCB";
  } else if (/^3(?:0[0-5]|[68][0-9])/.test(numero)) {
    bandeira = "Diners Club";
  } else if (/^2014|^2149/.test(numero)) {
    bandeira = "EnRoute";
  } else if (/^8699/.test(numero)) {
    bandeira = "Voyager";
  } else if (/^6062/.test(numero)) {
    bandeira = "Hipercard";
  } else if (/^50/.test(numero)) {
    bandeira = "Aura";
  }
  // Adicione mais bandeiras se necessário

  return { valido: true, bandeira };
}

module.exports = { validarCartao };

// Exemplo de uso
console.log(validarCartao("4024 0071 9931 6174")); // Visa válido
console.log(validarCartao("2014 8250704 7196")); // EnRoute
console.log(validarCartao("86992 6500 53435 5")); // Voyager
console.log(validarCartao("6062 8233 8911 2969")); // Hipercard
console.log(validarCartao("5031 8601 8076 3848")); // Aura
console.log(validarCartao("5222 0011 7298 1440")); // Mastercard válido
console.log(validarCartao("3567 9158 3649 2338")); // JCB
console.log(validarCartao("5042 9339 6862 3869")); // Aura
console.log(validarCartao("6062 8296 7997 3523"));// Hipercard
console.log(validarCartao("3850 545472 3291")); // Diners Club
