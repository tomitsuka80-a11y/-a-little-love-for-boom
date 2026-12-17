const translations = {
  pt: {
    navWall:"Mural",navLetters:"Cartas",navProjects:"Projetos",navGallery:"Galeria",navAbout:"Sobre",
    eyebrow:"✦ PROJETO INDEPENDENTE DE FÃS ✦",heroTitle:"Um pouquinho de amor<br>para o Boom",
    heroText:"Um cantinho delicado onde fãs do mundo todo deixam assinaturas, cartas e lembranças para Boom Tharatorn.",
    signButton:"Assinar o mural",letterButton:"Escrever uma carta",heroNote:"Feito por fãs, com carinho e respeito.",photoCaption:"Com carinho, para Boom ♡",
    stripText:"Pequenas mensagens podem formar uma grande demonstração de carinho.",
    wallEyebrow:"UM MURAL FEITO DE CARINHO",wallTitle:"Deixe sua marquinha por aqui",wallText:"Escreva uma mensagem gentil para fazer parte deste projeto coletivo.",
    nameLabel:"Seu nome ou apelido",messageLabel:"Sua mensagem",sendSignature:"Enviar assinatura",
    localNotice:"Prévia demonstrativa: as mensagens ficam salvas somente neste navegador. Para publicar mensagens para todos, será necessário conectar um banco de dados e moderação.",
    recentMessages:"Mensagens neste dispositivo",emptyWall:"Seu mural ainda está esperando as primeiras mensagens.",
    lettersEyebrow:"PALAVRAS COM CARINHO",lettersTitle:"Cartas para Boom",lettersText:"Um espaço para reunir palavras de apoio, gratidão e incentivo.",
    letterCardTitle:"Toda mensagem tem seu valor",letterCardText:"As cartas podem ser reunidas pelas organizadoras em uma homenagem especial. Antes de compartilhar qualquer mensagem, confirme que a pessoa autora concorda com a publicação.",leaveMessage:"Deixar uma mensagem →",
    projectsEyebrow:"JUNTOS, COM CRIATIVIDADE",projectsTitle:"Nossos projetos",projectsText:"Ideias criadas pela comunidade para demonstrar apoio de formas especiais.",
    projectOne:"Mensagens coletivas",projectOneText:"Uma coleção de recadinhos enviados pelos fãs.",projectTwo:"Homenagens digitais",projectTwoText:"Artes e publicações feitas com carinho.",projectThree:"Ações da comunidade",projectThreeText:"Iniciativas acessíveis, colaborativas e respeitosas.",
    galleryEyebrow:"MOMENTOS ESPECIAIS",galleryTitle:"Galeria",galleryText:"Um espaço para fotografias oficiais, registros de eventos e imagens compartilhadas com autorização.",
    galleryCaption:"Um carinho especial ♡",gallerySoon:"Mais momentos serão adicionados aqui.",galleryCredit:"Lembre-se de incluir os créditos e respeitar as permissões de uso.",
    aboutEyebrow:"SOBRE O PROJETO",aboutTitle:"Feito por fãs, com carinho",aboutText:"A Little Love for Boom é uma iniciativa independente criada por fãs para reunir mensagens positivas, cartas e projetos dedicados a Boom Tharatorn. Este site não é oficial e não possui vínculo com o artista, sua equipe ou sua agência.",
    footerText:"Um projeto independente de fãs • Feito com carinho ♡",backTop:"Voltar ao início ↑"
  },
  en: {
    navWall:"Guestbook",navLetters:"Letters",navProjects:"Projects",navGallery:"Gallery",navAbout:"About",
    eyebrow:"✦ INDEPENDENT FAN PROJECT ✦",heroTitle:"A little love<br>for Boom",
    heroText:"A gentle little place where fans from around the world can leave signatures, letters and memories for Boom Tharatorn.",
    signButton:"Sign the guestbook",letterButton:"Write a letter",heroNote:"Made by fans, with kindness and respect.",photoCaption:"With love, for Boom ♡",
    stripText:"Little messages can become a big expression of love.",
    wallEyebrow:"A GUESTBOOK MADE WITH LOVE",wallTitle:"Leave your little mark",wallText:"Write a kind message and become part of this community project.",
    nameLabel:"Your name or nickname",messageLabel:"Your message",sendSignature:"Submit signature",
    localNotice:"Demo preview: messages are saved only in this browser. To publish messages for everyone, a database and moderation need to be connected.",
    recentMessages:"Messages on this device",emptyWall:"This guestbook is waiting for its first messages.",
    lettersEyebrow:"WORDS FROM THE HEART",lettersTitle:"Letters for Boom",lettersText:"A space to gather words of support, gratitude and encouragement.",
    letterCardTitle:"Every message matters",letterCardText:"Organizers can gather letters into a special tribute. Before sharing a message, make sure its author agrees to publication.",leaveMessage:"Leave a message →",
    projectsEyebrow:"TOGETHER, WITH CREATIVITY",projectsTitle:"Our projects",projectsText:"Community ideas to show support in thoughtful ways.",
    projectOne:"Community messages",projectOneText:"A collection of little notes from fans.",projectTwo:"Digital tributes",projectTwoText:"Artworks and posts made with love.",projectThree:"Community actions",projectThreeText:"Accessible, collaborative and respectful initiatives.",
    galleryEyebrow:"SPECIAL MOMENTS",galleryTitle:"Gallery",galleryText:"A space for official photos, event memories and images shared with permission.",
    galleryCaption:"A special little love ♡",gallerySoon:"More moments will be added here.",galleryCredit:"Remember to include credits and respect image permissions.",
    aboutEyebrow:"ABOUT THE PROJECT",aboutTitle:"Made by fans, with love",aboutText:"A Little Love for Boom is an independent fan initiative created to gather positive messages, letters and projects dedicated to Boom Tharatorn. This website is unofficial and is not affiliated with the artist, his team or his agency.",
    footerText:"An independent fan project • Made with love ♡",backTop:"Back to top ↑"
  }
};
let currentLang = "pt";
const toggle = document.getElementById("languageToggle");
function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.dataset.i18n;
    if(translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  toggle.textContent = lang === "pt" ? "EN" : "PT";
  document.getElementById("fanName").placeholder = lang === "pt" ? "Como podemos te chamar?" : "What should we call you?";
  document.getElementById("fanMessage").placeholder = lang === "pt" ? "Escreva uma mensagem carinhosa..." : "Write a kind message...";
}
toggle.addEventListener("click",()=>setLanguage(currentLang === "pt" ? "en" : "pt"));

const menuButton = document.getElementById("menuToggle");
const nav = document.querySelector(".desktop-nav");
menuButton.addEventListener("click",()=>{
  let mobile = document.querySelector(".mobile-nav");
  if(!mobile){
    mobile = document.createElement("nav");
    mobile.className = "mobile-nav";
    mobile.innerHTML = nav.innerHTML;
    document.querySelector(".site-header").appendChild(mobile);
    mobile.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>mobile.classList.remove("open")));
  }
  mobile.classList.toggle("open");
});

const form = document.getElementById("signatureForm");
const list = document.getElementById("signatureList");
function loadSignatures(){
  const items = JSON.parse(localStorage.getItem("boomFanSignatures") || "[]");
  list.innerHTML = "";
  if(!items.length){
    const p = document.createElement("p"); p.className="empty-state";
    p.textContent = translations[currentLang].emptyWall; list.appendChild(p); return;
  }
  items.slice().reverse().forEach(item=>{
    const card = document.createElement("article"); card.className="signature-item";
    const name = document.createElement("strong"); name.textContent = item.name;
    const message = document.createElement("p"); message.textContent = item.message;
    card.append(name,message); list.appendChild(card);
  });
}
form.addEventListener("submit",e=>{
  e.preventDefault();
  const name = document.getElementById("fanName").value.trim();
  const message = document.getElementById("fanMessage").value.trim();
  if(!name || !message) return;
  const items = JSON.parse(localStorage.getItem("boomFanSignatures") || "[]");
  items.push({name,message});
  localStorage.setItem("boomFanSignatures",JSON.stringify(items));
  form.reset(); loadSignatures();
});
loadSignatures();
