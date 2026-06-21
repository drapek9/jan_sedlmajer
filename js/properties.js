const AGENT_PHOTOS = {
  hero: 'images/prvni_fotka_bez.png',
  portrait: 'images/druha_fotka.jpg'
};

const REMAX_LOGOS = {
  light: 'images/remax_logo.png',
  dark: 'images/remax_logo_bile.png'
};

function getPropertyBadge(property) {
  if (property.status === 'sold') return { class: 'sold', text: 'Prodáno' };
  if (property.status === 'reserved') return { class: 'reserved', text: 'Rezervace' };
  if (property.type === 'rent') return { class: 'rent', text: 'Pronájem' };
  return { class: 'sale', text: 'Prodej' };
}

function isListedProperty(property) {
  return property.status === 'active' || property.status === 'reserved';
}

function createPropertyCard(property) {
  const badge = getPropertyBadge(property);

  return `
    <a href="nemovitost.html?id=${property.id}" class="property-card fade-in visible">
      <div class="property-card__image">
        <img src="${property.images[0]}" alt="${property.title}" loading="lazy">
        <span class="property-card__badge property-card__badge--${badge.class}">${badge.text}</span>
      </div>
      <div class="property-card__content">
        <div class="property-card__price">${property.priceFormatted}</div>
        <div class="property-card__title">${property.title}</div>
        <div class="property-card__meta">
          <span class="property-card__meta-item"><span class="icon-wrap icon-wrap--sm">${icon('location')}</span>${property.location}</span>
          ${property.area ? `<span class="property-card__meta-item"><span class="icon-wrap icon-wrap--sm">${icon('area')}</span>${property.area} m²</span>` : ''}
          ${property.disposition ? `<span class="property-card__meta-item"><span class="icon-wrap icon-wrap--sm">${icon('home')}</span>${property.disposition}</span>` : ''}
        </div>
      </div>
    </a>
  `;
}

const PROPERTIES = [
  {
    id: 440915,
    listingId: '058-NP04562',
    remaxUrl: 'https://www.remax-czech.cz/reality/detail/440915/prodej-domu-86-m2-rostenice-zvonovice',
    title: 'Prodej novostavby rodinného domu 3+kk',
    location: 'Rostěnice-Zvonovice',
    price: 8990000,
    priceFormatted: '8 990 000 Kč',
    type: 'sale',
    status: 'active',
    category: 'Dům',
    disposition: '3+kk',
    area: 86,
    land: 380,
    description: 'Nabízíme k prodeji moderní novostavbu rodinného domu o dispozici 3+kk a užitné ploše 86 m² v klidné obci Rostěnice, pouhých 5 km od Vyškova. Dům je před kolaudací a díky kvalitnímu provedení splňuje vysoké standardy současného bydlení. Energetická třída B, trojskla, 18 cm zateplení, tepelné čerpadlo a rekuperace zajišťují komfortní bydlení s minimálními náklady na energie.',
    images: [
      'https://mlsf.remax-czech.cz/data//zs/440915/3388577.jpeg',
      'https://mlsf.remax-czech.cz/data//zs/440915/3388739.png',
      'https://mlsf.remax-czech.cz/data//zs/440915/3388579.jpeg'
    ],
    features: ['Energetická třída B', 'Tepelné čerpadlo', 'Rekuperace', 'Exkluzivně']
  },
  {
    id: 440207,
    listingId: '058-NP04553',
    remaxUrl: 'https://www.remax-czech.cz/reality/detail/440207/prodej-domu-120-m2-nemcany',
    title: 'Rodinný dům k rekonstrukci – Němčany u Slavkova',
    location: 'Němčany',
    price: 4490000,
    priceFormatted: '4 490 000 Kč',
    type: 'sale',
    status: 'active',
    category: 'Dům',
    area: 120,
    land: 421,
    description: 'Nabízíme k prodeji rodinný dům v obci Němčany, jen několik minut od Slavkova u Brna. Nemovitost je ideální pro ty, kteří hledají možnost dokončit rekonstrukci dle vlastních představ. Dům stojí na pozemku 421 m², rekonstrukce byla započata, nemovitost je ve stavu hrubé stavby. Připojeno na veškeré inženýrské sítě, součástí je i druhé patro s potenciálem dalších obytných místností.',
    images: [
      'https://mlsf.remax-czech.cz/data//zs/440207/3370640.png',
      'https://mlsf.remax-czech.cz/data//zs/440207/3370311.jpeg',
      'https://mlsf.remax-czech.cz/data//zs/440207/3370641.png'
    ],
    features: ['Garáž', 'Inženýrské sítě', '2 patra', 'Exkluzivně']
  },
  {
    id: 430092,
    listingId: '058-NP04464',
    remaxUrl: 'https://www.remax-czech.cz/reality/detail/430092/pronajem-kancelarskych-prostor-36-m2-vyskov',
    title: 'Pronájem kancelářských prostor 36 m²',
    location: 'Vyškov, ul. Puškinova',
    price: 11000,
    priceFormatted: '11 000 Kč/měs.',
    type: 'rent',
    status: 'active',
    category: 'Komerční',
    area: 36,
    description: 'Nabízíme k pronájmu moderní obchodní prostory o velikosti 36 m² na ulici Puškinova ve Vyškově, v těsném sousedství areálu nemocnice. Prostory ve 2. nadzemním podlaží jsou vhodné jako kancelář, prodejna, showroom nebo ordinace. Výborná dostupnost, výtah, možnost parkovacího stání.',
    images: [
      'https://mlsf.remax-czech.cz/data//zs/430092/3150407.jpg',
      'https://mlsf.remax-czech.cz/data//zs/430092/3150404.jpeg',
      'https://mlsf.remax-czech.cz/data//zs/430092/3150406.png'
    ],
    features: ['Výtah', 'Parkování', 'Nemocnice v blízkosti', 'Exkluzivně']
  },
  {
    id: 428484,
    listingId: '058-NP04463',
    remaxUrl: 'https://www.remax-czech.cz/reality/detail/428484/prodej-domu-252-m2-vinicne-sumice',
    title: 'Prodej prostorné vily – Viničné Šumice',
    location: 'Viničné Šumice',
    price: 9000000,
    priceFormatted: '9 000 000 Kč',
    type: 'sale',
    status: 'active',
    category: 'Dům',
    disposition: '5+',
    area: 252,
    land: 1297,
    description: 'Nabízíme ke koupi vilu ve vyhledávané lokalitě Viničné Šumice v klidné části obce s naprostým soukromím. Nemovitost je v současnosti obyvatelná, levá část domu vyžaduje statické řešení. Dispozice, velikost a rozlehlý pozemek umožňují vytvořit atraktivní rodinné sídlo, dvougenerační bydlení či investiční projekt.',
    images: [
      'https://mlsf.remax-czech.cz/data//zs/428484/3117407.jpg',
      'https://mlsf.remax-czech.cz/data//zs/428484/3117401.jpg',
      'https://mlsf.remax-czech.cz/data//zs/428484/3117404.jpg'
    ],
    features: ['Terasa', 'Zahrada 979 m²', 'Vinice', 'Exkluzivně']
  },
  {
    id: 429033,
    listingId: '058-NP04454',
    remaxUrl: 'https://www.remax-czech.cz/reality/detail/429033/pronajem-skladovacich-prostor-vyskov',
    title: 'Pronájem skladovacího prostoru 35 m²',
    location: 'Vyškov, ul. Puškinova',
    price: 7000,
    priceFormatted: '7 000 Kč/měs.',
    type: 'rent',
    status: 'active',
    category: 'Komerční',
    area: 35,
    description: 'Nabízíme k pronájmu skladovací prostory o výměře 35 m² v 1. podzemním podlaží budovy na ulici Puškinova ve Vyškově. Vhodné pro skladování zboží, materiálu či vybavení, s možností využití i jako kancelářské zázemí. Objekt je vybaven výtahem, možnost pronájmu parkovacího stání.',
    images: [
      'https://mlsf.remax-czech.cz/data//zs/429033/3129297.jpg',
      'https://mlsf.remax-czech.cz/data//zs/429033/3129285.jpeg',
      'https://mlsf.remax-czech.cz/data//zs/429033/3129298.jpg'
    ],
    features: ['Výtah', 'Sklad', 'Parkování', 'Exkluzivně']
  },
  {
    id: 406038,
    listingId: '058-NP04257',
    remaxUrl: 'https://www.remax-czech.cz/reality/detail/406038/pronajem-obchodnich-prostor-30-m2-vyskov',
    title: 'Pronájem obchodního prostoru 20–60 m²',
    location: 'Vyškov',
    price: null,
    priceFormatted: 'Cena na vyžádání',
    type: 'rent',
    status: 'active',
    category: 'Komerční',
    area: 30,
    description: 'Nabízíme k pronájmu pozemek vhodný pro umístění prodejních kontejnerů na frekventované ulici ve Vyškově. Kontejnery jsou možné v různých velikostech dle domluvy. V blízkosti nemocnice, výdejní místa, mateřská a základní škola. Vhodné pro květinářství, řeznictví, papírnictví, servis mobilních telefonů aj.',
    images: [
      'https://mlsf.remax-czech.cz/data//zs/406038/3314086.jpeg',
      'https://mlsf.remax-czech.cz/data//zs/406038/3314072.jpeg',
      'https://mlsf.remax-czech.cz/data//zs/406038/3314069.jpeg'
    ],
    features: ['Frekventovaná ulice', 'Kontejnery', 'Flexibilní velikost', 'Exkluzivně']
  },
  {
    id: 430148,
    listingId: '058-NP04467',
    remaxUrl: 'https://www.remax-czech.cz/reality/detail/430148/prodej-bytu-2-1-v-osobnim-vlastnictvi-51-m2-tvarozna',
    title: 'Prodej bytu 2+1, Tvarožná – přízemí',
    location: 'Tvarožná',
    price: 5300000,
    priceFormatted: '5 300 000 Kč',
    type: 'sale',
    status: 'reserved',
    category: 'Byt',
    disposition: '2+1',
    area: 51,
    floor: '1/3',
    description: 'Nabízíme k prodeji byt o dispozici 2+1 a celkové výměře 51,56 m² v přízemí zatepleného domu v obci Tvarožná. Byt prošel v roce 2023 rekonstrukcí včetně nových rozvodů, sádrokartonových stropů a podlah. K bytu náleží sklep cca 10 m² a spoluvlastnický podíl na zahradě u domu.',
    images: [
      'https://mlsf.remax-czech.cz/data//zs/430148/3153969.jpg',
      'https://mlsf.remax-czech.cz/data//zs/430148/3153972.jpg',
      'https://mlsf.remax-czech.cz/data//zs/430148/3153979.jpg'
    ],
    features: ['Rekonstrukce 2023', 'Sklep', 'Zahrada', 'Exkluzivně']
  },
  {
    id: 405686,
    listingId: '058-NP04258',
    remaxUrl: 'https://www.remax-czech.cz/reality/detail/405686/prodej-domu-144-m2-vinicne-sumice',
    title: 'Prodej rodinného domu 6+kk se bazénem',
    location: 'Viničné Šumice',
    price: null,
    priceFormatted: 'Cena na vyžádání',
    type: 'sale',
    status: 'reserved',
    category: 'Dům',
    disposition: '6+kk',
    area: 144,
    land: 1153,
    description: 'Nabízíme k prodeji rodinný dům o dispozici 6+kk s bazénem a vinným sklípkem v oblíbené lokalitě Viničné Šumice. Dům s pozemkem 1 153 m² nabízí pohodlné bydlení a ekonomický provoz. Fotovoltaika, solární ohřev vody, tepelné čerpadlo, vlastní studna, prostorná zahrada, bazén a garáž.',
    images: [
      'https://mlsf.remax-czech.cz/data//zs/405686/2953495.jpg',
      'https://mlsf.remax-czech.cz/data//zs/405686/2953763.jpg',
      'https://mlsf.remax-czech.cz/data//zs/405686/2953742.jpg'
    ],
    features: ['Bazén', 'Fotovoltaika', 'Vinný sklep', 'Exkluzivně']
  }
];

const REFERENCES = [
  {
    text: 'S panem Sedlmajerem jsme velice spokojeni. Nemovitost se mu podařila prodat během chvíle a během celého procesu prodeje se nám pečlivě věnoval.',
    rating: 5,
    author: 'Petr a Marie Nováková'
  },
  {
    text: 'Za život už jsme potkali více makléřů, někteří byli lepší, jiný horší... někteří i otřesní. Ale Jan je jak profesionální, tak i velmi lidský, což je něco, co jsme se ženou velmi ocenili a nedokážu si už představit, že bychom spolupracovali s někým jiným.',
    rating: 5,
    author: 'Martin Kučera'
  },
  {
    text: 'Výborný lidský přístup, rychlost a proaktivnost. Mohu doporučit.',
    rating: 5,
    author: 'Jana Bláhová'
  },
  {
    text: 'Velmi vstřícné a rychlé jednání, kreativní přístup pro nájemníka.',
    rating: 5,
    author: 'David Procházka'
  },
  {
    text: 'Výborný servis, jak vždy. Děkuji.',
    rating: 5,
    author: 'Lucie Štěpánková'
  },
  {
    text: 'Se službama pana Sedlmajera jsem na 100% spokojená.',
    rating: 5,
    author: 'Eva Malinová'
  }
];

const VIDEOS = [
  {
    id: 1,
    title: 'Novostavba Rostěnice',
    location: 'Rostěnice-Zvonovice',
    thumbnail: 'https://mlsf.remax-czech.cz/data//zs/440915/3388577.jpeg',
    videoUrl: 'videos/ukazky_prezentaci/video_1.mp4'
  },
  {
    id: 2,
    title: 'Dům Viničné Šumice',
    location: 'Viničné Šumice',
    thumbnail: 'https://mlsf.remax-czech.cz/data//zs/428484/3117407.jpg',
    videoUrl: 'videos/ukazky_prezentaci/video_2.mp4'
  },
  {
    id: 3,
    title: 'Kanceláře Vyškov',
    location: 'Vyškov',
    thumbnail: 'https://mlsf.remax-czech.cz/data//zs/430092/3150407.jpg',
    videoUrl: 'videos/ukazky_prezentaci/video_3.mp4'
  }
];

const BEFORE_AFTER = {
  title: 'Vizualizace rekonstrukce',
  description: 'Přetáhněte posuvník a porovnejte stav před a po navrhované rekonstrukci. Klient i zájemci tak lépe uvidí potenciál nemovitosti.',
  before: 'images/vizualizace_pred.jpeg',
  after: 'images/vizualizace_po.png'
};
