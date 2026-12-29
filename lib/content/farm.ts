import type { Locale } from "@/lib/i18n"

type Block = { eyebrow: string; title: string; body: string[]; img: string }
type Detail = { num: string; title: string; body: string }

export type FarmContent = {
  heroEyebrow: string
  statementTitle: string
  statementBody: string[]
  oliveLabel: string
  olive: Block
  organicLabel: string
  organic: Block
  principlesEyebrow: string
  principlesTitle: string
  principles: Detail[]
  fullPhoto: string
  seasons: string
  calloutEyebrow: string
  calloutTitle: string
  calloutBody: string
  calloutCta: string
}

const IMG = {
  olive: "/whatsapp/20261013_182249_950122334388222.jpg",
  organic: "/whatsapp/20261015_133134_1474005057912536.jpg",
  full: "/whatsapp/20261013_154528_1242395578095023.jpg",
}

export const farm: Record<Locale, FarmContent> = {
  en: {
    heroEyebrow: "The Farm",
    statementTitle: "A working organic farm of 210 hectares, bordering the Alta Murgia National Park",
    statementBody: [
      "Lama di Luna is first a farm and only then a place to stay. Around the masseria, begun in the late 1700s, lie 210 hectares (518 acres) of olive groves, almond groves, vineyards and cherry orchards — all organically cultivated and certified by AIAB-ICEA, Italy's organic-agriculture body, since 1995. The oil on your bread, the almonds at breakfast, the wine at dinner and the soap in your room are all made from what grows outside the window.",
    ],
    oliveLabel: "The Farm",
    olive: {
      eyebrow: "Coratina olives",
      title: "Planted year after year, for over 35 years",
      body: [
        "The Petroni family has been a family of farmers for several generations, olive growers and winegrowers. When we arrived at Lama di Luna in 1991, the land was barren and abandoned. Over more than 35 years we have planted, year after year, olive trees, almond trees, vines and oaks. Every plant at Lama di Luna was planted by us, to rebuild the territory and, at the same time, to create high-quality products.",
        "We have also preserved a part of the farm that borders the Alta Murgia National Park, to protect all the biodiversity, the fauna and the animal species of our area. Our farm is a mix of organic cultivation and wild nature, which will always find a home at Lama di Luna and will always be welcome.",
      ],
      img: IMG.olive,
    },
    organicLabel: "Why Organic",
    organic: {
      eyebrow: "Certified since 1995",
      title: "Farming that lets the land stay wild",
      body: [
        "Organic here is not a label bought late — it is how the estate has always been run. No synthetic fertilisers, no chemical herbicides or pesticides: the soil is fed by the land itself, cover crops and pruned wood returned to the earth, weeds grazed rather than sprayed.",
        "Because the fields are never poisoned, the wildlife of the Alta Murgia National Park stays: kestrels and little owls nest in the masseria's forty chimneys, foxes cross the olive rows at dusk, wild orchids return each spring. A healthy farm and a living park are, here, the same thing.",
      ],
      img: IMG.organic,
    },
    principlesEyebrow: "How we farm",
    principlesTitle: "Four principles behind the estate",
    principles: [
      {
        num: "01",
        title: "AIAB-ICEA certified organic",
        body: "Every hectare — olives, almonds, vines and cherries — has been certified organic by AIAB-ICEA since 1995. No synthetic chemicals touch the land, and the certification is renewed and inspected every year.",
      },
      {
        num: "02",
        title: "Off the grid, on the sun",
        body: "The whole estate runs on its own energy: 48 solar panels for hot water and heating, 400 photovoltaic panels for electricity. The same sun that ripens the olives powers the masseria — nearly two decades without the grid.",
      },
      {
        num: "03",
        title: "Single-estate, cold-pressed",
        body: "Olives are picked and pressed cold within hours of harvest, never blended with oil from elsewhere. What you taste is one estate, one autumn, one hillside of the Murgia.",
      },
      {
        num: "04",
        title: "Farming for the wildlife",
        body: "We leave the fields unpoisoned and the old trees standing so the birds, foxes and orchids of the national park can share the land. The farm exists inside the park, not against it.",
      },
    ],
    fullPhoto: IMG.full,
    seasons:
      "During your stay at Lama di Luna you can live the farming life and, at the right times of the year, follow the work in the fields and taste some of the fruits. In May the mulberries around the masseria, in June the cherries, in July the tomato harvest to make the sauce for our cooks, in August and September the grape and almond harvest, and in October the long-awaited olive harvest.",
    calloutEyebrow: "From the estate",
    calloutTitle: "Taste the farm before you leave",
    calloutBody:
      "Extra virgin olive oil, almonds and wine from the estate are served at the table and available to take home.",
    calloutCta: "Browse the shop",
  },
  it: {
    heroEyebrow: "La Fattoria",
    statementTitle: "Un'azienda agricola biologica in attività di 210 ettari, al confine con il Parco Nazionale dell'Alta Murgia",
    statementBody: [
      "Lama di Luna è prima di tutto una fattoria, e solo poi un luogo dove soggiornare. Attorno alla masseria, nata alla fine del 1700, si estendono 210 ettari di uliveti, mandorleti, vigneti e ciliegeti — tutti coltivati in biologico e certificati AIAB-ICEA, l'ente italiano dell'agricoltura biologica, dal 1995. L'olio sul pane, le mandorle a colazione, il vino a cena e il sapone nella tua camera sono tutti fatti con ciò che cresce fuori dalla finestra.",
    ],
    oliveLabel: "La Fattoria",
    olive: {
      eyebrow: "Olive Coratina",
      title: "Piantata anno dopo anno, per oltre 35 anni",
      body: [
        "La famiglia Petroni è una famiglia di agricoltori da diverse generazioni, olivicoltori e viticoltori. Quando siamo arrivati a Lama di Luna nel 1991, la terra era brulla e abbandonata. In oltre 35 anni abbiamo piantato, anno dopo anno, ulivi, mandorli, viti e querce. Ogni pianta di Lama di Luna è stata piantata da noi, per ricostituire il territorio e, allo stesso tempo, creare prodotti di alta qualità.",
        "Abbiamo inoltre preservato una parte dell'azienda agricola che costeggia il Parco Nazionale dell'Alta Murgia, per proteggere tutta la biodiversità, la fauna e le specie animali della nostra zona. La nostra azienda agricola è un mix tra coltivazioni biologiche e natura selvaggia, che a Lama di Luna troverà sempre una casa e sarà sempre la benvenuta.",
      ],
      img: IMG.olive,
    },
    organicLabel: "Perché Biologico",
    organic: {
      eyebrow: "Certificata dal 1995",
      title: "Un'agricoltura che lascia la terra selvaggia",
      body: [
        "Il biologico qui non è un'etichetta comprata tardi — è il modo in cui la tenuta è sempre stata condotta. Nessun fertilizzante sintetico, nessun erbicida o pesticida chimico: il suolo è nutrito dalla terra stessa, dalle colture di copertura e dal legno di potatura restituito alla terra.",
        "Poiché i campi non vengono mai avvelenati, la fauna del Parco Nazionale dell'Alta Murgia resta: gheppi e civette nidificano nei quaranta camini della masseria, le volpi attraversano i filari al tramonto, le orchidee selvatiche tornano ogni primavera. Una fattoria sana e un parco vivo sono, qui, la stessa cosa.",
      ],
      img: IMG.organic,
    },
    principlesEyebrow: "Come coltiviamo",
    principlesTitle: "Quattro principi dietro la tenuta",
    principles: [
      {
        num: "01",
        title: "Biologico certificato AIAB-ICEA",
        body: "Ogni ettaro — olive, mandorle, vigne e ciliegi — è certificato biologico da AIAB-ICEA dal 1995. Nessun prodotto chimico di sintesi tocca la terra, e la certificazione è rinnovata e ispezionata ogni anno.",
      },
      {
        num: "02",
        title: "Fuori rete, sul sole",
        body: "L'intera tenuta vive della propria energia: 48 pannelli solari per acqua calda e riscaldamento, 400 pannelli fotovoltaici per l'elettricità. Lo stesso sole che matura le olive alimenta la masseria — quasi vent'anni senza rete.",
      },
      {
        num: "03",
        title: "Singola tenuta, spremuto a freddo",
        body: "Le olive si raccolgono e si spremono a freddo entro poche ore, mai miscelate con olio di altrove. Ciò che assaggi è una tenuta, un autunno, una collina della Murgia.",
      },
      {
        num: "04",
        title: "Coltivare per la fauna",
        body: "Lasciamo i campi non avvelenati e gli alberi antichi in piedi affinché uccelli, volpi e orchidee del parco nazionale possano condividere la terra. La fattoria vive dentro il parco, non contro di esso.",
      },
    ],
    fullPhoto: IMG.full,
    seasons:
      "Durante il soggiorno a Lama di Luna è possibile vivere la vita agricola e, nei periodi giusti, seguire i lavori in campagna e gustare il sapore di qualche frutto. A maggio i gelsi attorno alla masseria, a giugno le ciliegie, a luglio la raccolta dei pomodori per fare la salsa per le nostre cuoche, ad agosto e settembre la raccolta dell'uva e delle mandorle, e a ottobre la tanto attesa raccolta delle olive.",
    calloutEyebrow: "Dalla tenuta",
    calloutTitle: "Assapora la fattoria prima di partire",
    calloutBody:
      "Olio extravergine d'oliva, mandorle e vino della tenuta sono serviti a tavola e disponibili da portare a casa.",
    calloutCta: "Scopri lo shop",
  },
  fr: {
    heroEyebrow: "La Ferme",
    statementTitle: "Une ferme biologique en activité de 210 hectares, aux portes du Parc national de l'Alta Murgia",
    statementBody: [
      "Lama di Luna est d'abord une ferme, et seulement ensuite un lieu de séjour. Autour de la masseria, née à la fin du XVIIIe siècle, s'étendent 210 hectares d'oliveraies, d'amanderaies, de vignes et de cerisaies, tous cultivés en bio et certifiés depuis 1995 par AIAB-ICEA, l'organisme italien de l'agriculture biologique. L'huile sur votre pain, les amandes au petit déjeuner, le vin au dîner et le savon dans votre chambre sont faits avec ce qui pousse sous vos fenêtres.",
    ],
    oliveLabel: "La Ferme",
    olive: {
      eyebrow: "Olives Coratina",
      title: "Plantée année après année, depuis plus de 35 ans",
      body: [
        "La famille Petroni est une famille d'agriculteurs depuis plusieurs générations, oléiculteurs et viticulteurs. Quand nous sommes arrivés à Lama di Luna en 1991, la terre était aride et abandonnée. En plus de 35 ans, nous avons planté, année après année, des oliviers, des amandiers, des vignes et des chênes. Chaque plante de Lama di Luna a été plantée par nous, pour reconstituer le territoire et, en même temps, créer des produits de grande qualité.",
        "Nous avons aussi préservé une partie de la ferme qui longe le Parc national de l'Alta Murgia, pour protéger toute la biodiversité, la faune et les espèces animales de notre région. Notre ferme mêle cultures biologiques et nature sauvage, qui trouvera toujours sa place à Lama di Luna et y sera toujours la bienvenue.",
      ],
      img: IMG.olive,
    },
    organicLabel: "Pourquoi le bio",
    organic: {
      eyebrow: "Certifiée depuis 1995",
      title: "Une agriculture qui laisse la terre sauvage",
      body: [
        "Ici, le bio n'est pas une étiquette adoptée sur le tard : c'est la manière dont le domaine a toujours été conduit. Aucun engrais de synthèse, aucun herbicide ni pesticide chimique : le sol est nourri par la terre elle-même, par les cultures de couverture et le bois de taille rendu à la terre, et les mauvaises herbes sont broutées plutôt que traitées.",
        "Comme les champs ne sont jamais empoisonnés, la faune du Parc national de l'Alta Murgia reste : faucons crécerelles et chouettes chevêches nichent dans les quarante cheminées de la masseria, les renards traversent les rangs d'oliviers au crépuscule, les orchidées sauvages reviennent chaque printemps. Ici, une ferme saine et un parc vivant ne font qu'un.",
      ],
      img: IMG.organic,
    },
    principlesEyebrow: "Notre façon de cultiver",
    principlesTitle: "Quatre principes au cœur du domaine",
    principles: [
      {
        num: "01",
        title: "Bio certifié AIAB-ICEA",
        body: "Chaque hectare, olives, amandes, vignes et cerisiers, est certifié bio par AIAB-ICEA depuis 1995. Aucun produit chimique de synthèse ne touche la terre, et la certification est renouvelée et contrôlée chaque année.",
      },
      {
        num: "02",
        title: "Hors réseau, grâce au soleil",
        body: "Tout le domaine vit de sa propre énergie : 48 panneaux solaires pour l'eau chaude et le chauffage, 400 panneaux photovoltaïques pour l'électricité. Le même soleil qui mûrit les olives alimente la masseria, depuis près de vingt ans sans réseau.",
      },
      {
        num: "03",
        title: "Un seul domaine, pressée à froid",
        body: "Les olives sont cueillies et pressées à froid dans les heures qui suivent la récolte, jamais mélangées avec une huile d'ailleurs. Ce que vous goûtez, c'est un domaine, un automne, une colline de la Murgia.",
      },
      {
        num: "04",
        title: "Cultiver pour la faune",
        body: "Nous laissons les champs sans poison et les vieux arbres debout pour que les oiseaux, les renards et les orchidées du parc national puissent partager la terre. La ferme vit dans le parc, pas contre lui.",
      },
    ],
    fullPhoto: IMG.full,
    seasons:
      "Pendant votre séjour à Lama di Luna, vous pouvez vivre la vie de la ferme et, aux bons moments de l'année, suivre les travaux des champs et goûter quelques fruits. En mai les mûres autour de la masseria, en juin les cerises, en juillet la récolte des tomates pour la sauce de nos cuisinières, en août et septembre les vendanges et la récolte des amandes, et en octobre la récolte des olives tant attendue.",
    calloutEyebrow: "Du domaine",
    calloutTitle: "Goûtez la ferme avant de partir",
    calloutBody:
      "L'huile d'olive extra vierge, les amandes et le vin du domaine sont servis à table et disponibles à emporter.",
    calloutCta: "Découvrez la boutique",
  },
  de: {
    heroEyebrow: "Der Bauernhof",
    statementTitle: "Ein aktiver Biobauernhof mit 210 Hektar, am Rand des Nationalparks Alta Murgia",
    statementBody: [
      "Lama di Luna ist zuerst ein Bauernhof und erst dann ein Ort zum Wohnen. Rund um die Masseria, im späten 18. Jahrhundert begonnen, erstrecken sich 210 Hektar Olivenhaine, Mandelhaine, Weinberge und Kirschgärten, alle biologisch bewirtschaftet und seit 1995 von AIAB-ICEA zertifiziert, der italienischen Stelle für ökologischen Landbau. Das Öl auf Ihrem Brot, die Mandeln zum Frühstück, der Wein zum Abendessen und die Seife in Ihrem Zimmer werden aus dem gemacht, was vor Ihrem Fenster wächst.",
    ],
    oliveLabel: "Der Bauernhof",
    olive: {
      eyebrow: "Coratina Oliven",
      title: "Jahr für Jahr gepflanzt, seit über 35 Jahren",
      body: [
        "Die Familie Petroni ist seit mehreren Generationen eine Familie von Landwirten, Olivenbauern und Winzern. Als wir 1991 nach Lama di Luna kamen, war das Land kahl und verlassen. In über 35 Jahren haben wir Jahr für Jahr Olivenbäume, Mandelbäume, Reben und Eichen gepflanzt. Jede Pflanze in Lama di Luna wurde von uns gepflanzt, um die Landschaft wiederherzustellen und zugleich Produkte von hoher Qualität zu schaffen.",
        "Außerdem haben wir einen Teil des Hofes bewahrt, der an den Nationalpark Alta Murgia grenzt, um die gesamte Artenvielfalt und die Tierwelt unserer Gegend zu schützen. Unser Hof ist eine Mischung aus biologischem Anbau und wilder Natur, die in Lama di Luna immer ein Zuhause finden und immer willkommen sein wird.",
      ],
      img: IMG.olive,
    },
    organicLabel: "Warum biologisch",
    organic: {
      eyebrow: "Zertifiziert seit 1995",
      title: "Eine Landwirtschaft, die das Land wild bleiben lässt",
      body: [
        "Bio ist hier kein spät gekauftes Etikett, sondern die Art, wie das Gut schon immer geführt wurde. Kein synthetischer Dünger, keine chemischen Herbizide oder Pestizide: Der Boden wird vom Land selbst genährt, durch Zwischenfrüchte und Schnittholz, das der Erde zurückgegeben wird, und das Unkraut wird abgeweidet statt gespritzt.",
        "Weil die Felder nie vergiftet werden, bleibt die Tierwelt des Nationalparks Alta Murgia: Turmfalken und Steinkäuze nisten in den vierzig Schornsteinen der Masseria, Füchse durchqueren in der Dämmerung die Olivenreihen, wilde Orchideen kehren jeden Frühling zurück. Ein gesunder Hof und ein lebendiger Park sind hier ein und dasselbe.",
      ],
      img: IMG.organic,
    },
    principlesEyebrow: "Wie wir wirtschaften",
    principlesTitle: "Vier Grundsätze hinter dem Gut",
    principles: [
      {
        num: "01",
        title: "Bio zertifiziert von AIAB-ICEA",
        body: "Jeder Hektar, Oliven, Mandeln, Reben und Kirschen, ist seit 1995 von AIAB-ICEA biologisch zertifiziert. Keine synthetischen Chemikalien berühren das Land, und die Zertifizierung wird jedes Jahr erneuert und kontrolliert.",
      },
      {
        num: "02",
        title: "Unabhängig vom Netz, mit der Sonne",
        body: "Das ganze Gut lebt von seiner eigenen Energie: 48 Solarkollektoren für Warmwasser und Heizung, 400 Photovoltaikmodule für Strom. Dieselbe Sonne, die die Oliven reifen lässt, versorgt die Masseria, seit fast zwanzig Jahren ohne Stromnetz.",
      },
      {
        num: "03",
        title: "Von einem Gut, kalt gepresst",
        body: "Die Oliven werden innerhalb weniger Stunden nach der Ernte gepflückt und kalt gepresst, nie mit Öl von anderswo gemischt. Was Sie schmecken, ist ein Gut, ein Herbst, ein Hügel der Murgia.",
      },
      {
        num: "04",
        title: "Landwirtschaft für die Tierwelt",
        body: "Wir lassen die Felder ungiftig und die alten Bäume stehen, damit die Vögel, Füchse und Orchideen des Nationalparks das Land mit uns teilen können. Der Hof lebt im Park, nicht gegen ihn.",
      },
    ],
    fullPhoto: IMG.full,
    seasons:
      "Während Ihres Aufenthalts in Lama di Luna können Sie das Leben auf dem Hof miterleben und zur richtigen Jahreszeit die Arbeit auf den Feldern verfolgen und einige Früchte kosten. Im Mai die Maulbeeren rund um die Masseria, im Juni die Kirschen, im Juli die Tomatenernte für die Sauce unserer Köchinnen, im August und September die Wein und Mandelernte und im Oktober die lang erwartete Olivenernte.",
    calloutEyebrow: "Vom Gut",
    calloutTitle: "Kosten Sie den Hof, bevor Sie abreisen",
    calloutBody:
      "Natives Olivenöl extra, Mandeln und Wein vom Gut werden bei Tisch serviert und können auch mit nach Hause genommen werden.",
    calloutCta: "Zum Shop",
  },
}
