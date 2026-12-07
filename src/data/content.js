import slide1_640 from "../assets/img/slide-1-640.webp";
import slide1_1024 from "../assets/img/slide-1-1024.webp";
import slide1_1600 from "../assets/img/slide-1-1600.webp";
import slide1_1920 from "../assets/img/slide-1-1920.webp";
import slide2_640 from "../assets/img/slide-2-640.webp";
import slide2_1024 from "../assets/img/slide-2-1024.webp";
import slide2_1600 from "../assets/img/slide-2-1600.webp";
import slide2_1920 from "../assets/img/slide-2-1920.webp";
import slide3_640 from "../assets/img/slide-3-640.webp";
import slide3_1024 from "../assets/img/slide-3-1024.webp";
import slide3_1600 from "../assets/img/slide-3-1600.webp";
import slide3_1920 from "../assets/img/slide-3-1920.webp";
import project1 from "../assets/img/teste.webp";
import artesao450 from "../assets/img/artesao-450.webp";
import artesao900 from "../assets/img/artesao-900.webp";
import madeira450 from "../assets/img/madeira_sobre-450.webp";
import madeira900 from "../assets/img/madeira_sobre-900.webp";
import tabua450 from "../assets/img/tabua-450.webp";
import tabua900 from "../assets/img/tabua-900.webp";

// Monta o atributo srcset a partir de { largura: url }
const srcSet = (variants) =>
  Object.entries(variants)
    .map(([w, url]) => `${url} ${w}w`)
    .join(", ");

export const companyInfo = {
  name: "Maikon Ateliê da Madeira",
  slogan: "Artesanato em madeira, cuidado em cada detalhe.",
  description:
    "Nascemos da paixão pela madeira e pela arte de criar. Cada peça que sai do nosso ateliê carrega uma história de dedicação.",
  year: new Date().getFullYear(),
  contact: {
    whatsapp: "5518997138038",
    email: "contato@woodwork.com.br",
  },
};

export const navigationLinks = [
  { label: "Início", path: "/" },
  { label: "Portfólio", path: "/portfolio" },
  { label: "Sobre", path: "/sobre" },
  { label: "Contato", path: "/contato" },
];

export const homeContent = {
  welcomeTitle: "Bem-vindo ao Maikon Ateliê da Madeira",
  features: [
    {
      id: 1,
      title: "Produção artesanal",
      text: "Cada peça é feita com cuidado e atenção aos detalhes.",
    },
    {
      id: 2,
      title: "Madeiras nobres",
      text: "Seleção rigorosa para garantir beleza e durabilidade.",
    },
    {
      id: 3,
      title: "Acabamento premium",
      text: "Design pensado para uso real no churrasco.",
    },
  ],
  actions: {
    portfolioBtn: "Ver Portfólio",
    portfolioLink: "/portfolio",
    budgetBtn: "Solicitar Orçamento",
    budgetSubtext: "Atendimento direto via WhatsApp",
  },
};

export const portfolioPageContent = {
  title: "Nosso Trabalho",
  subtitle: "Peças únicas disponíveis para encomenda",
};

export const contactPageContent = {
  title: "Entre em Contato",
  form: {
    nameLabel: "Nome",
    emailLabel: "Email (Opcional)",
    messageLabel: "Mensagem",
    submitBtn: "Enviar via WhatsApp",
  },
};

export const leadModalContent = {
  title: "Orçamento Exclusivo",
  description:
    "Preencha seus dados para receber um atendimento prioritário via WhatsApp.",
  fields: {
    namePlaceholder: "Como gostaria de ser chamado?",
    phonePlaceholder: "(DDD) 99999-9999",
    btnText: "Iniciar Conversa Agora",
  },
  alerts: {
    validation: "Por favor, preencha seu nome e telefone corretamente.",
  },
};

export const notFoundContent = {
  code: "404",
  title: "Página não encontrada",
  text: "Parece que nos perdemos na floresta.",
  btnText: "Voltar ao Início",
};

export const carouselSlides = [
  {
    id: 1,
    image: slide1_1024,
    srcSet: srcSet({ 640: slide1_640, 1024: slide1_1024, 1600: slide1_1600, 1920: slide1_1920 }),
    alt: "Tábuas de corte artesanais com carne e faca",
    text: "Tábuas artesanais para quem valoriza o churrasco de verdade.",
  },
  {
    id: 2,
    image: slide2_1024,
    srcSet: srcSet({ 640: slide2_640, 1024: slide2_1024, 1600: slide2_1600, 1920: slide2_1920 }),
    alt: "Trabalho manual em madeira detalhado",
    text: "Cada detalhe feito à mão.",
  },
  {
    id: 3,
    image: slide3_1024,
    srcSet: srcSet({ 640: slide3_640, 1024: slide3_1024, 1600: slide3_1600, 1920: slide3_1920 }),
    alt: "Mesa posta com tábuas de madeira e alimentos",
    text: "Presente nas melhores histórias.",
  },
];

export const portfolioItems = [
  {
    id: 1,
    title: "Tábua Rústica Ipe",
    category: "Churrasco",
    image: project1,
    description: "Acabamento em óleo mineral e cera de abelha.",
  },
  {
    id: 2,
    title: "Gamela de Teca",
    category: "Cozinha",
    image: project1,
    description: "Design ergonômico para servir.",
  },
];

export const aboutItems = [
  {
    id: 1,
    title: "Artesão em sua oficina",
    image: artesao450,
    srcSet: srcSet({ 253: artesao450, 506: artesao900 }),
  },
  {
    id:2,
    title:"Detalhes do trabalho em madeira",
    image: madeira450,
    srcSet: srcSet({ 675: madeira450, 1350: madeira900 }),
  },
  {
    id:3,
    title:"Tábuas de madeira para uso diário",
    image: tabua450,
    srcSet: srcSet({ 675: tabua450, 1350: tabua900 }),
  },
];