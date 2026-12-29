import type { Locale } from "@/lib/i18n"

type Space = { moment: string; place: string; body: string }
type Day = { day: string; title: string; body: string }
type Price = { label: string; price: string }
type Faq = { q: string; a: string }

export type WeddingsContent = {
  introTitle: string
  introText: string
  introCta: string
  exclusiveTitle: string
  exclusiveText: string
  stats: { value: string; label: string }[]
  galleryLabel: string
  galleryPrev: string
  galleryNext: string
  galleryAlts: string[]
  spacesTitle: string
  spaces: Space[]
  weekendTitle: string
  weekend: Day[]
  ceremonyTitle: string
  ceremonyText: string
  pricesTitle: string
  prices: Price[]
  vat: string
  guideCta: string
  filmLabel: string
  filmTitle: string
  filmWatch: string
  filmCredit: string
  faqTitle: string
  faqVideo: { q: string; a: string; link: string }
  faqPhotos: { q: string; a: string; link: string }
  faq: Faq[]
  enquireTitle: string
  enquireText: string
  form: {
    names: string
    email: string
    country: string
    date: string
    guestsLabel: string
    guests: string[]
    ceremonyLabel: string
    ceremony: string[]
    budgetLabel: string
    budget: string[]
    plannerLabel: string
    planner: string[]
    more: string
    select: string
    privacyBefore: string
    privacyLink: string
    privacyAfter: string
    button: string
    success: string
  }
}

export const weddings: Record<Locale, WeddingsContent> = {
  en: {
    introTitle: "An Exclusive Late 1700s Masseria for Your Wedding in Puglia",
    introText: "A whole late 1700s masseria on the edge of the Alta Murgia National Park, in exclusive, for your wedding only.",
    introCta: "Request the wedding guide",
    exclusiveTitle: "A Whole Masseria, in Exclusive, for Your Wedding Only",
    exclusiveText:
      "For your wedding weekend Lama di Luna closes to everyone else. The courtyard, the pool, the library, the cinema room and the old refectory become yours, with our chefs and staff looking after you and your guests from arrival to the farewell brunch. At night there is only silence: no town, no neighbours, no noise curfews from next door, just the Alta Murgia National Park, the olive trees and the night sky. The kitchen cooks with extra virgin olive oil and vegetables from our 210 hectares of organic estate, served at long candlelit tables. And the whole masseria runs on the sun, with 48 solar panels and 400 photovoltaic panels: bio-architecture and sustainability without giving up comfort.",
    stats: [
      { value: "150", label: "Guests at dinner" },
      { value: "27", label: "Guests sleep on site" },
      { value: "11", label: "Rooms" },
      { value: "50 min", label: "From Bari airport" },
    ],
    galleryLabel: "Weddings at Lama di Luna",
    galleryPrev: "Previous photos",
    galleryNext: "Next photos",
    galleryAlts: [
      "The newlyweds in front of the Pugliese festival lights at sunset, Lama di Luna",
      "The groom walking down the ceremony aisle between the guests, under the trees at Lama di Luna",
      "The bride throwing her bouquet on the lawn while the guests applaud",
      "The ceremony aisle beside the masseria",
      "The newlyweds toasting with champagne under the brick vault of the old cellar, next to the wedding cake",
      "Guests at the aperitivo on the lawn under the trees",
      "Wedding guests raising their glasses at the long table in the courtyard, under string lights",
      "The newlyweds laughing as they leave the dovecote tower, with guests throwing rice and petals",
      "The bride beside the wrought iron gate",
      "The wedding table set with white flowers and wooden chairs in the courtyard at sunset",
      "The newlyweds kissing under an oak tree draped with white cloth, next to the wedding cake",
      "The long wedding table in the masseria courtyard",
      "Wedding guests waving napkins during the dinner in the courtyard",
      "The bride in the courtyard of the masseria, in black and white, with a vintage convertible behind her",
      "The newlyweds dancing in a meadow of white flowers, with olive trees behind them",
      "Guests raising their glasses in a toast at night in the courtyard of the masseria",
      "The wedding dinner in the courtyard at night, with string lights and the dovecote tower in the middle",
      "A cook preparing a live cooking station at the wedding buffet, under the sign Gargano's Finest Products",
      "The newlyweds standing under the vaulted terracotta cylinder ceiling of the old cellar",
      "Guests dancing at night in the old cellar, in coloured light and smoke",
      "The newlyweds climbing a stone staircase between tall bamboo, at dusk",
      "The newlyweds laughing beside a table of Pugliese pastries dusted with icing sugar",
      "The bride and groom welcoming a guest with an embrace outside the masseria, under the olive trees",
      "The bride smiling in the doorway of the masseria, under a canopy of vine leaves",
      "A band playing Pugliese folk music with guitar, mandolin and accordion outside the masseria at dusk",
      "The long wedding table set with candles and flowers under the terracotta cylinder vault of the old cellar",
      "Guests seated on the lawn for the outdoor ceremony, with the olive groves of the Murgia stretching to the horizon",
      "The newlyweds walking hand in hand down the aisle under a shower of white petals, with the guests applauding",
      "The groom's black tuxedo jacket hanging on an antique glass-fronted bookcase full of old books",
    ],
    spacesTitle: "Spaces & Capacity",
    spaces: [
      { moment: "Ceremony", place: "The library", body: "Lama di Luna is an official venue for the celebration of civil weddings for the city of Andria." },
      { moment: "Aperitivo", place: "Terraces", body: "Our veranda and its outdoor space are the perfect place to begin the celebration." },
      { moment: "Dinner", place: "The inner courtyard", body: "The lights create the perfect atmosphere for an intimate and exclusive dinner with your family and friends." },
      { moment: "Rain plan", place: "The 1800s halls", body: "In case of wet weather, we can host up to 150 guests indoors, in two large indoor rooms." },
    ],
    weekendTitle: "Your Wedding Weekend",
    weekend: [
      { day: "Friday", title: "Welcome dinner", body: "Guests arrive and settle in. Pizza from the wood oven or a Murgian supper on the veranda." },
      { day: "Saturday", title: "The wedding", body: "Ceremony at sunset, aperitivo on the terrace, dinner and dancing in the courtyard." },
      { day: "Sunday", title: "Farewell brunch", body: "A slow brunch, an olive oil tasting or a walk on the old drovers' paths before goodbyes." },
    ],
    ceremonyTitle: "Civil Ceremony",
    ceremonyText:
      "Lama di Luna is an official venue for the celebration of civil wedding ceremonies for the city of Andria.",
    pricesTitle: "Clear Prices, from the Start",
    prices: [
      { label: "Exclusive use, 3 nights, 27 guests", price: "from € 13,450*" },
      { label: "Wedding dinner menu", price: "from € 160 per guest*" },
      { label: "Welcome dinner menu", price: "from € 60 per guest*" },
      { label: "Farewell brunch menu", price: "from € 45 per guest*" },
    ],
    vat: "* plus 10% VAT",
    guideCta: "Request the full wedding guide",
    filmLabel: "Past weddings",
    filmTitle: "An Italian–Norwegian wedding at Lama di Luna",
    filmWatch: "Watch the wedding film",
    filmCredit: "Film by",
    faqTitle: "Frequently Asked",
    faqVideo: {
      q: "Is there a video of a wedding at Lama di Luna?",
      a: "Here is an example of a past wedding video.",
      link: "Watch the video by Federico Cardone",
    },
    faqPhotos: {
      q: "Do you have more photos of past weddings?",
      a: "Here are some photos of past weddings.",
      link: "View the photo gallery",
    },
    faq: [
      { q: "Do we have to book the whole masseria?", a: "Yes. Every wedding is exclusive, with a minimum stay of two nights." },
      { q: "Where do the other guests sleep?", a: "We host 27 guests on site and suggest partner hotels nearby, with shuttles on request." },
      { q: "Can we bring our own planner and suppliers?", a: "Yes, upon request." },
      { q: "Until what time can we dance?", a: "With no neighbours around, the party can run late." },
      { q: "How do our guests get here?", a: "Bari airport is 50 minutes away. Guests can rent cars at the airport, or we can help arrange private transfers for groups." },
    ],
    enquireTitle: "Tell us about your day",
    enquireText: "We reply within 24 hours with availability and our wedding guide.",
    form: {
      names: "Your names",
      email: "Email",
      country: "Country",
      date: "Preferred date or season",
      guestsLabel: "Number of guests",
      guests: ["Up to 30", "30–80", "80–120", "120–150"],
      ceremonyLabel: "Type of ceremony",
      ceremony: ["Symbolic", "Civil", "Religious", "Not sure yet"],
      budgetLabel: "Budget",
      budget: ["Under €30,000", "€30,000–60,000", "Over €60,000"],
      plannerLabel: "Do you have a planner?",
      planner: ["Not yet", "Yes"],
      more: "Tell us more",
      select: "Select",
      privacyBefore: "I have read and accept the ",
      privacyLink: "Privacy Policy",
      privacyAfter: "",
      button: "Request wedding details",
      success: "Thank you. We will reply within 24 hours with availability and our wedding guide.",
    },
  },
  it: {
    introTitle: "Una masseria di fine Settecento in esclusiva per il vostro matrimonio in Puglia",
    introText: "Un'intera masseria di fine Settecento ai margini del Parco Nazionale dell'Alta Murgia, in esclusiva, solo per il vostro matrimonio.",
    introCta: "Richiedi la guida ai matrimoni",
    exclusiveTitle: "Un'Intera Masseria, in Esclusiva, Solo per il Vostro Matrimonio",
    exclusiveText:
      "Per il weekend del vostro matrimonio Lama di Luna chiude a tutti gli altri. La corte, la piscina, la biblioteca, la sala cinema e l'antico refettorio diventano vostri, con i nostri cuochi e il nostro staff che si prendono cura di voi e dei vostri ospiti dall'arrivo al brunch di saluto. Di notte c'è solo silenzio: nessun paese, nessun vicino, nessun limite di rumore imposto da chi abita accanto, solo il Parco Nazionale dell'Alta Murgia, gli ulivi e il cielo stellato. La cucina usa olio extravergine d'oliva e verdure dai nostri 210 ettari di tenuta biologica, serviti su lunghe tavolate a lume di candela. E l'intera masseria vive di sole, con 48 pannelli solari e 400 pannelli fotovoltaici: bioarchitettura e sostenibilità senza rinunciare al comfort.",
    stats: [
      { value: "150", label: "Ospiti a cena" },
      { value: "27", label: "Ospiti che dormono in tenuta" },
      { value: "11", label: "Camere" },
      { value: "50 min", label: "Dall'aeroporto di Bari" },
    ],
    galleryLabel: "Matrimoni a Lama di Luna",
    galleryPrev: "Foto precedenti",
    galleryNext: "Foto successive",
    galleryAlts: [
      "Gli sposi davanti alla luminaria pugliese al tramonto, Lama di Luna",
      "Lo sposo lungo il viale della cerimonia tra gli ospiti, sotto gli alberi di Lama di Luna",
      "La sposa lancia il bouquet sul prato mentre gli ospiti applaudono",
      "Il viale per la cerimonia accanto alla masseria",
      "Gli sposi brindano con lo champagne sotto la volta di mattoni dell'antica cantina, accanto alla torta nuziale",
      "Gli ospiti all'aperitivo sul prato sotto gli alberi",
      "Gli invitati alzano i calici alla lunga tavolata nella corte, sotto le luci a festone",
      "Gli sposi escono ridendo dalla torretta della colombaia, con gli ospiti che lanciano riso e petali",
      "La sposa accanto al cancello di ferro",
      "La tavola nuziale apparecchiata con fiori bianchi e sedie di legno nella corte al tramonto",
      "Gli sposi si baciano sotto una quercia ornata di teli bianchi, accanto alla torta nuziale",
      "La lunga tavolata nuziale nel cortile della masseria",
      "Gli invitati agitano i tovaglioli durante la cena nella corte",
      "La sposa nel cortile della masseria, in bianco e nero, con una spider d'epoca alle spalle",
      "Gli sposi ballano in un prato di fiori bianchi, con gli ulivi dietro di loro",
      "Gli invitati alzano i calici in un brindisi notturno nella corte della masseria",
      "La cena di nozze nella corte di notte, con le luci a festone e la torre colombaia al centro",
      "Un cuoco prepara una postazione di cucina dal vivo al buffet di nozze, sotto l'insegna Eccellenze del Gargano",
      "Gli sposi sotto la volta in cilindri di terracotta dell'antica cantina",
      "Gli invitati ballano di notte nell'antica cantina, tra luci colorate e fumo",
      "Gli sposi salgono una scala di pietra tra alti bambù, al tramonto",
      "Gli sposi ridono accanto a un tavolo di dolci pugliesi velati di zucchero a velo",
      "Gli sposi accolgono un'invitata con un abbraccio fuori dalla masseria, sotto gli ulivi",
      "La sposa sorride sulla porta della masseria, sotto un pergolato di foglie di vite",
      "Un gruppo suona musica popolare pugliese con chitarra, mandolino e fisarmonica fuori dalla masseria al tramonto",
      "La lunga tavola di nozze apparecchiata con candele e fiori sotto la volta in cilindri di terracotta dell'antica cantina",
      "Gli invitati seduti sul prato per la cerimonia all'aperto, con gli uliveti della Murgia fino all'orizzonte",
      "Gli sposi percorrono la navata mano nella mano sotto una pioggia di petali bianchi, tra gli applausi degli invitati",
      "La giacca nera dello smoking dello sposo appesa a una libreria antica a vetri, piena di vecchi libri",
    ],
    spacesTitle: "Spazi e capienza",
    spaces: [
      { moment: "Cerimonia", place: "La biblioteca", body: "Lama di Luna è un luogo ufficiale per la celebrazione dei matrimoni civili della città di Andria." },
      { moment: "Aperitivo", place: "Le terrazze", body: "La nostra veranda e i suoi spazi all'aperto sono il luogo perfetto per dare inizio alla festa." },
      { moment: "Cena", place: "La corte interna", body: "Le luci creano l'atmosfera perfetta per una cena intima ed esclusiva con la famiglia e gli amici." },
      { moment: "Piano in caso di pioggia", place: "Le sale dell'Ottocento", body: "In caso di maltempo possiamo ospitare fino a 150 ospiti al chiuso, in due grandi sale interne." },
    ],
    weekendTitle: "Il vostro weekend di nozze",
    weekend: [
      { day: "Venerdì", title: "Cena di benvenuto", body: "Gli ospiti arrivano e si sistemano. Pizza dal forno a legna o una cena murgiana sulla veranda." },
      { day: "Sabato", title: "Il matrimonio", body: "Cerimonia al tramonto, aperitivo sulla terrazza, cena e balli nella corte." },
      { day: "Domenica", title: "Brunch di saluto", body: "Un brunch lento, una degustazione d'olio o una passeggiata sugli antichi tratturi prima dei saluti." },
    ],
    ceremonyTitle: "Cerimonia civile",
    ceremonyText:
      "Lama di Luna è un luogo ufficiale per celebrare le cerimonie di matrimonio civile della città di Andria.",
    pricesTitle: "Prezzi chiari, fin dall'inizio",
    prices: [
      { label: "Uso esclusivo, 3 notti, 27 ospiti", price: "da € 13.450*" },
      { label: "Menù della cena di nozze", price: "da € 160 a persona*" },
      { label: "Menù della cena di benvenuto", price: "da € 60 a persona*" },
      { label: "Menù del brunch di saluto", price: "da € 45 a persona*" },
    ],
    vat: "* più IVA 10%",
    guideCta: "Richiedi la guida completa ai matrimoni",
    filmLabel: "Matrimoni passati",
    filmTitle: "Un matrimonio italo-norvegese a Lama di Luna",
    filmWatch: "Guarda il film del matrimonio",
    filmCredit: "Film di",
    faqTitle: "Domande frequenti",
    faqVideo: {
      q: "C'è un video di un matrimonio a Lama di Luna?",
      a: "Ecco un esempio di video di un matrimonio passato.",
      link: "Guarda il video di Federico Cardone",
    },
    faqPhotos: {
      q: "Avete altre fotografie di matrimoni passati?",
      a: "Ecco alcune foto di matrimoni passati.",
      link: "Guarda la galleria fotografica",
    },
    faq: [
      { q: "Dobbiamo prenotare l'intera masseria?", a: "Sì. Ogni matrimonio è in esclusiva, con un soggiorno minimo di due notti." },
      { q: "Dove dormono gli altri ospiti?", a: "Ospitiamo 27 ospiti in tenuta e consigliamo hotel partner nelle vicinanze, con navette su richiesta." },
      { q: "Possiamo portare il nostro wedding planner e i nostri fornitori?", a: "Sì, su richiesta." },
      { q: "Fino a che ora si può ballare?", a: "Senza vicini intorno, la festa può andare avanti fino a tardi." },
      { q: "Come arrivano i nostri ospiti?", a: "L'aeroporto di Bari dista 50 minuti. Gli ospiti possono noleggiare un'auto in aeroporto, oppure possiamo aiutarvi a organizzare transfer privati per i gruppi." },
    ],
    enquireTitle: "Raccontateci il vostro giorno",
    enquireText: "Rispondiamo entro 24 ore con le disponibilità e la nostra guida ai matrimoni.",
    form: {
      names: "I vostri nomi",
      email: "Email",
      country: "Paese",
      date: "Data o stagione preferita",
      guestsLabel: "Numero di ospiti",
      guests: ["Fino a 30", "30–80", "80–120", "120–150"],
      ceremonyLabel: "Tipo di cerimonia",
      ceremony: ["Simbolica", "Civile", "Religiosa", "Non ancora deciso"],
      budgetLabel: "Budget",
      budget: ["Meno di 30.000 €", "30.000–60.000 €", "Più di 60.000 €"],
      plannerLabel: "Avete un wedding planner?",
      planner: ["Non ancora", "Sì"],
      more: "Raccontateci di più",
      select: "Seleziona",
      privacyBefore: "Ho letto e accetto la ",
      privacyLink: "Privacy Policy",
      privacyAfter: "",
      button: "Richiedi i dettagli del matrimonio",
      success: "Grazie. Vi risponderemo entro 24 ore con le disponibilità e la nostra guida ai matrimoni.",
    },
  },
  fr: {
    introTitle: "Une masseria de la fin du XVIIIe siècle en exclusivité pour votre mariage dans les Pouilles",
    introText: "Une masseria entière de la fin du XVIIIe siècle aux portes du Parc national de l'Alta Murgia, en exclusivité, pour votre seul mariage.",
    introCta: "Demander le guide des mariages",
    exclusiveTitle: "Une Masseria Entière, en Exclusivité, pour Votre Seul Mariage",
    exclusiveText:
      "Pour le week-end de votre mariage, Lama di Luna ferme ses portes à tous les autres. La cour, la piscine, la bibliothèque, la salle de cinéma et l'ancien réfectoire deviennent les vôtres, avec nos cuisiniers et notre équipe aux petits soins pour vous et vos invités, de l'arrivée au brunch d'adieu. La nuit, il n'y a que le silence : pas de village, pas de voisins, pas de couvre-feu sonore imposé par le voisinage, seulement le Parc national de l'Alta Murgia, les oliviers et le ciel étoilé. La cuisine travaille avec de l'huile d'olive extra vierge et des légumes de nos 210 hectares de domaine biologique, servis à de longues tables à la lueur des bougies. Et toute la masseria vit grâce au soleil, avec 48 panneaux solaires et 400 panneaux photovoltaïques : bioarchitecture et durabilité sans renoncer au confort.",
    stats: [
      { value: "150", label: "Invités au dîner" },
      { value: "27", label: "Invités hébergés sur place" },
      { value: "11", label: "Chambres" },
      { value: "50 min", label: "De l'aéroport de Bari" },
    ],
    galleryLabel: "Mariages à Lama di Luna",
    galleryPrev: "Photos précédentes",
    galleryNext: "Photos suivantes",
    galleryAlts: [
      "Les mariés devant les illuminations de fête des Pouilles au coucher du soleil, Lama di Luna",
      "Le marié dans l'allée de la cérémonie, entre les invités, sous les arbres de Lama di Luna",
      "La mariée lance son bouquet sur la pelouse sous les applaudissements des invités",
      "L'allée de la cérémonie à côté de la masseria",
      "Les mariés trinquent au champagne sous la voûte de briques de l'ancienne cave, à côté du gâteau de mariage",
      "Les invités à l'apéritif sur la pelouse sous les arbres",
      "Les invités lèvent leur verre à la longue table dans la cour, sous les guirlandes lumineuses",
      "Les mariés sortent en riant de la tour du pigeonnier, sous une pluie de riz et de pétales",
      "La mariée près du portail en fer forgé",
      "La table de mariage dressée avec des fleurs blanches et des chaises en bois dans la cour au coucher du soleil",
      "Les mariés s'embrassent sous un chêne orné de voiles blancs, à côté du gâteau de mariage",
      "La longue table de mariage dans la cour de la masseria",
      "Les invités agitent leurs serviettes pendant le dîner dans la cour",
      "La mariée dans la cour de la masseria, en noir et blanc, avec un cabriolet d'époque derrière elle",
      "Les mariés dansent dans un pré de fleurs blanches, avec des oliviers derrière eux",
      "Les invités lèvent leurs verres pour un toast de nuit dans la cour de la masseria",
      "Le dîner de mariage dans la cour la nuit, avec les guirlandes lumineuses et la tour du pigeonnier au centre",
      "Un cuisinier prépare un atelier de cuisine en direct au buffet de mariage, sous l'enseigne Excellences du Gargano",
      "Les mariés sous la voûte en cylindres de terre cuite de l'ancienne cave",
      "Les invités dansent la nuit dans l'ancienne cave, dans des lumières colorées et de la fumée",
      "Les mariés montent un escalier de pierre entre de grands bambous, au crépuscule",
      "Les mariés rient à côté d'une table de pâtisseries des Pouilles saupoudrées de sucre glace",
      "Les mariés accueillent une invitée d'une étreinte devant la masseria, sous les oliviers",
      "La mariée sourit sur le pas de la porte de la masseria, sous une voûte de feuilles de vigne",
      "Un groupe joue de la musique populaire des Pouilles avec guitare, mandoline et accordéon devant la masseria au crépuscule",
      "La longue table de mariage dressée avec des bougies et des fleurs sous la voûte en cylindres de terre cuite de l'ancienne cave",
      "Les invités assis sur la pelouse pour la cérémonie en plein air, avec les oliveraies de la Murgia jusqu'à l'horizon",
      "Les mariés remontent l'allée main dans la main sous une pluie de pétales blancs, sous les applaudissements des invités",
      "La veste noire du smoking du marié suspendue à une bibliothèque ancienne vitrée, pleine de vieux livres",
    ],
    spacesTitle: "Espaces et capacité",
    spaces: [
      { moment: "Cérémonie", place: "La bibliothèque", body: "Lama di Luna est un lieu officiel pour célébrer les mariages civils de la ville d'Andria." },
      { moment: "Apéritif", place: "Les terrasses", body: "Notre véranda et ses espaces extérieurs sont l'endroit idéal pour commencer la fête." },
      { moment: "Dîner", place: "La cour intérieure", body: "Les lumières créent l'atmosphère parfaite pour un dîner intime et exclusif avec votre famille et vos amis." },
      { moment: "Plan en cas de pluie", place: "Les salles du XIXe siècle", body: "En cas de mauvais temps, nous pouvons accueillir jusqu'à 150 invités à l'intérieur, dans deux grandes salles intérieures." },
    ],
    weekendTitle: "Votre week-end de mariage",
    weekend: [
      { day: "Vendredi", title: "Dîner de bienvenue", body: "Les invités arrivent et s'installent. Pizza au feu de bois ou dîner de la Murgia sur la véranda." },
      { day: "Samedi", title: "Le mariage", body: "Cérémonie au coucher du soleil, apéritif sur la terrasse, dîner et danse dans la cour." },
      { day: "Dimanche", title: "Brunch d'adieu", body: "Un brunch tranquille, une dégustation d'huile d'olive ou une promenade sur les anciens chemins de transhumance avant les au revoir." },
    ],
    ceremonyTitle: "Cérémonie civile",
    ceremonyText:
      "Lama di Luna est un lieu officiel pour célébrer les mariages civils de la ville d'Andria.",
    pricesTitle: "Des prix clairs, dès le départ",
    prices: [
      { label: "Usage exclusif, 3 nuits, 27 invités", price: "à partir de 13 450 €*" },
      { label: "Menu du dîner de mariage", price: "à partir de 160 € par invité*" },
      { label: "Menu du dîner de bienvenue", price: "à partir de 60 € par invité*" },
      { label: "Menu du brunch d'adieu", price: "à partir de 45 € par invité*" },
    ],
    vat: "* plus 10 % de TVA",
    guideCta: "Demander le guide complet des mariages",
    filmLabel: "Mariages passés",
    filmTitle: "Un mariage italo-norvégien à Lama di Luna",
    filmWatch: "Regarder le film du mariage",
    filmCredit: "Film de",
    faqTitle: "Questions fréquentes",
    faqVideo: {
      q: "Existe-t-il une vidéo d'un mariage à Lama di Luna ?",
      a: "Voici un exemple de vidéo d'un mariage passé.",
      link: "Voir la vidéo de Federico Cardone",
    },
    faqPhotos: {
      q: "Avez-vous d'autres photos de mariages passés ?",
      a: "Voici quelques photos de mariages passés.",
      link: "Voir la galerie photo",
    },
    faq: [
      { q: "Faut-il réserver toute la masseria ?", a: "Oui. Chaque mariage est en exclusivité, avec un séjour minimum de deux nuits." },
      { q: "Où dorment les autres invités ?", a: "Nous accueillons 27 invités sur place et conseillons des hôtels partenaires à proximité, avec navettes sur demande." },
      { q: "Pouvons-nous faire appel à notre propre wedding planner et à nos prestataires ?", a: "Oui, sur demande." },
      { q: "Jusqu'à quelle heure peut-on danser ?", a: "Sans voisins alentour, la fête peut se prolonger tard." },
      { q: "Comment nos invités viennent-ils jusqu'ici ?", a: "L'aéroport de Bari est à 50 minutes. Les invités peuvent louer une voiture à l'aéroport, ou nous pouvons organiser des transferts privés pour les groupes." },
    ],
    enquireTitle: "Parlez-nous de votre jour J",
    enquireText: "Nous répondons sous 24 heures avec nos disponibilités et notre guide des mariages.",
    form: {
      names: "Vos prénoms",
      email: "E-mail",
      country: "Pays",
      date: "Date ou saison souhaitée",
      guestsLabel: "Nombre d'invités",
      guests: ["Jusqu'à 30", "30–80", "80–120", "120–150"],
      ceremonyLabel: "Type de cérémonie",
      ceremony: ["Symbolique", "Civile", "Religieuse", "Pas encore décidé"],
      budgetLabel: "Budget",
      budget: ["Moins de 30 000 €", "30 000–60 000 €", "Plus de 60 000 €"],
      plannerLabel: "Avez-vous un wedding planner ?",
      planner: ["Pas encore", "Oui"],
      more: "Dites-nous en plus",
      select: "Sélectionner",
      privacyBefore: "J'ai lu et j'accepte la ",
      privacyLink: "Privacy Policy",
      privacyAfter: "",
      button: "Demander les détails du mariage",
      success: "Merci. Nous vous répondrons sous 24 heures avec nos disponibilités et notre guide des mariages.",
    },
  },
  de: {
    introTitle: "Eine exklusive Masseria aus dem späten 18. Jahrhundert für Ihre Hochzeit in Apulien",
    introText: "Eine ganze Masseria aus dem späten 18. Jahrhundert am Rand des Nationalparks Alta Murgia, exklusiv, nur für Ihre Hochzeit.",
    introCta: "Hochzeitsguide anfordern",
    exclusiveTitle: "Eine Ganze Masseria, Exklusiv, Nur für Ihre Hochzeit",
    exclusiveText:
      "Für Ihr Hochzeitswochenende schließt Lama di Luna für alle anderen. Der Innenhof, der Pool, die Bibliothek, der Kinoraum und das alte Refektorium gehören ganz Ihnen, mit unseren Köchen und unserem Team, die sich von der Ankunft bis zum Abschiedsbrunch um Sie und Ihre Gäste kümmern. Nachts gibt es nur Stille: keine Stadt, keine Nachbarn, keine Lärmgrenzen von nebenan, nur den Nationalpark Alta Murgia, die Olivenbäume und den Sternenhimmel. Die Küche kocht mit nativem Olivenöl extra und Gemüse von unseren 210 Hektar biologischem Gut, serviert an langen Tafeln bei Kerzenlicht. Und die ganze Masseria lebt von der Sonne, mit 48 Solarkollektoren und 400 Photovoltaikmodulen: Baubiologie und Nachhaltigkeit ohne Verzicht auf Komfort.",
    stats: [
      { value: "150", label: "Gäste beim Abendessen" },
      { value: "27", label: "Gäste übernachten auf dem Gut" },
      { value: "11", label: "Zimmer" },
      { value: "50 min", label: "Vom Flughafen Bari" },
    ],
    galleryLabel: "Hochzeiten in Lama di Luna",
    galleryPrev: "Vorherige Fotos",
    galleryNext: "Nächste Fotos",
    galleryAlts: [
      "Das Brautpaar vor der apulischen Festbeleuchtung bei Sonnenuntergang, Lama di Luna",
      "Der Bräutigam auf dem Weg zur Trauung zwischen den Gästen, unter den Bäumen von Lama di Luna",
      "Die Braut wirft auf dem Rasen den Brautstrauß, während die Gäste applaudieren",
      "Der Gang zur Trauung neben der Masseria",
      "Das Brautpaar stößt unter dem Backsteingewölbe des alten Weinkellers mit Champagner an, neben der Hochzeitstorte",
      "Gäste beim Aperitif auf dem Rasen unter den Bäumen",
      "Hochzeitsgäste erheben ihre Gläser an der langen Tafel im Innenhof, unter Lichterketten",
      "Das Brautpaar verlässt lachend den Taubenturm, Gäste werfen Reis und Blütenblätter",
      "Die Braut neben dem schmiedeeisernen Tor",
      "Der Hochzeitstisch mit weißen Blumen und Holzstühlen im Innenhof bei Sonnenuntergang",
      "Das Brautpaar küsst sich unter einer Eiche mit weißen Tüchern, neben der Hochzeitstorte",
      "Die lange Hochzeitstafel im Innenhof der Masseria",
      "Hochzeitsgäste schwenken beim Abendessen im Innenhof ihre Servietten",
      "Die Braut im Innenhof der Masseria, in Schwarz Weiß, mit einem Oldtimer Cabrio hinter ihr",
      "Das Brautpaar tanzt auf einer Wiese voller weißer Blumen, mit Olivenbäumen im Hintergrund",
      "Die Gäste erheben nachts im Innenhof der Masseria ihre Gläser zum Toast",
      "Das Hochzeitsessen nachts im Innenhof, mit Lichterketten und dem Taubenturm in der Mitte",
      "Ein Koch bereitet am Hochzeitsbuffet eine Live-Kochstation zu, unter dem Schild Köstlichkeiten aus dem Gargano",
      "Das Brautpaar unter dem Gewölbe aus Terrakotta-Zylindern im alten Keller",
      "Gäste tanzen nachts im alten Keller, in buntem Licht und Nebel",
      "Das Brautpaar steigt in der Dämmerung eine Steintreppe zwischen hohem Bambus hinauf",
      "Das Brautpaar lacht neben einem Tisch mit apulischem Gebäck, bestäubt mit Puderzucker",
      "Das Brautpaar empfängt eine Gästin mit einer Umarmung vor der Masseria, unter den Olivenbäumen",
      "Die Braut lächelt in der Tür der Masseria, unter einem Dach aus Weinlaub",
      "Eine Band spielt apulische Volksmusik mit Gitarre, Mandoline und Akkordeon vor der Masseria in der Dämmerung",
      "Die lange Hochzeitstafel, gedeckt mit Kerzen und Blumen, unter dem Gewölbe aus Terrakotta-Zylindern im alten Keller",
      "Gäste sitzen auf dem Rasen bei der Trauung im Freien, mit den Olivenhainen der Murgia bis zum Horizont",
      "Das Brautpaar geht Hand in Hand durch den Gang unter einem Regen aus weißen Blütenblättern, begleitet vom Applaus der Gäste",
      "Das schwarze Smokingjackett des Bräutigams hängt an einem antiken Glasschrank voller alter Bücher",
    ],
    spacesTitle: "Räume & Kapazität",
    spaces: [
      { moment: "Trauung", place: "Die Bibliothek", body: "Lama di Luna ist ein offizieller Ort für die standesamtlichen Trauungen der Stadt Andria." },
      { moment: "Aperitif", place: "Die Terrassen", body: "Unsere Veranda und ihr Außenbereich sind der perfekte Ort, um die Feier zu beginnen." },
      { moment: "Abendessen", place: "Der Innenhof", body: "Die Lichter schaffen die perfekte Atmosphäre für ein intimes, exklusives Abendessen mit Familie und Freunden." },
      { moment: "Regenplan", place: "Die Säle aus dem 19. Jahrhundert", body: "Bei schlechtem Wetter können wir bis zu 150 Gäste drinnen unterbringen, in zwei großen Innenräumen." },
    ],
    weekendTitle: "Ihr Hochzeitswochenende",
    weekend: [
      { day: "Freitag", title: "Willkommensessen", body: "Die Gäste kommen an und richten sich ein. Pizza aus dem Holzofen oder ein Abendessen der Murgia auf der Veranda." },
      { day: "Samstag", title: "Die Hochzeit", body: "Trauung bei Sonnenuntergang, Aperitif auf der Terrasse, Abendessen und Tanz im Innenhof." },
      { day: "Sonntag", title: "Abschiedsbrunch", body: "Ein gemütlicher Brunch, eine Olivenölverkostung oder ein Spaziergang auf den alten Hirtenwegen vor dem Abschied." },
    ],
    ceremonyTitle: "Standesamtliche Trauung",
    ceremonyText:
      "Lama di Luna ist ein offizieller Ort für die standesamtlichen Trauungen der Stadt Andria.",
    pricesTitle: "Klare Preise von Anfang an",
    prices: [
      { label: "Exklusivnutzung, 3 Nächte, 27 Gäste", price: "ab € 13.450*" },
      { label: "Menü fürs Hochzeitsessen", price: "ab € 160 pro Gast*" },
      { label: "Menü fürs Willkommensessen", price: "ab € 60 pro Gast*" },
      { label: "Menü für den Abschiedsbrunch", price: "ab € 45 pro Gast*" },
    ],
    vat: "* zuzüglich 10 % MwSt.",
    guideCta: "Den vollständigen Hochzeitsguide anfordern",
    filmLabel: "Vergangene Hochzeiten",
    filmTitle: "Eine italienisch-norwegische Hochzeit in Lama di Luna",
    filmWatch: "Hochzeitsfilm ansehen",
    filmCredit: "Film von",
    faqTitle: "Häufige Fragen",
    faqVideo: {
      q: "Gibt es ein Video von einer Hochzeit in Lama di Luna?",
      a: "Hier ist ein Beispiel für ein Video einer vergangenen Hochzeit.",
      link: "Video von Federico Cardone ansehen",
    },
    faqPhotos: {
      q: "Haben Sie weitere Fotos von vergangenen Hochzeiten?",
      a: "Hier sind einige Fotos von vergangenen Hochzeiten.",
      link: "Fotogalerie ansehen",
    },
    faq: [
      { q: "Müssen wir die ganze Masseria buchen?", a: "Ja. Jede Hochzeit ist exklusiv, mit einem Mindestaufenthalt von zwei Nächten." },
      { q: "Wo schlafen die anderen Gäste?", a: "Wir beherbergen 27 Gäste auf dem Gut und empfehlen Partnerhotels in der Nähe, mit Shuttle auf Anfrage." },
      { q: "Können wir eine eigene Hochzeitsplanerin und eigene Dienstleister mitbringen?", a: "Ja, auf Anfrage." },
      { q: "Bis wann können wir tanzen?", a: "Ohne Nachbarn in der Nähe kann die Feier bis spät in die Nacht dauern." },
      { q: "Wie kommen unsere Gäste zu uns?", a: "Der Flughafen Bari ist 50 Minuten entfernt. Die Gäste können am Flughafen ein Auto mieten, oder wir helfen bei der Organisation privater Transfers für Gruppen." },
    ],
    enquireTitle: "Erzählen Sie uns von Ihrem Tag",
    enquireText: "Wir antworten innerhalb von 24 Stunden mit Verfügbarkeit und unserem Hochzeitsguide.",
    form: {
      names: "Ihre Namen",
      email: "E-Mail",
      country: "Land",
      date: "Wunschtermin oder Jahreszeit",
      guestsLabel: "Anzahl der Gäste",
      guests: ["Bis 30", "30–80", "80–120", "120–150"],
      ceremonyLabel: "Art der Trauung",
      ceremony: ["Symbolisch", "Standesamtlich", "Kirchlich", "Noch unentschieden"],
      budgetLabel: "Budget",
      budget: ["Unter 30.000 €", "30.000–60.000 €", "Über 60.000 €"],
      plannerLabel: "Haben Sie eine Hochzeitsplanerin?",
      planner: ["Noch nicht", "Ja"],
      more: "Erzählen Sie uns mehr",
      select: "Auswählen",
      privacyBefore: "Ich habe die ",
      privacyLink: "Datenschutzerklärung",
      privacyAfter: " gelesen und akzeptiere sie",
      button: "Hochzeitsdetails anfordern",
      success: "Vielen Dank. Wir antworten innerhalb von 24 Stunden mit Verfügbarkeit und unserem Hochzeitsguide.",
    },
  },
}
