import type { Locale } from "@/lib/i18n"

// Title and description of every public page, in the page's own language, built from what the same page shows.
// `title` is left out for the experience pages: their title is the name of the experience plus the brand (see seo.ts).
// Weddings is on hold with Agostino and is copied here exactly as it was.
export type Meta = { title?: string; description: string }

export const pages: Record<string, Partial<Record<Locale, Meta>>> = {
  "": {
    en: {
      title: "Masseria Puglia: Hotel, organic olive farm Lama di Luna",
      description: "A farm stay in northern Puglia: 11 guest rooms, organic olive groves and vineyards, dinner at The Veranda and a pool above the olive fields.",
    },
    it: {
      title: "Masseria Puglia: Hotel, agriturismo Lama di Luna",
      description: "Una masseria biologica nel nord della Puglia: 11 camere, uliveti e vigneti, la cena alla Veranda e una piscina affacciata sugli ulivi.",
    },
    fr: {
      title: "Masseria Puglia : Hôtel, agritourisme Lama di Luna",
      description: "Une masseria biologique dans le nord des Pouilles : 11 chambres, oliveraies et vignes, le dîner à La Véranda et une piscine face aux oliviers.",
    },
    de: {
      title: "Masseria Puglia: Hotel, Agrotourismus Lama di Luna",
      description: "Eine biologische Masseria im Norden Apuliens: 11 Zimmer, Olivenhaine, Abendessen im Restaurant Die Veranda und ein Pool mit Blick auf die Olivenfelder.",
    },
  },
  rooms: {
    en: {
      title: "Rooms and Suites in a Puglia Masseria | Lama di Luna",
      description: "Rooms once lived in by settlers, with thick stone walls and a fireplace. Coloni, Murgia, two family suites and a deluxe suite, on the inner courtyard.",
    },
    it: {
      title: "Camere e suite in masseria in Puglia | Lama di Luna",
      description: "Camere che furono dimore dei coloni, con spessi muri di pietra e il camino. Coloni, Murgia, due suite familiari e una suite deluxe sulla corte interna.",
    },
    fr: {
      title: "Chambres et suites en masseria, Pouilles | Lama di Luna",
      description: "Les anciens logis des colons, murs de pierre épais et cheminée. Coloni, Murgia, deux suites familiales et une suite deluxe, sur la cour intérieure.",
    },
    de: {
      title: "Zimmer und Suiten in der Masseria, Apulien | Lama di Luna",
      description: "Zimmer, die einst Siedlerwohnungen waren, mit dicken Steinmauern und Kamin. Coloni, Murgia, zwei Familiensuiten und eine Deluxe Suite zum Innenhof.",
    },
  },
  restaurant: {
    en: {
      title: "The Veranda Restaurant, Farm to Table | Lama di Luna",
      description: "A fixed menu that changes every day, built on the estate's oil, wine and vegetables and on local producers. Dinner at eight, for guests staying with us.",
    },
    it: {
      title: "La Veranda, ristorante farm to table | Lama di Luna",
      description: "Un menù fisso che cambia ogni giorno, con olio, vino e verdure della tenuta e i produttori della zona. Cena alle otto, per gli ospiti della masseria.",
    },
    fr: {
      title: "La Véranda, restaurant de la ferme à la table | Lama di Luna",
      description: "Un menu unique qui change chaque jour, avec huile, vin et légumes du domaine et de producteurs locaux. Dîner à vingt heures, pour les hôtes de la masseria.",
    },
    de: {
      title: "Die Veranda, Farm to Table Restaurant | Lama di Luna",
      description: "Ein festes Menü, das sich täglich ändert, mit Öl, Wein und Gemüse vom Gut und Erzeugern der Region. Abendessen um acht, für die Gäste der Masseria.",
    },
  },
  farm: {
    en: {
      title: "A Working Organic Farm in Puglia | Lama di Luna",
      description: "A working organic farm of olive and almond groves, vineyards and cherry orchards, bordering the Alta Murgia National Park. Farmed by the Petroni family.",
    },
    it: {
      title: "Azienda agricola biologica in Puglia | Lama di Luna",
      description: "Azienda agricola biologica con uliveti, mandorleti, vigneti e ciliegeti, al confine con il Parco Nazionale dell'Alta Murgia, della famiglia Petroni.",
    },
    fr: {
      title: "Ferme biologique en activité, Pouilles | Lama di Luna",
      description: "Une ferme biologique avec oliveraies, amanderaies, vignes et cerisaies, aux portes du Parc national de l'Alta Murgia. La famille Petroni la cultive.",
    },
    de: {
      title: "Aktiver Biobauernhof in Apulien | Lama di Luna",
      description: "Ein Biobauernhof mit Olivenhainen, Mandelhainen, Weinbergen und Kirschgärten am Rand des Nationalparks Alta Murgia, geführt von der Familie Petroni.",
    },
  },
  story: {
    en: {
      title: "The Story of the Masseria | Lama di Luna",
      description: "Lama di Luna means Valley of the Moon. How the masseria and its land were lived in, left to decline and brought back to life by the Petroni family.",
    },
    it: {
      title: "La storia della masseria | Lama di Luna",
      description: "Lama di Luna significa Valle della Luna. Come la masseria e la sua terra furono abitate, abbandonate e riportate in vita dalla famiglia Petroni.",
    },
    fr: {
      title: "L'histoire de la masseria | Lama di Luna",
      description: "Lama di Luna signifie Vallée de la Lune. Comment la masseria et ses terres ont été habitées, délaissées puis ramenées à la vie par la famille Petroni.",
    },
    de: {
      title: "Die Geschichte der Masseria | Lama di Luna",
      description: "Lama di Luna heißt Tal des Mondes. Wie die Masseria und ihr Land bewohnt, dem Verfall überlassen und von der Familie Petroni wieder belebt wurden.",
    },
  },
  experiences: {
    en: {
      title: "Experiences on the Estate | Lama di Luna",
      description: "Olive oil tasting and tour, a pasta cooking class, massages, bicycles, yoga, the pool, the library and horse riding in the National Park.",
    },
    it: {
      title: "Esperienze in tenuta | Lama di Luna",
      description: "Degustazione e tour dell'olio, corso di pasta fresca, massaggi, biciclette, yoga, piscina, biblioteca e passeggiate a cavallo nel Parco Nazionale.",
    },
    fr: {
      title: "Expériences au domaine | Lama di Luna",
      description: "Dégustation et visite de l'huile d'olive, cours de pâtes fraîches, massages, vélos, yoga, piscine, bibliothèque et équitation dans le Parc national.",
    },
    de: {
      title: "Erlebnisse auf dem Gut | Lama di Luna",
      description: "Olivenölverkostung mit Führung, Kochkurs für frische Pasta, Massagen, Fahrräder, Yoga, Pool, Bibliothek und Reiten im Nationalpark.",
    },
  },
  contact: {
    en: {
      title: "Contact and How to Find Us | Lama di Luna",
      description: "Write to us with the contact form or call between 8am and 8pm, Central European Time. Directions from the A14 motorway to the masseria near Andria.",
    },
    it: {
      title: "Contatti e come raggiungerci | Lama di Luna",
      description: "Scrivici con il modulo o chiamaci tra le 8 e le 20, ora dell'Europa centrale. Le indicazioni dall'autostrada A14 fino alla masseria, vicino Andria.",
    },
    fr: {
      title: "Contact et accès | Lama di Luna",
      description: "Contactez la masseria avec le formulaire ou par téléphone, de 8 h à 20 h, heure d'Europe centrale. L'itinéraire depuis l'autoroute A14, près d'Andria.",
    },
    de: {
      title: "Kontakt und Anfahrt | Lama di Luna",
      description: "Schreiben Sie uns über das Kontaktformular oder rufen Sie zwischen 8 und 20 Uhr an. Die Anfahrt von der Autobahn A14 bis zur Masseria bei Andria.",
    },
  },
  booking: {
    en: {
      title: "Book Your Stay | Lama di Luna",
      description: "Choose your dates and the number of guests to check availability and book a room at Lama di Luna, a masseria in northern Puglia.",
    },
    it: {
      title: "Prenota il tuo soggiorno | Lama di Luna",
      description: "Scegli le date e il numero di ospiti per verificare la disponibilità e prenotare una camera a Lama di Luna, masseria nel nord della Puglia.",
    },
    fr: {
      title: "Réservez votre séjour | Lama di Luna",
      description: "Choisissez vos dates et le nombre de personnes pour vérifier la disponibilité et réserver une chambre à Lama di Luna, masseria du nord des Pouilles.",
    },
    de: {
      title: "Buchen Sie Ihren Aufenthalt | Lama di Luna",
      description: "Wählen Sie Reisedaten und Gästezahl, prüfen Sie die Verfügbarkeit und buchen Sie ein Zimmer in Lama di Luna, einer Masseria im Norden Apuliens.",
    },
  },
  privacy: {
    en: {
      title: "Privacy Policy | Lama di Luna",
      description: "How Lama di Luna handles the data you send through the contact form and how it counts visits without cookies. Data controller: Azienda Agricola Lama di Luna.",
    },
    it: {
      title: "Informativa sulla privacy | Lama di Luna",
      description: "Come Lama di Luna tratta i dati inviati con il modulo di contatto e come conta le visite senza cookie. Titolare del trattamento: Azienda Agricola Lama di Luna.",
    },
    fr: {
      title: "Politique de confidentialité | Lama di Luna",
      description: "Comment Lama di Luna traite les données du formulaire de contact et compte les visites sans cookies. Responsable du traitement : Azienda Agricola Lama di Luna.",
    },
    de: {
      title: "Datenschutzerklärung | Lama di Luna",
      description: "Wie Lama di Luna die Daten aus dem Kontaktformular behandelt und Besuche ohne Cookies zählt. Verantwortlicher: Azienda Agricola Lama di Luna.",
    },
  },
  weddings: {
    en: {
      title: "Wedding Venue in Puglia | Exclusive Masseria – Lama di Luna",
      description:
        "Get married at Lama di Luna, an exclusive late 1700s masseria on a 210-hectare organic estate near Castel del Monte. Up to 150 guests, 27 sleeping on site.",
    },
    it: {
      title: "Matrimonio in Puglia, vicino a Castel del Monte | Lama di Luna",
      description:
        "Sposatevi a Lama di Luna, una masseria di fine Settecento in esclusiva su una tenuta biologica di 210 ettari vicino a Castel del Monte. Fino a 150 ospiti, 27 che dormono in tenuta.",
    },
    fr: {
      title: "Lieu de mariage dans les Pouilles | Masseria en exclusivité – Lama di Luna",
      description:
        "Mariez-vous à Lama di Luna, une masseria de la fin du XVIIIe siècle en exclusivité sur un domaine biologique de 210 hectares près de Castel del Monte. Jusqu'à 150 invités, 27 hébergés sur place.",
    },
    de: {
      title: "Hochzeitslocation in Apulien | Exklusive Masseria – Lama di Luna",
      description:
        "Heiraten Sie in Lama di Luna, einer exklusiven Masseria aus dem späten 18. Jahrhundert auf einem 210 Hektar großen Biogut bei Castel del Monte. Bis zu 150 Gäste, 27 übernachten auf dem Gut.",
    },
  },
  retreats: {
    en: {
      title: "Host a Yoga Retreat in Puglia, Whole Masseria | Lama di Luna",
      description: "Host your yoga, wellness or company retreat in Puglia: the whole masseria for your group, 11 rooms for up to 27 people, a yoga room with heated floor, a pool.",
    },
    it: {
      title: "Ritiro yoga in Puglia, masseria in esclusiva | Lama di Luna",
      description: "Organizza il tuo ritiro in Puglia: l'intera masseria per il tuo gruppo, 11 camere per 27 persone, sala yoga del 1700 con pavimento riscaldato e piscina.",
    },
    fr: {
      title: "Retraite de yoga dans les Pouilles | Lama di Luna",
      description: "Organisez votre retraite dans les Pouilles : toute la masseria pour votre groupe, 11 chambres jusqu'à 27 personnes, salle de yoga au sol chauffant, piscine.",
    },
    de: {
      title: "Yoga-Retreat in Apulien, ganze Masseria | Lama di Luna",
      description: "Ihr Retreat in Apulien: die ganze Masseria für Ihre Gruppe, 11 Zimmer für bis zu 27 Personen, Yogaraum mit Fußbodenheizung und Pool.",
    },
  },
  stay: {
    en: {
      title: "Farm Stay in Puglia with Pool, near Andria | Lama di Luna",
      description: "An organic farm stay (agriturismo) in northern Puglia near Andria: 11 rooms, a pool over the olive trees, dinner at The Veranda, breakfast in the old refectory.",
    },
    it: {
      title: "Agriturismo in Puglia con piscina vicino ad Andria",
      description: "Agriturismo biologico nel nord della Puglia, vicino ad Andria: 11 camere, una piscina sugli ulivi, la cena alla Veranda e la colazione nell'antico refettorio.",
    },
    fr: {
      title: "Agritourisme dans les Pouilles avec piscine, près d'Andria",
      description: "Agritourisme bio dans le nord des Pouilles, près d'Andria : 11 chambres, piscine face aux oliviers, dîner à La Véranda, petit déjeuner dans l'ancien réfectoire.",
    },
    de: {
      title: "Agriturismo in Apulien mit Pool bei Andria | Lama di Luna",
      description: "Biologischer Agriturismo in Nordapulien bei Andria: 11 Zimmer, Pool mit Blick auf die Olivenbäume, Abendessen in der Veranda, Frühstück im alten Refektorium.",
    },
  },
  "whole-masseria": {
    en: {
      title: "Whole Masseria in Puglia for Family & Friends | Lama di Luna",
      description: "Reserve an entire masseria in Puglia for your family or group of friends: eleven rooms for up to 27 people, with the pool, courtyard and refectory.",
    },
    it: {
      title: "Masseria in esclusiva in Puglia per gruppi | Lama di Luna",
      description: "Una masseria in esclusiva in Puglia per famiglie e gruppi di amici: undici camere per un massimo di 27 persone, con piscina, corte interna e refettorio.",
    },
    fr: {
      title: "Masseria entière pour groupes, Pouilles | Lama di Luna",
      description: "Une masseria entière dans les Pouilles pour une famille ou un groupe d'amis : onze chambres pour 27 personnes maximum, avec piscine, cour et réfectoire.",
    },
    de: {
      title: "Ganze Masseria für Gruppen in Apulien | Lama di Luna",
      description: "Eine ganze Masseria in Apulien für Familien und Freundesgruppen: elf Zimmer für bis zu 27 Personen, mit Pool, Innenhof und Refektorium.",
    },
  },
  "castel-del-monte": {
    en: {
      title: "Masseria near Castel del Monte, Puglia | Lama di Luna",
      description: "Where to stay near Castel del Monte, Puglia: an organic masseria 20 minutes by car from the castle and 25 from Andria, with eleven rooms and a pool.",
    },
    it: {
      title: "Masseria vicino a Castel del Monte, Andria | Lama di Luna",
      description: "Agriturismo biologico in Puglia, a 20 minuti di macchina da Castel del Monte e 25 da Andria: undici camere in masseria, piscina e ristorante per gli ospiti.",
    },
    fr: {
      title: "Masseria près de Castel del Monte, Pouilles | Lama di Luna",
      description: "Où dormir près de Castel del Monte, dans les Pouilles : une masseria biologique à 20 minutes en voiture du château, avec onze chambres et une piscine.",
    },
    de: {
      title: "Masseria bei Castel del Monte, Apulien | Lama di Luna",
      description: "Übernachten bei Castel del Monte in Apulien: eine Bio-Masseria, 20 Autominuten vom Kastell und 25 von Andria, mit elf Zimmern, Pool und Restaurant.",
    },
  },
  "getting-here": {
    en: {
      title: "Getting to Lama di Luna, near Andria in Puglia",
      description: "How to reach Lama di Luna by plane, train or car: Bari airport is about 50 minutes away by car. Where your guests sleep, here and in the towns nearby.",
    },
    it: {
      title: "Come arrivare a Lama di Luna, vicino ad Andria, in Puglia",
      description: "Come arrivare a Lama di Luna in aereo, in treno e in macchina: l'aeroporto di Bari è a circa 50 minuti. Dove dormono i tuoi ospiti, qui e nei dintorni.",
    },
    fr: {
      title: "Venir à Lama di Luna, près d'Andria, dans les Pouilles",
      description: "Venir à Lama di Luna en avion, en train ou en voiture : l'aéroport de Bari est à environ 50 minutes. Où dorment vos invités, ici et dans les environs.",
    },
    de: {
      title: "Anreise nach Lama di Luna bei Andria in Apulien",
      description: "Anreise nach Lama di Luna mit Flugzeug, Zug oder Auto: Vom Flughafen Bari sind es etwa 50 Autominuten. Wo Ihre Gäste schlafen, hier und in der Umgebung.",
    },
  },
  "rooms/coloni": {
    en: { title: "Coloni Double Room | Lama di Luna", description: "Once a settler's home: thick stone walls, an open fireplace, pine and olive wood beds and a window onto the courtyard. Sleeps 2, 25 m²." },
    it: { title: "Camera doppia Coloni | Lama di Luna", description: "Un tempo casa dei coloni: spessi muri di pietra, camino aperto, letti in pino e legno d'ulivo, finestra sulla corte interna. Per 2 persone, 25 m²." },
    fr: { title: "Chambre double Coloni | Lama di Luna", description: "Autrefois le logis des colons : murs de pierre épais, cheminée ouverte, lits en pin et bois d'olivier, fenêtre sur la cour. Pour 2 personnes, 25 m²." },
    de: { title: "Doppelzimmer Coloni | Lama di Luna", description: "Einst das Zuhause von Siedlern: dicke Steinmauern, offener Kamin, Betten aus Pinie und Olivenholz, Fenster zum Innenhof. Für 2 Personen, 25 m²." },
  },
  "rooms/murgia": {
    en: { title: "Murgia Double Room | Lama di Luna", description: "Whitewashed stone, a ceiling of terracotta cylinders, a brass bed, natural sheepskin and linen. Sleeps 2, 32 m², open fireplace." },
    it: { title: "Camera doppia Murgia | Lama di Luna", description: "Pietra bianca, soffitto a volta in cilindri di terracotta, letto in ottone e luce da est. Per 2 persone, 32 m², con camino aperto." },
    fr: { title: "Chambre double Murgia | Lama di Luna", description: "Pierre blanchie, plafond voûté en cylindres de terre cuite, lit en laiton et lumière de l'est. Pour 2 personnes, 32 m², avec cheminée ouverte." },
    de: { title: "Doppelzimmer Murgia | Lama di Luna", description: "Weiß gekalkter Stein, eine Decke aus Terrakotta-Zylindern, ein Messingbett, Schaffell und Leinen. Für 2 Personen, 32 m², mit offenem Kamin." },
  },
  "rooms/family-suite": {
    en: { title: "Family Suite, Two Connecting Rooms | Lama di Luna", description: "Two large connecting rooms with a shared bathroom, a jacuzzi bathtub and a door onto the courtyard for the children. Sleeps 4, 54 m²." },
    it: { title: "Family Suite, due camere comunicanti | Lama di Luna", description: "Due grandi camere comunicanti con bagno in comune, vasca idromassaggio e una porta sulla corte per i bambini. Per 4 persone, 54 m²." },
    fr: { title: "Family Suite, deux chambres communicantes | Lama di Luna", description: "Deux grandes chambres communicantes avec salle de bain commune, baignoire jacuzzi et une porte sur la cour pour les enfants. Pour 4 personnes, 54 m²." },
    de: { title: "Family Suite, zwei verbundene Zimmer | Lama di Luna", description: "Zwei große verbundene Zimmer mit gemeinsamem Bad, Dusche und Jacuzzi-Wanne und einer Tür zum Innenhof für die Kinder. Für 4 Personen, 54 m²." },
  },
  "rooms/masseria": {
    en: { title: "Family Suite Masseria with Private Sauna | Lama di Luna", description: "Large stone rooms with two separate bedrooms, a jacuzzi bathtub, an open fireplace and a private sauna. Sleeps 4, 50 m²." },
    it: { title: "Family Suite Masseria con sauna privata | Lama di Luna", description: "Ampie camere di pietra con due camere da letto separate, vasca idromassaggio, camino aperto e sauna privata. Per 4 persone, 50 m²." },
    fr: { title: "Family Suite Masseria avec sauna privé | Lama di Luna", description: "De grandes pièces de pierre avec deux chambres séparées, baignoire jacuzzi, cheminée ouverte et sauna privé. Pour 4 personnes, 50 m²." },
    de: { title: "Family Suite Masseria mit privater Sauna | Lama di Luna", description: "Große Räume aus Stein mit zwei getrennten Schlafzimmern, Whirlpoolbadewanne, offenem Kamin und privater Sauna. Für 4 Personen, 50 m²." },
  },
  "rooms/suite-deluxe-masseria": {
    en: { title: "Suite Deluxe Masseria with Mini Pool | Lama di Luna", description: "A mini pool in the room, a private hammam in a cave, a vaulted stone ceiling and a panoramic terrace over the olive groves. Sleeps 3, 60 m²." },
    it: { title: "Suite deluxe con mini piscina | Lama di Luna", description: "Una mini piscina in camera, un hammam privato in una grotta, una volta in pietra e una terrazza panoramica sugli uliveti. Per 3 persone, 60 m²." },
    fr: { title: "Suite deluxe avec mini piscine | Lama di Luna", description: "Une mini piscine dans la chambre, un hammam privé dans une grotte, une voûte de pierre, une terrasse sur les oliveraies. Pour 3 personnes, 60 m²." },
    de: { title: "Deluxe Suite mit Minipool | Lama di Luna", description: "Ein Minipool im Zimmer, ein privates Hammam in einer Grotte, ein Steingewölbe und eine Panoramaterrasse über den Olivenhainen. Für 3 Personen, 60 m²." },
  },
  "experiences/olive-harvest": {
    en: { description: "A tour of the farm from irrigation to harvest, with the olive varieties grown here, ending on the veranda with a tasting of our extra virgin oils." },
    it: { description: "Un tour dell'azienda dall'irrigazione alla raccolta, con le varietà di olivo coltivate qui, e sulla veranda la degustazione dei nostri oli extravergine." },
    fr: { description: "Une visite de la ferme, de l'irrigation à la récolte, avec les variétés d'oliviers d'ici, et sur la véranda une dégustation de nos huiles extra vierges." },
    de: { description: "Eine Führung über den Hof, von der Bewässerung bis zur Ernte, mit den Olivensorten des Gutes, und auf der Veranda eine Verkostung nativer Olivenöle extra." },
  },
  "experiences/cooking-class": {
    en: { description: "An hour with our cooks making orecchiette, strascinati and cavatelli by hand, then eating them with a sauce of the estate's organic tomatoes." },
    it: { description: "Un'ora con le nostre cuoche per fare a mano orecchiette, strascinati e cavatelli, da mangiare poi con il sugo dei pomodori biologici dell'orto." },
    fr: { description: "Une heure avec nos cuisinières pour faire à la main orecchiette, strascinati et cavatelli, puis les goûter avec une sauce de tomates bio du potager." },
    de: { description: "Eine Stunde mit unseren Köchinnen: Orecchiette, Strascinati und Cavatelli von Hand formen und mit einer Sauce aus den Biotomaten unseres Gartens essen." },
  },
  "experiences/massages": {
    en: { description: "On request, a relaxing or energising massage of one hour in a historic part of the masseria, given by a massage therapist who comes to Lama di Luna." },
    it: { description: "Su richiesta, un massaggio rilassante o energizzante di un'ora in una parte storica della masseria, da prenotare in anticipo a Lama di Luna." },
    fr: { description: "Sur demande, un massage relaxant ou tonifiant d'une heure dans une partie historique de la masseria, à réserver à l'avance à Lama di Luna." },
    de: { description: "Auf Anfrage eine entspannende oder belebende Massage von einer Stunde in einem historischen Teil der Masseria, im Voraus zu buchen bei Lama di Luna." },
  },
  "experiences/bicycle-ride": {
    en: { description: "Pedal bicycles to rent for our guests: ride the small roads of the estate, the olive rows of the Andria plain or the quiet road toward Castel del Monte." },
    it: { description: "Biciclette a noleggio per gli ospiti: le stradine della tenuta, i filari d'ulivo della piana di Andria o la strada poco trafficata verso Castel del Monte." },
    fr: { description: "Des vélos à louer pour les hôtes : les chemins du domaine, les rangs d'oliviers de la plaine d'Andria ou la route peu fréquentée vers Castel del Monte." },
    de: { description: "Fahrräder zum Mieten für Gäste: auf den kleinen Wegen des Gutes, zwischen den Olivenreihen bei Andria oder auf der ruhigen Straße nach Castel del Monte." },
  },
  "experiences/cinema-room": {
    en: { description: "A cinema room with over 900 DVDs of classic Italian and international films in an old bookcase, for guests staying at the masseria." },
    it: { description: "Una sala cinema con oltre 900 DVD di film classici italiani e internazionali in una vecchia libreria, per gli ospiti della masseria." },
    fr: { description: "Une salle de cinéma avec plus de 900 DVD de films classiques italiens et internationaux dans une vieille bibliothèque, pour les hôtes de la masseria." },
    de: { description: "Ein Kinoraum mit über 900 DVDs klassischer italienischer und internationaler Filme in einem alten Bücherschrank, für die Gäste der Masseria." },
  },
  "experiences/yoga": {
    en: { description: "Yoga in the indoor room with a heated floor or on the grass by the pool. Mats and equipment provided, on your own or with a teacher." },
    it: { description: "Yoga nella sala interna con pavimento riscaldato o sul prato accanto alla piscina. Tappetini e attrezzatura inclusi, da soli o con un maestro." },
    fr: { description: "Du yoga dans la salle intérieure au sol chauffé ou sur l'herbe près de la piscine. Tapis et matériel fournis, seul ou avec un professeur." },
    de: { description: "Yoga im Innenraum mit beheiztem Boden oder auf dem Rasen am Pool. Matten und Zubehör sind vorhanden, allein oder mit einer Lehrerin." },
  },
  "experiences/infinity-pool": {
    en: { description: "A salt water infinity pool shaped like a lake, with sun loungers and a lawn, looking out over the olive trees of Andria. For guests staying overnight." },
    it: { description: "Una piscina a sfioro a forma di lago, con acqua salata, lettini e prato, affacciata sugli olivi monumentali di Andria. Per gli ospiti che pernottano." },
    fr: { description: "Une piscine à débordement en forme de lac, à l'eau salée, avec transats et pelouse, face aux oliviers d'Andria. Réservée aux hôtes qui dorment sur place." },
    de: { description: "Ein Infinity Pool in Form eines Sees mit Salzwasser, Liegen und Rasen, mit Blick auf die monumentalen Olivenbäume von Andria. Für Übernachtungsgäste." },
  },
  "experiences/estate-walk": {
    en: { description: "Walk the small roads between olive groves, vineyards and almond groves, or out into the National Park, among foxes, hawks and the flowers of spring." },
    it: { description: "Si cammina sulle stradine tra uliveti, vigneti e mandorleti, o nel Parco Nazionale, tra volpi, falchi e i fiori di primavera della Murgia." },
    fr: { description: "On se promène sur les petits chemins entre oliveraies, vignes et amanderaies, ou dans le Parc national, parmi renards, buses et fleurs de printemps." },
    de: { description: "Spazieren Sie auf kleinen Wegen zwischen Olivenhainen, Weinbergen und Mandelhainen oder im Nationalpark, vorbei an Füchsen, Bussarden und Frühlingsblumen." },
  },
  "experiences/golf": {
    en: { description: "Two flags 80 metres apart in the meadow by the masseria, with clubs and balls for a few shots, on your own or with Pietro at sunset." },
    it: { title: "Golf Practice sul prato | Lama di Luna", description: "Due bandierine a 80 metri di distanza nel prato accanto alla masseria, con mazze e palline per qualche colpo, da soli o con Pietro al tramonto." },
    fr: { description: "Deux drapeaux à 80 mètres l'un de l'autre dans le pré près de la masseria, avec clubs et balles, seul ou avec Pietro au coucher du soleil." },
    de: { description: "Zwei Fahnen im Abstand von 80 Metern auf der Wiese neben der Masseria, mit Schlägern und Bällen, allein oder mit Pietro bei Sonnenuntergang." },
  },
  "experiences/library": {
    en: { description: "A family library of over 3,000 books, some very old, in five languages, with old typewriters, open to guests day and night, free of charge." },
    it: { description: "Una biblioteca di famiglia con oltre 3.000 libri, alcuni molto antichi, in cinque lingue, e vecchie macchine da scrivere, aperta giorno e notte." },
    fr: { description: "Une bibliothèque de famille de plus de 3 000 livres, certains très anciens, en cinq langues, et de vieilles machines à écrire, ouverte jour et nuit." },
    de: { description: "Eine Familienbibliothek mit über 3.000 Büchern, einige sehr alt, in fünf Sprachen, und alte Schreibmaschinen, für die Gäste Tag und Nacht geöffnet." },
  },
  "experiences/horse-riding": {
    en: { description: "Rides on gentle horses through holm oak and pine woods in the Alta Murgia National Park, with riding stables nearby. Children are welcome." },
    it: { description: "Passeggiate su cavalli docili tra lecci e pinete nel Parco Nazionale dell'Alta Murgia, con maneggi vicini. I bambini sono i benvenuti." },
    fr: { description: "Des balades sur des chevaux dociles dans les bois de chênes verts et de pins du Parc national de l'Alta Murgia, avec des centres équestres proches." },
    de: { description: "Ausritte auf sanften Pferden durch Steineichenwälder und Pinienwälder im Nationalpark Alta Murgia, mit Reitställen in der Nähe. Kinder sind willkommen." },
  },
}
