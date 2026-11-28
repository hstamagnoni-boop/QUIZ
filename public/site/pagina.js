'use strict';
const params = new URLSearchParams(location.search);
const profile = params.get('perfil');
const select = document.querySelector('#sessoes');
const output = document.querySelector('#tempo');
if (Object.hasOwn(perfisPilates, profile)) {
  const result = perfisPilates[profile];
  document.querySelector('#perfil').textContent = result.selo;
  document.querySelector('#headline').textContent = result.titulo;
  document.querySelector('#conta').textContent = result.conta;
  document.querySelector('#lead').textContent = result.texto;
  select.value = result.dias;
  document.querySelector('#plano-perfil').textContent = result.selo;
  const steps = result.itens.map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  });
  document.querySelector('#plano-passos').replaceChildren(...steps);
  document.querySelector('#plano').hidden = false;
  const prioridade = params.get('prioridade');
  const focos = {
    inicio: 'Comece pelo Dia 1: abra as fichas antes de praticar e confira como a sessão está dividida.',
    rotina: 'Comece pela agenda: separe três horários de 10, 10 e 12 minutos, em dias que você escolher.',
    progresso: 'Comece pelo diário: decida o que vai anotar após cada sessão, além da data da prática.'
  };
  if (Object.hasOwn(focos, prioridade)) {
    document.title = 'Seu relatório · Pilates em Casa';
    document.querySelector('#plano-titulo').textContent = 'Seu relatório personalizado';
    const destaque = document.querySelector('#plano-prioridade');
    destaque.textContent = focos[prioridade];
    destaque.hidden = false;
    const temas = {
      mobilidade: 'Para quem passa muito tempo na mesma posição, a trilha começa com respiração, movimentos da pelve e mobilidade suave.',
      pausa: 'Para reservar um momento seu, o Dia 1 tem 10 minutos, com tempo para se acomodar, respirar, praticar e desacelerar.',
      equilibrio: 'Para praticar controle e equilíbrio, a trilha avança dos apoios no tapete para movimentos de equilíbrio com apoio.',
      forca: 'Para trabalhar abdômen e glúteos em casa, a trilha inclui exercícios de controle do tronco e do quadril, como a ponte de quadril.'
    };
    const tema = params.get('tema');
    if (Object.hasOwn(temas, tema)) {
      const motivacao = document.querySelector('#plano-tema');
      motivacao.textContent = temas[tema];
      motivacao.hidden = false;
    }
    const checkout = document.querySelector('#oferta .cta');
    const reportCta = document.querySelector('#plano-checkout');
    reportCta.href = checkout.getAttribute('href');
    reportCta.textContent = 'Acessar plano';
    const preco = document.querySelector('#preco-front').cloneNode(true);
    preco.removeAttribute('id');
    const taxa = document.querySelector('#taxa-front').cloneNode(true);
    taxa.removeAttribute('id');
    reportCta.closest('.actions').before(preco, taxa);
  }
  const cta = document.querySelector('#hero-cta');
  cta.href = '#plano';
  cta.textContent = result.cta;
}
function updateTotal() {
  const count = Number(select.value);
  const total = minutosPilates.slice(0, count).reduce((sum, minutes) => sum + minutes, 0);
  output.textContent = count === 1 ? total + ' minutos na primeira sessão.' : total + ' minutos no total nas ' + count + ' sessões.';
}
select.addEventListener('change', updateTotal);
updateTotal();
const hero = document.querySelector('.hero');
const offer = document.querySelector('.offer');
const sticky = document.querySelector('.sticky');
function updateSticky() {
  const target = offer.getBoundingClientRect();
  const offerVisible = target.top < innerHeight && target.bottom > 0;
  sticky.classList.toggle('is-visible', hero.getBoundingClientRect().bottom < 0 && !offerVisible);
}
addEventListener('scroll', updateSticky, {passive:true});
addEventListener('resize', updateSticky);
updateSticky();


const fimOferta = Date.parse(ofertaPilates.encerramento);
if (Number.isFinite(fimOferta)) {
  const dataOferta = new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Sao_Paulo'
  }).format(fimOferta);
  const precoOferta = document.querySelector('#preco-front strong').textContent;
  const avisosOferta = [...document.querySelectorAll('[data-oferta-prazo]')].map(aviso => {
    const mensagem = document.createElement('span');
    const contador = document.createElement('span');
    contador.className = 'oferta-contador';
    contador.setAttribute('role', 'timer');
    contador.setAttribute('aria-label', 'Tempo restante da oferta');
    aviso.append(mensagem, contador);
    aviso.hidden = false;
    return {mensagem, contador};
  });
  const checkout = document.querySelector('#oferta .cta');
  const checkoutRelatorio = document.querySelector('#plano-checkout');
  function exibirPrazo() {
    const segundos = Math.max(0, Math.ceil((fimOferta - Date.now()) / 1000));
    const encerrada = segundos === 0;
    const dias = Math.floor(segundos / 86400);
    const horas = Math.floor(segundos / 3600) % 24;
    const minutos = Math.floor(segundos / 60) % 60;
    const relogio = [horas, minutos, segundos % 60].map(valor => String(valor).padStart(2, '0')).join(':');
    for (const {mensagem, contador} of avisosOferta) {
      mensagem.textContent = encerrada
        ? 'Oferta de ' + precoOferta + ' encerrada.'
        : 'Oferta de ' + precoOferta + ' até ' + dataOferta + ' (horário de Brasília).';
      contador.hidden = encerrada;
      contador.textContent = (dias ? dias + (dias === 1 ? ' dia · ' : ' dias · ') : '') + relogio;
    }
    if (encerrada) {
      checkout.hidden = true;
      checkoutRelatorio.hidden = true;
      const avisoCheckout = document.querySelector('#PLACEHOLDER-CHECKOUT');
      if (avisoCheckout) avisoCheckout.hidden = true;
    }
    return encerrada;
  }
  if (!exibirPrazo()) {
    const atualizacao = setInterval(() => { if (exibirPrazo()) clearInterval(atualizacao); }, 1000);
  }
}

