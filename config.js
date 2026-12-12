/* ÚNICO arquivo que muda de um cliente para outro. O index.html nunca é editado. */
window.CONFIG = {
  titulo: "Match Burger Links",
  logo: "fotos/logo.jpg",
  capa: "fotos/b.jpg",
  sigla: "M",
  nome: "Match <span>Burger</span>",
  chamada: "Hambúrguer artesanal no Conjunto Ceará. Seu match perfeito: amor à primeira mordida.",

  cores: {
    fundo: "#0b0e22", cartao: "#171c3a",
    destaque: "#f2641f", metal: "#c9461a", ouro: "#ffb347",
    texto: "#fff3e0", textoSuave: "#aab0cf",
  },
  fonteTitulo: "Titan One",

  // hambúrguer do topo, de baixo para cima: pao, carne, queijo, bacon, molho, alface, tomate, cebola, tampa
  camadas: ["pao", "carne", "queijo", "bacon", "molho", "tampa"],
  gergelim: false,        // pão brioche liso, como o da casa
  confete: "coracao",     // corações ("match") na explosão e nas luzes do fundo

  pratos: [
    { foto: "fotos/a.jpg", nome: "★ Cheddar & bacon", foco: "72%", top: true },
    { foto: "fotos/b.jpg", nome: "Cheeseburger", foco: "60%" },
    { foto: "fotos/c.jpg", nome: "Combo com fritas", foco: "55%" },
    { foto: "fotos/e.jpg", nome: "Burger + shake", foco: "85%" },
  ],

  links: [
    { icone: "burger", titulo: "Pedir agora", sub: "Cardápio online, delivery ou retirada", url: "https://pedido.brendi.com.br/match-burger", principal: true },
    { icone: "whats", titulo: "Chamar no WhatsApp", sub: "Tire dúvidas e faça seu pedido", url: "https://wa.me/5585991132076" },
    { icone: "mapa", titulo: "Como chegar", sub: "Av. Min. Albuquerque Lima · Conjunto Ceará", url: "https://maps.app.goo.gl/umbgGdQTaMiabaGc9" },
    { icone: "insta", titulo: "Instagram", sub: "@matchburgerbr · 776 seguidores", url: "https://www.instagram.com/matchburgerbr/" },
    { icone: "estrela", titulo: "Avaliações no Google", sub: "Nota 5,0 em 53 avaliações", url: "https://maps.app.goo.gl/umbgGdQTaMiabaGc9" },
  ],

  horario: { abre: 18, fecha: 23.5, fechado: [2], fuso: "America/Fortaleza", resumo: "Quarta a segunda, das 18h às 23h30 · fechado às terças" },
  endereco: "Av. Ministro Albuquerque Lima · Conjunto Ceará I · Fortaleza, CE",
  telefone: "(85) 99113-2076",
};
