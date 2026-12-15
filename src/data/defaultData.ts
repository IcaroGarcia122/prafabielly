import { FlowerNote, GiftSiteData } from '../types';

export const GENERATED_IMAGES = {
  heroCouple: '/src/assets/images/hero_sunflower_couple_1797293829503.jpg',
  firstDate: '/src/assets/images/photo_first_date_1797293829455.jpg',
  coastalWalk: '/src/assets/images/photo_sunflower_walk_1797293829836.jpg',
  picnic: '/src/assets/images/photo_picnic_flowers_1797293832230.jpg',
  goldenEmbrace: '/src/assets/images/photo_golden_embrace_1797293830708.jpg',
  floralBanner: '/src/assets/images/botanical_floral_banner_1797293832952.jpg',
} as const;

export const DEFAULT_FLOWER_NOTES: FlowerNote[] = [
  {
    id: 'girassol',
    name: 'Girassol',
    scientificName: 'Helianthus annuus',
    meaning: 'Alegria, lealdade e busca constante pela luz',
    reason:
      'Assim como os girassóis acompanham o sol ao longo do dia, o meu olhar sempre encontra calma, sorriso e direção quando está perto de você.',
    promise: 'Que nunca falte luz nos seus dias, mesmo quando o céu estiver nublado.',
  },
  {
    id: 'margarida',
    name: 'Margarida',
    scientificName: 'Bellis perennis',
    meaning: 'Carinho genuíno e beleza nas coisas simples',
    reason:
      'Você transforma tardes comuns, cafés rápidos e conversas sem pressa nos momentos mais bonitos da minha semana.',
    promise: 'Celebrar cada detalhe simples da nossa rotina como algo raro.',
  },
  {
    id: 'lavanda',
    name: 'Lavanda',
    scientificName: 'Lavandula angustifolia',
    meaning: 'Serenidade, abrigo e tranquilidade',
    reason:
      'O seu abraço tem o poder de desacelerar o mundo inteiro e fazer qualquer cansaço desaparecer em segundos.',
    promise: 'Ser sempre um lugar seguro e tranquilo para você descansar.',
  },
  {
    id: 'camomila',
    name: 'Camomila',
    scientificName: 'Matricaria chamomilla',
    meaning: 'Paciência, ternura e dias leves',
    reason:
      'Cada conversa com você traz leveza para os meus pensamentos e vontade de sonhar ainda mais alto ao seu lado.',
    promise: 'Cuidar do nosso amor com paciência, escuta e presença.',
  },
];

export const DEFAULT_GIFT_DATA: GiftSiteData = {
  profile: {
    brandTitle: 'Nosso Girassol',
    coupleNames: 'Ícaro & Fabielly',
    partnerName: 'Fabielly',
    authorName: 'Ícaro',
    startDate: '2024-05-18',
    heroKicker: 'Para Você · Edição Especial',
    heroTitle: 'Como girassóis, eu sempre encontro a minha luz em você.',
    heroSubtitle:
      'Fabielly, guardei aqui alguns dos nossos instantes favoritos, flores do caminho e uma linha do tempo com tudo o que construímos juntos.',
    letterTitle: 'Uma carta para você, Fabielly',
    letterBody:
      'Desde o nosso primeiro encontro sem olhar para o relógio, você trouxe uma cor diferente para os meus dias. Gosto de como a gente ri das mesmas histórias, de como o silêncio ao seu lado nunca pesa e de como cada plano nosso começa com "e se a gente fosse?".\n\nFiz este pequeno jardim para lembrar você do quanto eu admiro quem você é, e de quanto ainda quero caminhar ao seu lado por muitas outras estações.',
    letterSignature: 'Com todo o meu carinho, Ícaro',
  },
  timeline: [
    {
      id: 'tl-1',
      date: '18 de Maio, 2024',
      location: 'Cafeteria do Centro',
      category: 'Encontros',
      title: 'O primeiro café e a conversa que não acabava',
      description:
        'Era para ser só uma hora entre compromissos, mas virou o fim de tarde inteiro com dois cafés, duas entradas de cinema no bolso e a certeza de que eu precisava te ver de novo.',
      imageUrl: GENERATED_IMAGES.firstDate,
    },
    {
      id: 'tl-2',
      date: '14 de Julho, 2024',
      location: 'Parque das Flores',
      category: 'Encontros',
      title: 'Piquenique na grama com girassóis',
      description:
        'Estendemos a toalha de linho na sombra das árvores, dividimos limonada fresca e percebemos que a companhia certa faz qualquer tarde parecer feriado.',
      imageUrl: GENERATED_IMAGES.picnic,
    },
    {
      id: 'tl-3',
      date: '22 de Setembro, 2024',
      location: 'Trilha da Costa',
      category: 'Viagens',
      title: 'Nossa primeira viagem e o pôr do sol no mar',
      description:
        'Caminhamos de mãos dadas entre margaridas silvestres e girassóis até o sol tocar o horizonte. Foi nesse dia que você disse que o mar ficava ainda mais bonito no fim da tarde.',
      imageUrl: GENERATED_IMAGES.coastalWalk,
    },
    {
      id: 'tl-4',
      date: '10 de Novembro, 2024',
      location: 'Campo de Girassóis',
      category: 'Marcos',
      title: 'A tarde dourada entre os girassóis',
      description:
        'Atravessamos o campo inteiro rindo e tentando escolher a flor mais alta, até perceber que a foto mais bonita seria sempre você olhando para trás.',
      imageUrl: GENERATED_IMAGES.heroCouple,
    },
    {
      id: 'tl-5',
      date: '14 de Dezembro, 2024',
      location: 'Jardim Botânico',
      category: 'Marcos',
      title: 'Um buquê e novos planos para o próximo ano',
      description:
        'Entre flores recém-colhidas e um abraço demorado, fizemos nossa lista de lugares para conhecer juntos nos próximos capítulos.',
      imageUrl: GENERATED_IMAGES.goldenEmbrace,
    },
  ],
  photos: [
    {
      id: 'ph-1',
      title: 'Entre girassóis ao entardecer',
      date: 'Novembro 2024',
      location: 'Vale Dourado',
      caption: 'O dia em que o campo inteiro parecia brilhar na mesma direção que o seu sorriso.',
      imageUrl: GENERATED_IMAGES.heroCouple,
      featured: true,
    },
    {
      id: 'ph-2',
      title: 'Dois cafés e um começo',
      date: 'Maio 2024',
      location: 'Cafeteria do Centro',
      caption: 'Os ingressos dobrados na mesa e a primeira flor amarela que levei para você.',
      imageUrl: GENERATED_IMAGES.firstDate,
    },
    {
      id: 'ph-3',
      title: 'Piquenique de domingo',
      date: 'Julho 2024',
      location: 'Parque das Flores',
      caption: 'Limonada gelada, pão artesanal, margaridas e nossa playlist tocando baixinho.',
      imageUrl: GENERATED_IMAGES.picnic,
    },
    {
      id: 'ph-4',
      title: 'Caminho até o mar',
      date: 'Setembro 2024',
      location: 'Trilha da Costa',
      caption: 'Vento no rosto, camomila na beira da trilha e a sua mão segurando a minha.',
      imageUrl: GENERATED_IMAGES.coastalWalk,
    },
    {
      id: 'ph-5',
      title: 'Nosso buquê favorito',
      date: 'Dezembro 2024',
      location: 'Jardim Botânico',
      caption: 'Girassóis, eucalipto e flores do campo celebrando mais um mês ao seu lado.',
      imageUrl: GENERATED_IMAGES.goldenEmbrace,
    },
  ],
  bouquetCount: 1,
};
