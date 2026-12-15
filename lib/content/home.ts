import type { Locale } from "@/lib/i18n"

type Room = { slug: string; name: string; desc: string; img: string }

export type HomeContent = {
  statementTitle: string
  statementBody: string[]
  discover: string
  roomsLabel: string
  rooms: Room[]
  roomsCta: string
  landLabel: string
  videoLabel: string
  kitchenLabel: string
  kitchenImg: string
  kitchenText: string[]
  kitchenCta: string
  fullPhoto: string
  experiencesLabel: string
  experiencesImg: string
  experiencesText: string[]
  experiencesCta: string
  whereLabel: string
  mapText: string[]
  mapCta: string
  newsletterText: string
  newsletterPlaceholder: string
  newsletterButton: string
  newsletterConsent: string
}

const IMG = {
  coloni: "/whatsapp/20261215_072953_3117796348566427.jpg",
  murgia: "/room-suite-deluxe.jpg",
  deluxe: "/room-suite-deluxe-entrance.jpg",
  land: "/experiences-hikers.jpg",
  full: "/pool-sunset.jpg",
  kitchen: "/kitchen-pomodori.jpg",
}

export const home: Record<Locale, HomeContent> = {
  en: {
    statementTitle: "An organic farmhouse stay in northern Puglia",
    statementBody: [
      "Set within a 210-hectare certified organic estate on the edge of the Alta Murgia, Lama di Luna is an 18th-century masseria carefully restored using the principles of bio-architecture, with sustainability at its heart. There are 11 guest rooms, surrounded by organic olive groves, almond orchards, vineyards and wild land. Discover the traditions of the estate through olive oil tastings and farm experiences, savour seasonal, estate-grown produce at The Veranda, our farm-to-table restaurant, or unwind by the panoramic pool overlooking the olive fields. Beyond the estate, explore the landscapes and heritage of the Alta Murgia, a lesser-known side of Puglia waiting to be discovered.",
      "Let time stand still at Lama di Luna, our Valley of the Moon.",
    ],
    discover: "Read our story",
    roomsLabel: "Stay at our home",
    rooms: [
      {
        slug: "coloni",
        name: "Coloni",
        desc: "Once a settler's dwelling, the Coloni room opens onto the inner courtyard. Fireplace, pine and olive wood beds, terracotta basin, raw cotton sheets.",
        img: IMG.coloni,
      },
      {
        slug: "murgia",
        name: "Murgia",
        desc: "Named for the wild uplands beyond the walls, the Murgia room looks out over the olive groves and open countryside. Whitewashed stone, a vaulted ceiling, brass bed from the 1800s and natural linen.",
        img: IMG.murgia,
      },
      {
        slug: "suite-deluxe-masseria",
        name: "Suite Deluxe",
        desc: "An imperial bed, a mini pool in the room, a private hammam and a panoramic terrace over the olive groves — for those who arrive intending to forget the world for a while.",
        img: IMG.deluxe,
      },
    ],
    roomsCta: "Discover the rooms",
    landLabel: "Our story",
    videoLabel: "Watch the film",
    kitchenLabel: "Taste our food",
    kitchenImg: IMG.kitchen,
    kitchenText: [
      "Breakfast arrives slowly, beneath the vaulted ceiling of the old refectory: homemade almond pastries, fresh ricotta from a neighbouring farm, jams made from the estate's own fruit, eggs from the courtyard hens, our extra virgin olive oil on warm bread and tomatoes.",
      "By arrangement, the kitchen will open for lunch and in the evening — typical Murgian and Pugliese recipes, simply made with what the estate has given that day.",
    ],
    kitchenCta: "The Veranda restaurant",
    fullPhoto: IMG.full,
    experiencesLabel: "Experience our territory",
    experiencesImg: IMG.land,
    experiencesText: [
      "Beyond the table, the estate opens itself to those who wish to explore. Walk the old drovers' paths through the Alta Murgia, ride out among the olive trees, or join the harvest when the season turns.",
      "Guided tasting of our extra virgin olive oil, cooking beside the cook in the old refectory, stargazing from the courtyard. Each experience is arranged quietly, in its own time.",
    ],
    experiencesCta: "Discover experiences",
    whereLabel: "Where We Are",
    mapText: [
      "Lama di Luna sits at the border of the Alta Murgia National Park, in Contrada Lama di Luna near Andria — twenty minutes from Castel del Monte, fifty-five from Bari airport, and twenty minutes from the Adriatic coast. An ideal base for visiting Castel del Monte, Trani, Matera, Polignano a Mare, Alberobello and the long Pugliese coast.",
    ],
    mapCta: "How to reach us",
    newsletterText: "Subscribe to our newsletter to stay close to the masseria.",
    newsletterPlaceholder: "Email address",
    newsletterButton: "Subscribe to our newsletter",
    newsletterConsent: "I accept the terms & conditions and the privacy policy",
  },
  it: {
    statementTitle: "Un soggiorno in una masseria biologica nel nord della Puglia",
    statementBody: [
      "Immersa in una tenuta biologica certificata di 210 ettari ai margini dell'Alta Murgia, Lama di Luna è una masseria del XVIII secolo, restaurata con cura secondo i principi della bioarchitettura, con la sostenibilità al centro. Le 11 camere sono circondate da uliveti biologici, mandorleti, vigneti e terre selvagge. Scopri le tradizioni della tenuta con le degustazioni di olio e le esperienze in fattoria, assapora prodotti di stagione coltivati in tenuta alla Veranda, il nostro ristorante dal campo alla tavola, oppure rilassati nella piscina panoramica affacciata sugli uliveti. Oltre la tenuta, esplora i paesaggi e il patrimonio dell'Alta Murgia, un volto meno conosciuto della Puglia che aspetta di essere scoperto.",
      "Lascia che il tempo si fermi a Lama di Luna, la nostra Valle della Luna.",
    ],
    discover: "Leggi la nostra storia",
    roomsLabel: "Le Camere",
    rooms: [
      {
        slug: "coloni",
        name: "Coloni",
        desc: "Un tempo dimora di coloni, la camera Coloni si apre sul cortile interno. Camino, letti in pino e legno d'ulivo, lavabo in terracotta, lenzuola di cotone grezzo.",
        img: IMG.coloni,
      },
      {
        slug: "murgia",
        name: "Murgia",
        desc: "Dedicata agli altopiani selvaggi oltre le mura, la camera Murgia si affaccia sugli uliveti e sulla campagna aperta. Pietra imbiancata a calce, volta a botte, letto in ottone dell'Ottocento e lino naturale.",
        img: IMG.murgia,
      },
      {
        slug: "suite-deluxe-masseria",
        name: "Suite Deluxe",
        desc: "Un letto imperiale, una mini piscina in camera, un bagno turco privato e una terrazza panoramica sugli uliveti — per chi arriva con l'intenzione di dimenticare il mondo per un po'.",
        img: IMG.deluxe,
      },
    ],
    roomsCta: "Scopri le camere",
    landLabel: "La Terra",
    videoLabel: "Guarda il film",
    kitchenLabel: "La Cucina",
    kitchenImg: IMG.kitchen,
    kitchenText: [
      "La colazione arriva lenta, sotto la volta dell'antico refettorio: dolci alle mandorle fatti in casa, ricotta fresca di una fattoria vicina, marmellate della frutta della tenuta, uova delle galline del cortile, il nostro olio extravergine d'oliva su pane caldo e pomodori.",
      "Su prenotazione, la cucina si apre la sera — ricette tipiche della Murgia e della Puglia, fatte semplicemente con ciò che la tenuta ha dato quel giorno.",
    ],
    kitchenCta: "Il ristorante La Veranda",
    fullPhoto: IMG.full,
    experiencesLabel: "Esperienze",
    experiencesImg: IMG.land,
    experiencesText: [
      "Oltre la tavola, la tenuta si apre a chi desidera esplorare. Percorri gli antichi tratturi dell'Alta Murgia, cavalca tra gli ulivi o unisciti alla raccolta quando cambia la stagione.",
      "Degustazione guidata del nostro olio extravergine d'oliva, cucina accanto alla cuoca nell'antico refettorio, osservazione delle stelle dal cortile. Ogni esperienza è organizzata con calma, nel suo tempo.",
    ],
    experiencesCta: "Scopri le esperienze",
    whereLabel: "Dove Siamo",
    mapText: [
      "Lama di Luna sorge nel cuore del Parco Nazionale dell'Alta Murgia, in Contrada Lama di Luna vicino Andria — venti minuti da Castel del Monte, cinquantacinque dall'aeroporto di Bari, un'ora dalla costa adriatica.",
      "Una base ideale per Castel del Monte, Trani, Matera, Polignano a Mare, Alberobello e la lunga costa pugliese.",
    ],
    mapCta: "Come raggiungerci",
    newsletterText: "Iscriviti alla nostra newsletter per restare vicino alla masseria.",
    newsletterPlaceholder: "Indirizzo email",
    newsletterButton: "Iscriviti alla newsletter",
    newsletterConsent: "Accetto i termini e le condizioni e la privacy policy",
  },
  fr: {
    statementTitle: "Un séjour dans une ferme biologique du nord des Pouilles",
    statementBody: [
      "Au cœur d'un domaine biologique certifié de 210 hectares, aux portes de l'Alta Murgia, Lama di Luna est une masseria du XVIIIe siècle soigneusement restaurée selon les principes de la bioarchitecture, avec la durabilité au cœur de sa démarche. Les 11 chambres sont entourées d'oliveraies biologiques, d'amanderaies, de vignes et de terres sauvages. Découvrez les traditions du domaine avec les dégustations d'huile d'olive et les expériences à la ferme, savourez des produits de saison cultivés sur place à La Véranda, notre restaurant de la ferme à la table, ou détendez-vous au bord de la piscine panoramique qui domine les champs d'oliviers. Au-delà du domaine, explorez les paysages et le patrimoine de l'Alta Murgia, une facette méconnue des Pouilles qui attend d'être découverte.",
      "Laissez le temps s'arrêter à Lama di Luna, notre Vallée de la Lune.",
    ],
    discover: "Découvrez notre histoire",
    roomsLabel: "Séjournez chez nous",
    rooms: [
      {
        slug: "coloni",
        name: "Coloni",
        desc: "Ancienne demeure de colons, la chambre Coloni donne sur la cour intérieure. Cheminée, lits en pin et en bois d'olivier, vasque en terre cuite, draps en coton brut.",
        img: IMG.coloni,
      },
      {
        slug: "murgia",
        name: "Murgia",
        desc: "Baptisée d'après les hauts plateaux sauvages au delà des murs, la chambre Murgia s'ouvre sur les oliveraies et la campagne. Pierre blanchie à la chaux, plafond voûté, lit en laiton du XIXe siècle et lin naturel.",
        img: IMG.murgia,
      },
      {
        slug: "suite-deluxe-masseria",
        name: "Suite Deluxe",
        desc: "Un lit impérial, une mini piscine dans la chambre, un hammam privé et une terrasse panoramique sur les oliveraies, pour ceux qui arrivent avec l'envie d'oublier le monde pour un temps.",
        img: IMG.deluxe,
      },
    ],
    roomsCta: "Découvrez les chambres",
    landLabel: "Notre histoire",
    videoLabel: "Regardez le film",
    kitchenLabel: "Goûtez notre cuisine",
    kitchenImg: IMG.kitchen,
    kitchenText: [
      "Le petit déjeuner arrive lentement, sous la voûte de l'ancien réfectoire : pâtisseries aux amandes maison, ricotta fraîche d'une ferme voisine, confitures des fruits du domaine, œufs des poules de la cour, notre huile d'olive extra vierge sur du pain chaud et des tomates.",
      "Sur demande, la cuisine ouvre pour le déjeuner et le soir : recettes typiques de la Murgia et des Pouilles, préparées simplement avec ce que le domaine a donné ce jour-là.",
    ],
    kitchenCta: "Le restaurant La Véranda",
    fullPhoto: IMG.full,
    experiencesLabel: "Découvrez notre territoire",
    experiencesImg: IMG.land,
    experiencesText: [
      "Au delà de la table, le domaine s'ouvre à ceux qui souhaitent l'explorer. Parcourez les anciens chemins de transhumance de l'Alta Murgia, partez à cheval parmi les oliviers ou participez à la récolte quand la saison change.",
      "Dégustation guidée de notre huile d'olive extra vierge, cuisine aux côtés de la cuisinière dans l'ancien réfectoire, observation des étoiles depuis la cour. Chaque expérience s'organise en douceur, à son rythme.",
    ],
    experiencesCta: "Découvrez les expériences",
    whereLabel: "Où nous trouver",
    mapText: [
      "Lama di Luna se trouve aux portes du Parc national de l'Alta Murgia, dans la Contrada Lama di Luna près d'Andria, à vingt minutes de Castel del Monte, cinquante-cinq de l'aéroport de Bari et vingt de la côte adriatique. Une base idéale pour visiter Castel del Monte, Trani, Matera, Polignano a Mare, Alberobello et la longue côte des Pouilles.",
    ],
    mapCta: "Comment venir",
    newsletterText: "Abonnez-vous à notre newsletter pour rester proche de la masseria.",
    newsletterPlaceholder: "Adresse e-mail",
    newsletterButton: "Abonnez-vous à notre newsletter",
    newsletterConsent: "J'accepte les conditions générales et la politique de confidentialité",
  },
  de: {
    statementTitle: "Ein Aufenthalt auf einem Biobauernhof im Norden Apuliens",
    statementBody: [
      "Inmitten eines 210 Hektar großen, zertifizierten Biogutes am Rand der Alta Murgia ist Lama di Luna eine Masseria aus dem 18. Jahrhundert, sorgfältig nach den Prinzipien der Baubiologie restauriert, mit Nachhaltigkeit im Mittelpunkt. Die 11 Gästezimmer sind umgeben von biologischen Olivenhainen, Mandelhainen, Weinbergen und wilder Natur. Entdecken Sie die Traditionen des Gutes bei Olivenölverkostungen und Hoferlebnissen, genießen Sie saisonale Erzeugnisse vom eigenen Gut in Die Veranda, unserem Farm to Table Restaurant, oder entspannen Sie am Panoramapool mit Blick auf die Olivenfelder. Jenseits des Gutes erkunden Sie die Landschaften und das Erbe der Alta Murgia, eine weniger bekannte Seite Apuliens, die darauf wartet, entdeckt zu werden.",
      "Lassen Sie die Zeit stillstehen in Lama di Luna, unserem Tal des Mondes.",
    ],
    discover: "Unsere Geschichte",
    roomsLabel: "Wohnen Sie bei uns",
    rooms: [
      {
        slug: "coloni",
        name: "Coloni",
        desc: "Einst die Wohnung von Siedlern, öffnet sich das Zimmer Coloni zum Innenhof. Kamin, Betten aus Pinien und Olivenholz, Waschbecken aus Terrakotta, Bettwäsche aus Rohbaumwolle.",
        img: IMG.coloni,
      },
      {
        slug: "murgia",
        name: "Murgia",
        desc: "Benannt nach der wilden Hochebene jenseits der Mauern, blickt das Zimmer Murgia auf die Olivenhaine und die offene Landschaft. Weiß gekalkter Stein, ein Gewölbe, ein Messingbett aus dem 19. Jahrhundert und naturbelassenes Leinen.",
        img: IMG.murgia,
      },
      {
        slug: "suite-deluxe-masseria",
        name: "Suite Deluxe",
        desc: "Ein Kaiserbett, ein Minipool im Zimmer, ein privates Hammam und eine Panoramaterrasse über den Olivenhainen, für alle, die hier ankommen, um die Welt eine Weile zu vergessen.",
        img: IMG.deluxe,
      },
    ],
    roomsCta: "Die Zimmer entdecken",
    landLabel: "Unsere Geschichte",
    videoLabel: "Den Film ansehen",
    kitchenLabel: "Kosten Sie unsere Küche",
    kitchenImg: IMG.kitchen,
    kitchenText: [
      "Das Frühstück kommt in Ruhe, unter dem Gewölbe des alten Refektoriums: hausgemachtes Mandelgebäck, frischer Ricotta von einem Nachbarhof, Marmeladen aus dem Obst des Gutes, Eier von den Hühnern aus dem Hof, unser natives Olivenöl extra auf warmem Brot mit Tomaten.",
      "Auf Anfrage öffnet die Küche auch mittags und abends: typische Rezepte aus der Murgia und aus Apulien, schlicht zubereitet mit dem, was das Gut an diesem Tag hervorgebracht hat.",
    ],
    kitchenCta: "Das Restaurant Die Veranda",
    fullPhoto: IMG.full,
    experiencesLabel: "Erleben Sie unsere Region",
    experiencesImg: IMG.land,
    experiencesText: [
      "Jenseits des Tisches öffnet sich das Gut allen, die es erkunden möchten. Wandern Sie auf den alten Hirtenwegen durch die Alta Murgia, reiten Sie zwischen den Olivenbäumen oder helfen Sie bei der Ernte, wenn die Jahreszeit wechselt.",
      "Geführte Verkostung unseres nativen Olivenöls extra, Kochen an der Seite unserer Köchin im alten Refektorium, Sternbeobachtung vom Innenhof aus. Jedes Erlebnis wird in Ruhe organisiert, ganz in seinem eigenen Rhythmus.",
    ],
    experiencesCta: "Erlebnisse entdecken",
    whereLabel: "Wo wir sind",
    mapText: [
      "Lama di Luna liegt am Rand des Nationalparks Alta Murgia, in der Contrada Lama di Luna bei Andria: zwanzig Minuten von Castel del Monte, fünfundfünfzig vom Flughafen Bari und zwanzig Minuten von der Adriaküste entfernt. Ein idealer Ausgangspunkt für Ausflüge nach Castel del Monte, Trani, Matera, Polignano a Mare, Alberobello und an die lange Küste Apuliens.",
    ],
    mapCta: "Anreise",
    newsletterText: "Abonnieren Sie unseren Newsletter, um der Masseria nahe zu bleiben.",
    newsletterPlaceholder: "E-Mail-Adresse",
    newsletterButton: "Newsletter abonnieren",
    newsletterConsent: "Ich akzeptiere die Allgemeinen Geschäftsbedingungen und die Datenschutzerklärung",
  },
}
