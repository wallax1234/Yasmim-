/* ==========================================
   PROJETO YASMIM ❤️
========================================== */

const dataNamoro = new Date("2026-05-10T00:00:00");

const typing = document.getElementById("typing");
const startBtn = document.getElementById("startBtn");
const stars = document.getElementById("stars");
const chapterSection = document.getElementById("chapter");

window.scrollTo(0, 0);
document.body.classList.add("locked");

const frases = [
  "Existe uma pessoa...",
  "...que conseguiu transformar...",
  "...dias comuns...",
  "...nos melhores dias da minha vida.",
];

let fraseAtual = 0;

function escreverTexto(texto, callback) {
  typing.textContent = "";
  let i = 0;

  const intervalo = setInterval(() => {
    typing.textContent += texto.charAt(i);
    i++;

    if (i >= texto.length) {
      clearInterval(intervalo);
      setTimeout(callback, 1800);
    }
  }, 45);
}

function iniciarFrases() {
  escreverTexto(frases[fraseAtual], () => {
    fraseAtual = (fraseAtual + 1) % frases.length;
    iniciarFrases();
  });
}

iniciarFrases();

function criarEstrela() {
  const estrela = document.createElement("div");
  estrela.className = "star";

  estrela.style.left = Math.random() * 100 + "vw";
  estrela.style.top = Math.random() * 100 + "vh";
  estrela.style.animationDuration = 8 + Math.random() * 8 + "s";
  estrela.style.opacity = Math.random();

  stars.appendChild(estrela);

  setTimeout(() => {
    estrela.remove();
  }, 16000);
}

setInterval(criarEstrela, 200);

function atualizarContador() {
  const agora = new Date();
  const diferenca = agora - dataNamoro;

  if (diferenca < 0) return;

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = dias;
  document.getElementById("hours").textContent = horas;
  document.getElementById("minutes").textContent = minutos;
  document.getElementById("seconds").textContent = segundos;
}

setInterval(atualizarContador, 1000);
atualizarContador();

startBtn.addEventListener("click", () => {
  document.body.classList.remove("locked");
  chapterSection.scrollIntoView({ behavior: "smooth" });
});

const cartinhas = [
  {
    icone: "🌙",
    titulo: "...estiver com saudade",
    texto:
      "Se a distância ou a correria do dia apertar, lembra que o meu pensamento tá sempre com você. A gente logo se vê e mata toda essa saudade.",
  },
  {
    icone: "✨",
    titulo: "...precisar sorrir",
    texto:
      "Lembra das nossas conversas bobas, das risadas sem hora pra acabar e de como você deixa tudo mais leve só de estar por perto.",
  },
  {
    icone: "🌧️",
    titulo: "...tiver um dia difícil",
    texto:
      "Você não precisa carregar tudo sozinha. Respira fundo, faz no seu tempo e conta comigo sempre pra o que der e vier.",
  },
  {
    icone: "💍",
    titulo: "...pensar no nosso futuro",
    texto:
      "Esses seis meses são só o começo de uma história que eu quero continuar escrevendo com você em cada fase.",
  },
];

const letterModal = document.getElementById("letterModal");

function abrirCarta(indice) {
  const carta = cartinhas[indice];
  if (!carta) return;

  document.getElementById("letterBadge").textContent = carta.icone;
  document.getElementById("letterTitle").textContent = carta.titulo;
  document.getElementById("letterBody").textContent = carta.texto;

  letterModal.classList.add("active");
}

function fecharCarta(e) {
  if (e) e.stopPropagation();
  letterModal.classList.remove("active");
}

function openPhoto(el) {
  const img = el.querySelector("img").src;
  const text = el.querySelector("p").textContent;

  document.getElementById("modalImg").src = img;
  document.getElementById("modalText").textContent = text;
  document.getElementById("photoModal").classList.add("active");
}

function closePhoto(e) {
  if (e) e.stopPropagation();
  document.getElementById("photoModal").classList.remove("active");
}

const catalogo = {
  meses: [
    {
      capa: "capas/capa1.jpg",
      musica: "musicas/musica1.mp3",
      titulo: "See You Again - Tyler, The Creator 🌻",
      mensagem: "Porque toda vez que fecho os olhos, é você que eu vejo ❤️",
      letra: [],
    },
    {
      capa: "capas/capa2.jpg",
      musica: "musicas/musica2.mp3",
      titulo: "Join Me in Death - HIM ✨",
      mensagem: "Uma lembrança especial do segundo mês ao seu lado.",
      letra: [],
    },
    {
      capa: "capas/capa3.jpg",
      musica: "musicas/musica3.mp3",
      titulo: "Quando bate aquela saudade",
      mensagem: "Cada música guarda um pedacinho da nossa história.",
      letra: [],
    },
    {
      capa: "capas/capa4.jpg",
      musica: "musicas/musica4.mp3",
      titulo: "something about you 🌙",
      mensagem: "Mais um mês descobrindo o quanto eu gosto de você.",
      letra: [],
    },
    {
      capa: "capas/capa5.jpg",
      musica: "musicas/musica5.mp3",
      titulo: "life goes on 🎶",
      mensagem: "Quase chegando lá e cada dia ficando ainda melhor.",
      letra: [],
    },
    {
      capa: "capas/capa6.jpg",
      musica: "musicas/musica6.mp3",
      titulo: "idiota 💍",
      mensagem: "Seis meses celebrando nós dois e tudo o que ainda vem.",
      letra: [],
    },
  ],
  extra: [
    {
      capa: "capas/capa-extra1.jpg",
      musica: "musicas/musica-extra1.mp3",
      titulo: "Louise ✨",
      mensagem: "Um espaço só pras ideias que não couberam no calendário.",
      letra: [],
    },
    {
      capa: "capas/capa-extra2.jpg",
      musica: "musicas/musica-extra2.mp3",
      titulo: "Lado B #2 🌙",
      mensagem: "Mais uma faixa bônus pra guardar com a gente.",
      letra: [],
    },
  ],
};

const musicas = catalogo.meses;

const letrasEmbutidas = {
  meses: [
    [
      { tempo: 0.24, texto: "Okay, okay, okay, okay" },
      { tempo: 1.56, texto: "Okay, okay, oh" },
      { tempo: 3.06, texto: "You live in my dream state" },
      { tempo: 6.09, texto: "Relocate my fantasy" },
      { tempo: 9.12, texto: "I stay in reality" },
      { tempo: 12.29, texto: "You live in my dream state" },
      { tempo: 15.18, texto: "Any time I count sheep" },
      { tempo: 17.97, texto: "That's the only time we make up, make up" },
      { tempo: 21.04, texto: "You exist behind my eyelids, my eyelids" },
      { tempo: 24.03, texto: "Now I don't wanna wake up" },
      { tempo: 27.45, texto: "20/20, 20/20 vision" },
      { tempo: 30.28, texto: "Cupid hit me, cupid hit me with precision" },
      { tempo: 32.95, texto: "I wonder if you look both ways" },
      { tempo: 35.9, texto: "When you cross my mind (Yeah), I said, I said" },
      { tempo: 39.48, texto: "I'm sick of, sick of, sick of, sick of chasing" },
      { tempo: 42.33, texto: "You're the one that's always running through my daydream, I" },
      { tempo: 45.86, texto: "I can only see your face when I close my eyes" },
      { tempo: 51.11, texto: "Can I get a kiss?" },
      { tempo: 53.58, texto: "And can you make it last forever?" },
      { tempo: 56.69, texto: "I said I'm 'bout to go to war" },
      { tempo: 59.51, texto: "And I don't know if I'ma see you again" },
      { tempo: 63.48, texto: "Can I get a kiss? (Can I)" },
      { tempo: 65.8, texto: "And can you make it last forever? (Can you)" },
      { tempo: 68.95, texto: "I said I'm 'bout to go to war ('Bout to)" },
      { tempo: 72.25, texto: "And I don't know if I'ma see you again" },
      { tempo: 74.65, texto: "(Uh, switch it up)" },
      { tempo: 75.77, texto: "I said, okay, okay, okay, okidokie, my infatuation" },
      { tempo: 79.47, texto: "Is translatin' to another form of what you call it? (Love)" },
      { tempo: 82.54, texto: "Oh yeah, oh yeah, oh yeah, I ain't met you" },
      { tempo: 84.38, texto: "I've been looking, stuck here waiting for I" },
      { tempo: 86.27, texto: "Stop the chasing, like an alcoholic" },
      { tempo: 88.58, texto: "You don't understand me, what the fuck do you mean?" },
      { tempo: 91.24, texto: "It's them rose tinted cheeks, yeah it's them dirt-colored eyes" },
      { tempo: 94.54, texto: "Sugar honey iced tea, bumblebee on the scene" },
      { tempo: 97.39, texto: "Yeah I'd give up my bakery to have a piece of your pie" },
      { tempo: 100.56, texto: "Yugh!" },
      { tempo: 100.73, texto: "20/20, 20/20 vision" },
      { tempo: 103.47, texto: "Cupid hit me, cupid hit me with precision" },
      { tempo: 106.32, texto: "I wonder if you look both ways" },
      { tempo: 109.07, texto: "When you cross my mind, I said, I said" },
      { tempo: 112.8, texto: "I'm sick of, sick of, sick of, sick of chasing" },
      { tempo: 115.87, texto: "You're the one that's always running through my daydream, I" },
      { tempo: 119.23, texto: "I can only see your face when I close my eyes" },
      { tempo: 124.06, texto: "(So)" },
      { tempo: 124.47, texto: "Can I get a kiss? (Can I get a kiss?)" },
      { tempo: 126.91, texto: "And can you make it last forever? (Oh, forever)" },
      { tempo: 130.09, texto: "I said I'm 'bout to go to war (Go to war)" },
      { tempo: 133.44, texto: "I don't know if I'ma see you again (See you again)" },
      { tempo: 136.72, texto: "Can I get a kiss? (Can I)" },
      { tempo: 139.08, texto: "And can you make it last forever? (Can you)" },
      { tempo: 142.22, texto: "I said I'm 'bout to go to war ('Bout to)" },
      { tempo: 145.34, texto: "And I don't know if I'ma see you again" },
      { tempo: 149.75, texto: "Okay, okay, okay, okay, okay, okay, okay, oh (La la, la la la la, la la)" },
      { tempo: 152.73, texto: "Okay, okay, okay, okay, okay, okay, okay, oh (La la, la la la la, la la)" },
      { tempo: 155.8, texto: "Okay, okay, okay, okay, okay, okay, okay, oh (La la, la la la la, la la)" },
      { tempo: 158.99, texto: "Okay, okay, okay, okay, okay, oh (La la, la la la la, la la)" },
      { tempo: 161.1, texto: "One more time?" },
    ],
    [
      { tempo: 4.7, texto: "Baby, join me in death" },
      { tempo: 13.41, texto: "Baby, join me in death" },
      { tempo: 22.02, texto: "Baby, join me in death" },
      { tempo: 30.13, texto: "We are so young" },
      { tempo: 32.8, texto: "Our lives have just begun" },
      { tempo: 37.29, texto: "But already we are considering" },
      { tempo: 41.87, texto: "To escape from this world" },
      { tempo: 45.75, texto: "And we've waited, too, for so long" },
      { tempo: 50.3, texto: "For this moment to come" },
      { tempo: 54.03, texto: "We're so anxious to be together" },
      { tempo: 58.24, texto: "Together in death, whoa, whoa" },
      { tempo: 64.26, texto: "Won't you die tonight for love? (Baby, join me in death)" },
      { tempo: 72.69, texto: "Won't you die? (Baby, join me in death)" },
      { tempo: 81.09, texto: "Won't you die tonight for love? (Baby, join me in death)" },
      { tempo: 93.2, texto: "This world is a cruel place" },
      { tempo: 96.39, texto: "And we're here only to lose" },
      { tempo: 100.46, texto: "So before life tears us apart let" },
      { tempo: 104.54, texto: "Death bless me with you, whoa, whoa" },
      { tempo: 110.79, texto: "Won't you die tonight for love? (Baby, join me in death)" },
      { tempo: 118.89, texto: "Will you die? (Baby, join me in death)" },
      { tempo: 127.63, texto: "Won't you die tonight for love? (Baby, join me in death)" },
      { tempo: 136.7, texto: "Join me in death (ah, ooh), whoa, whoa, ho" },
      { tempo: 148.06, texto: "This life ain't worth living" },
      { tempo: 156.59, texto: "This life, it ain't worth living" },
      { tempo: 161.07, texto: "(Join me, join me)" },
      { tempo: 165.29, texto: "This life ain't worth living (join me, join me)" },
      { tempo: 169.74, texto: "(Join me, join me)" },
      { tempo: 173.2, texto: "This life ain't worth living" },
      { tempo: 178.01, texto: "Won't you die tonight for love? (Baby, join me in death)" },
      { tempo: 186.49, texto: "So, would you die? (Baby, join me in death)" },
      { tempo: 195.01, texto: "Won't you die tonight for love? (Baby, join me in death)" },
      { tempo: 203.42, texto: "Baby, join me in death, ah" },
    ],
    [
      { tempo: 61.75, texto: "É você que tem" },
      { tempo: 66.17, texto: "Os olhos tão gigantes" },
      { tempo: 71.38, texto: "E a boca tão gostosa" },
      { tempo: 76.79, texto: "Eu não vou aguentar" },
      { tempo: 84.04, texto: "Senta aqui do lado" },
      { tempo: 87.43, texto: "E tira logo a roupa" },
      { tempo: 92.88, texto: "E esquece o que não importa" },
      { tempo: 98.16, texto: "Nem vamos conversar" },
      { tempo: 104.72, texto: "Olha bem, mulher" },
      { tempo: 108.98, texto: "Eu vou te ser sincero" },
      { tempo: 114.12, texto: "Quero te ver de branco" },
      { tempo: 119.27, texto: "Quero te ver no altar" },
      { tempo: 125.9, texto: "Não tem medo, não" },
      { tempo: 130.38, texto: "Eu sei, vai dar errado" },
      { tempo: 135.33, texto: "A gente fica longe" },
      { tempo: 140.57, texto: "E volta a namorar depois" },
      { tempo: 147.97, texto: "Olha bem, mulher (olha bem, mulher)" },
      { tempo: 151.42, texto: "Eu vou te ser sincero" },
      { tempo: 157.09, texto: "Eu tô com uma vontade danada" },
      { tempo: 160.33, texto: "De te entregar todos beijos que eu não te dei" },
      { tempo: 167.22, texto: "E eu tô com uma saudade apertada" },
      { tempo: 171.37, texto: "De ir dormir bem cansado" },
      { tempo: 173.93, texto: "E de acordar do teu lado pra te dizer" },
      { tempo: 178.73, texto: "Que eu te amo" },
      { tempo: 183.44, texto: "Que eu te amo demais" },
      { tempo: 202.23, texto: "Olha bem, mulher" },
      { tempo: 205.19, texto: "Eu vou te ser sincero" },
      { tempo: 210.3, texto: "Quero te ver de branco" },
      { tempo: 215.89, texto: "Quero te ver no altar" },
      { tempo: 222.66, texto: "Não tem medo, não" },
      { tempo: 226.26, texto: "A gente fica longe" },
      { tempo: 231.34, texto: "A gente até se esconde" },
      { tempo: 236.54, texto: "E volta a namorar depois" },
      { tempo: 243.94, texto: "Que é você que tem (é você que tem)" },
      { tempo: 247.63, texto: "Os olhos tão gigantes" },
      { tempo: 252.97, texto: "E a boca tão gostosa" },
      { tempo: 258.28, texto: "Eu não vou aguentar" },
      { tempo: 264.8, texto: "Olha bem, mulher" },
      { tempo: 268.94, texto: "Eu vou te ser sincero" },
      { tempo: 274.2, texto: "Eu tô com uma vontade danada" },
      { tempo: 277.57, texto: "De te entregar todos os beijos que eu não te dei" },
      { tempo: 284.56, texto: "E eu tô com uma saudade apertada" },
      { tempo: 288.78, texto: "De ir dormir bem cansado" },
      { tempo: 291.27, texto: "E de acordar do teu lado pra te dizer" },
      { tempo: 296.04, texto: "Que eu te amo" },
      { tempo: 300.71, texto: "Que eu te amo demais" },
      { tempo: 326.84, texto: "Eu tô com uma vontade danada" },
      { tempo: 331.2, texto: "De te entregar todos os beijos que eu não te dei" },
      { tempo: 338.13, texto: "E eu tô com uma saudade apertada" },
      { tempo: 341.73, texto: "De ir dormir bem cansado" },
      { tempo: 344.75, texto: "E de acordar do teu lado" },
      { tempo: 346.85, texto: "Pra te dizer que eu te amo" },
      { tempo: 349.21, texto: "Que eu te amo demais" },
    ],
    [
      { tempo: 0.34, texto: "In the car, cruising around with you" },
      { tempo: 4.01, texto: "And my baby, you know that I got you" },
      { tempo: 7.67, texto: "Hit the road, I'm taking off with you" },
      { tempo: 10.86, texto: "Not in a hurry, there's something about you, oh" },
      { tempo: 15.37, texto: "Leave the car at the valet (cash only)" },
      { tempo: 22.67, texto: "Check me in, pop the champagne (Dom Pérignon)" },
      { tempo: 29.53, texto: "Pour me a glass, she's got good taste (so good)" },
      { tempo: 36.7, texto: "Take off our clothes by the fireplace (sexy, yeah)" },
      { tempo: 44.53, texto: "She looks just like a dream" },
      { tempo: 48.3, texto: "The prettiest girl I've ever seen" },
      { tempo: 52.32, texto: "From the cover of a magazine" },
      { tempo: 58.03, texto: "In the car, cruising around with you" },
      { tempo: 61.34, texto: "And my baby, you know that I got you" },
      { tempo: 65.14, texto: "Hit the road, I'm taking off with you" },
      { tempo: 68.51, texto: "Not in a hurry, there's something about you, oh" },
      { tempo: 73.06, texto: "We stayed up all night and slept 'til noon" },
      { tempo: 80.08, texto: "It's so nice to wake up next to you" },
      { tempo: 87.46, texto: "Let's start the day with breakfast in bed" },
      { tempo: 94.39, texto: "Think I'm gonna love you 'til I'm dead" },
      { tempo: 101.47, texto: "I can't wait to buy you things" },
      { tempo: 105.75, texto: "A brand new diamond ring" },
      { tempo: 108.68, texto: "This is more than just a fling" },
      { tempo: 115.34, texto: "In the car, cruising around with you" },
      { tempo: 118.92, texto: "And my baby, you know that I got you" },
      { tempo: 122.62, texto: "Hit the road, I'm taking off with you" },
      { tempo: 126.18, texto: "Not in a hurry, there's something about you, oh" },
      { tempo: 130.87, texto: "There's something about you, girl" },
      { tempo: 134.44, texto: "There's something about you, oh" },
      { tempo: 138.36, texto: "Something about you" },
      { tempo: 141.75, texto: "Something about..." },
    ],
    [
      {
        tempo: 1,
        texto: "Borahae 💜",
      },
    ],
    [
  { tempo: 7.98, texto: "Todo mundo tentou me alertar, eu agradeço" },
  { tempo: 11.35, texto: "Mas eu já não estava aqui" },
  { tempo: 14.94, texto: "Me perdi em nós e gostei mais de você" },
  { tempo: 18.4, texto: "Do que você gostou de mim" },
  { tempo: 21.19, texto: "E tudo certo" },
  { tempo: 22.32, texto: "Porque as noites com você são boas" },
  { tempo: 25.78, texto: "Enchendo a cara e falando mal das mesmas pessoas" },
  { tempo: 29.55, texto: "Talvez você se vá antes que o sol levante, mas" },
  { tempo: 35.72, texto: "Eu vou te amar como um idiota ama" },
  { tempo: 39.41, texto: "Vou te pendurar num quadro bem do lado da minha cama" },
  { tempo: 43.62, texto: "Eu espero enquanto você vive" },
  { tempo: 46.99, texto: "Mas não esquece que a gente existe" },
  { tempo: 50.37, texto: "Eu vou te beijar como um idiota beija" },
  { tempo: 53.95, texto: "Vou me preparar pro dia em que você já não me queira" },
  { tempo: 58.14, texto: "Mas enquanto você não se cansa" },
  { tempo: 61.61, texto: "Eu vou te amar como um idiota ama" },
  { tempo: 73.45, texto: "Conhecia todos os teus jeitos de trapaça" },
  { tempo: 76.81, texto: "Infelizmente eu caí" },
  { tempo: 80.49, texto: "Me perdi no centro dessa cara bonita" },
  { tempo: 83.76, texto: "É tão difícil de sair" },
  { tempo: 86.48, texto: "Mas tudo certo" },
  { tempo: 87.94, texto: "Porque as noites com você são boas" },
  { tempo: 90.88, texto: "Enchendo a cara e falando mal das mesmas pessoas" },
  { tempo: 94.62, texto: "Talvez você se vá antes que o sol levante, mas" },
  { tempo: 101.05, texto: "Eu vou te amar como um idiota ama" },
  { tempo: 104.86, texto: "Vou te pendurar num quadro bem do lado da minha cama" },
  { tempo: 108.91, texto: "Eu espero enquanto você vive" },
  { tempo: 112.15, texto: "Mas não esquece que a gente existe" },
  { tempo: 115.55, texto: "Eu vou te beijar como um idiota beija" },
  { tempo: 119.33, texto: "Vou me preparar pro dia em que você já não me queira" },
  { tempo: 123.48, texto: "Mas enquanto você não se cansa" },
  { tempo: 126.94, texto: "Eu vou te amar como um idiota ama" },
  { tempo: 131.39, texto: "Uh-uh-uh" },
    { tempo: 135.12, texto: "Idiota" },
  { tempo: 137.64, texto: "Se eu me ferir no processo, eu me resolvo, tudo certo" },
  { tempo: 141.78, texto: "Em qualquer sombra eu descanso" },
  { tempo: 145.55, texto: "A gente tem a dor parecida nessa vida" },
  { tempo: 149.03, texto: "Por isso eu gosto tanto" },
  { tempo: 154.33, texto: "Hey!" },
  { tempo: 155.78, texto: "Eu vou te amar como um idiota (eu vou te amar)" },
  { tempo: 162.35, texto: "Eu vou te amar como um idiota" },
  { tempo: 169.35, texto: "Eu vou te amar como um idiota" },
    ],
[
      ],
  ],
  extra: [
    [
      { tempo: 0.22, texto: "And, uh, there's a song there, that's, that's coming from, you know, from inside me" },
      { tempo: 23.33, texto: "Louise, she just wasn't thinking" },
      { tempo: 27.48, texto: "When she climbed into his bed" },
      { tempo: 31.37, texto: "She only wanted to lie beside him" },
      { tempo: 36.05, texto: "To hell with his best friend" },
      { tempo: 40.2, texto: "She woke him up and she whispered" },
      { tempo: 44.03, texto: "But the answer wasn't good" },
      { tempo: 46.87, texto: "\"Whatever made you think I would ever love you" },
      { tempo: 52.96, texto: "Even if I could?\"" },
      { tempo: 56.45, texto: "Louise (Louise)" },
      { tempo: 59.83, texto: "You can't be anybody's friend" },
      { tempo: 63.95, texto: "Louise (Louise)" },
      { tempo: 69.24, texto: "I'll love you 'til I'm dead" },
      { tempo: 72.2, texto: "Louise (Louise)" },
      { tempo: 76.46, texto: "Not even if she likes the way you dance" },
      { tempo: 80.57, texto: "Louise never heard about puppy love" },
      { tempo: 84.81, texto: "'Cause they don't know that term in France" },
      { tempo: 89.58, texto: "She came from across the country" },
      { tempo: 93.75, texto: "Just to stare into her phone" },
      { tempo: 97.81, texto: "She came to the same apartment" },
      { tempo: 101.73, texto: "She only wanted to be left alone" },
      { tempo: 105.91, texto: "And she could catch anybody's attention" },
      { tempo: 110.37, texto: "But it never won her friends" },
      { tempo: 114.49, texto: "Love could kick you out on the streets" },
      { tempo: 118.69, texto: "But it never paid your rent" },
      { tempo: 124.19, texto: "Louise (Louise)" },
      { tempo: 126.12, texto: "You can't be anybody's friend" },
      { tempo: 131.03, texto: "Louise (Louise)" },
      { tempo: 135.58, texto: "I'll love you 'til I'm dead" },
      { tempo: 142.75, texto: "Louise (Louise)" },
      { tempo: 142.75, texto: "Not even if she likes the way you dance" },
      { tempo: 147.9, texto: "Louise never heard about puppy love" },
      { tempo: 151.29, texto: "'Cause they don't know that term in France" },
      { tempo: 163.82, texto: "Get it, get it done, and, uh" },
    ],
  ],

};

function aplicarLetras(dados) {
  if (!dados) return;

  const listaMeses = Array.isArray(dados) ? dados : dados.meses;
  if (Array.isArray(listaMeses)) {
    listaMeses.forEach((linhas, i) => {
      if (catalogo.meses[i] && Array.isArray(linhas) && linhas.length > 0) {
        catalogo.meses[i].letra = linhas;
      }
    });
  }

  if (!Array.isArray(dados) && Array.isArray(dados.extra)) {
    const ehArrayDeListas = Array.isArray(dados.extra[0]);
    if (ehArrayDeListas) {
      dados.extra.forEach((linhas, i) => {
        if (catalogo.extra[i] && Array.isArray(linhas) && linhas.length > 0) {
          catalogo.extra[i].letra = linhas;
        }
      });
    } else if (catalogo.extra[0] && dados.extra.length > 0) {
      catalogo.extra[0].letra = dados.extra;
    }
  }
}

let letrasCarregadas = false;
let promessaLetras = null;

function carregarLetras() {
  aplicarLetras(letrasEmbutidas);

  if (letrasCarregadas) return Promise.resolve();
  if (promessaLetras) return promessaLetras;

  promessaLetras = fetch("letras.json", { cache: "no-store" })
    .then((resp) => (resp.ok ? resp.json() : null))
    .then((dados) => {
      if (dados) {
        aplicarLetras(dados);
      }
      letrasCarregadas = true;
    })
    .catch(() => {})
    .finally(() => {
      promessaLetras = null;
    });

  return promessaLetras;
}

carregarLetras();

const musicOverlay = document.getElementById("musicOverlay");
const audio = document.getElementById("audio");
const lyricPrev = document.getElementById("lyricPrev");
const lyricCurrent = document.getElementById("lyricCurrent");
const lyricNext = document.getElementById("lyricNext");

let fadeInterval = null;
let faixaAtual = null;
let linhaAtualIndice = -1;

function atualizarLetra() {
  if (!faixaAtual || !faixaAtual.letra || faixaAtual.letra.length === 0) return;

  const tempoAtual = audio.currentTime;
  const linhas = faixaAtual.letra;

  let indiceEncontrado = 0;
  for (let i = 0; i < linhas.length; i++) {
    if (tempoAtual >= linhas[i].tempo) {
      indiceEncontrado = i;
    } else {
      break;
    }
  }

  if (indiceEncontrado !== linhaAtualIndice) {
    linhaAtualIndice = indiceEncontrado;

    lyricPrev.textContent =
      indiceEncontrado > 0 ? linhas[indiceEncontrado - 1].texto : "";

    lyricCurrent.style.animation = "none";
    void lyricCurrent.offsetWidth;
    lyricCurrent.style.animation = "";
    lyricCurrent.textContent = linhas[indiceEncontrado].texto;

    lyricNext.textContent =
      indiceEncontrado < linhas.length - 1
        ? linhas[indiceEncontrado + 1].texto
        : "";
  }
}

audio.addEventListener("timeupdate", atualizarLetra);

async function reproduzirFaixa(faixa) {
  if (!faixa) return;
  await carregarLetras();

  faixaAtual = faixa;
  linhaAtualIndice = -1;

  if (fadeInterval) {
    clearInterval(fadeInterval);
    fadeInterval = null;
  }

  document.getElementById("playerImage").src = faixa.capa;
  document.getElementById("playerTitle").textContent = faixa.titulo;
  document.getElementById("playerText").textContent = faixa.mensagem;

  lyricPrev.textContent = "";
  lyricCurrent.textContent = "♪ ♪ ♪";
  lyricNext.textContent = faixa.letra[0] ? faixa.letra[0].texto : "";

  musicOverlay.classList.add("active");

  audio.pause();
  audio.currentTime = 0;
  audio.src = faixa.musica;
  audio.volume = 0;
  audio.play().catch(() => {});

  let volume = 0;
  fadeInterval = setInterval(() => {
    volume = Math.min(1, Number((volume + 0.05).toFixed(2)));
    audio.volume = volume;

    if (volume >= 1) {
      clearInterval(fadeInterval);
      fadeInterval = null;
    }
  }, 100);
}

function abrirMusica(indice) {
  reproduzirFaixa(catalogo.meses[indice]);
}

function abrirMusicaExtra(indice = 0) {
  reproduzirFaixa(catalogo.extra[indice]);
}

function fecharMusica() {
  if (fadeInterval) {
    clearInterval(fadeInterval);
    fadeInterval = null;
  }

  musicOverlay.classList.remove("active");
  audio.pause();
  audio.currentTime = 0;
  faixaAtual = null;
  linhaAtualIndice = -1;
}

function mostrarAba(aba) {
  const abaMeses = document.getElementById("aba-meses");
  const abaExtra = document.getElementById("aba-extra");
  const titulo = document.getElementById("musicTitle");
  const subtitulo = document.getElementById("musicSubtitle");

  const ehExtra = aba === "extra";

  if (abaMeses) {
    abaMeses.hidden = ehExtra;
    abaMeses.style.display = ehExtra ? "none" : "flex";
  }

  if (abaExtra) {
    abaExtra.hidden = !ehExtra;
    abaExtra.style.display = ehExtra ? "block" : "none";
  }

  if (titulo) {
    titulo.textContent = ehExtra
      ? "✨ Lado B — Faixas Extras"
      : "🎵 6 Músicas pros Nossos 6 Meses";
  }

  if (subtitulo) {
    subtitulo.textContent = ehExtra
      ? "As faixas bônus que não cabiam só no calendário ❤️"
      : "Cada disco guarda um pedacinho da nossa história ❤️";
  }

  document.querySelectorAll(".music-tab").forEach((btn) => {
    btn.classList.toggle("ativa", btn.dataset.aba === aba);
  });
}
