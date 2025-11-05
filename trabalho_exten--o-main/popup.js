const frases = [
  "Acredite em você e tudo será possível!",
  "O sucesso é a soma de pequenos esforços repetidos diariamente.",
  "Nunca desista, as grandes conquistas levam tempo.",
  "Você é mais forte do que imagina.",
  "A jornada é difícil, mas o destino vale a pena."
];

// Escolhe uma frase aleatória
const aleatoria = frases[Math.floor(Math.random() * frases.length)];

// Mostra no popup
document.getElementById("frase").textContent = aleatoria;