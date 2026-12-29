import { notFound } from "next/navigation"
import { PageSchema, HomeSchema, hotelRoom } from "@/lib/schema"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { BackLink } from "@/components/back-link"
import { HOME, isLocale } from "@/lib/i18n"
import { contact } from "@/lib/content/contact"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return pageMetadata(lang, "privacy", { en: "Privacy", it: "Privacy", fr: "Confidentialité", de: "Datenschutz" }[lang])
}

type Section = { title: string; body: string[] }

const TEXT: Record<"en" | "it" | "fr" | "de", { title: string; updated: string; sections: Section[] }> = {
  en: {
    title: "Privacy Policy",
    updated: "Information on the processing of personal data, pursuant to Articles 13 and 14 of EU Regulation 2016/679 (GDPR).",
    sections: [
      {
        title: "Data controller",
        body: [
          "The data controller is Azienda Agricola Lama di Luna di Petroni Pietro Riccardo Maria, P.IVA 03729280721, C.da Lama di Luna, 76123 Andria (BT), Italy. You can contact us at the email address shown on the Contact page.",
        ],
      },
      {
        title: "Which data we collect",
        body: [
          "When you write to us through the contact form we collect the data you enter: first name, surname, email address and the content of your message. We do not ask for more than we need to answer you.",
        ],
      },
      {
        title: "Why we use your data and on what basis",
        body: [
          "We use your data only to read and answer your request, and to follow up on it, for example to send you information on a stay. The legal basis is your consent, given by ticking the box before sending the form, and our need to answer your request before a possible booking (Article 6(1)(a) and (b) GDPR).",
        ],
      },
      {
        title: "How we count visits",
        body: [
          "To understand which pages are useful we count visits ourselves, without cookies and without storing anything on your device. We record the page, how far and how long it is read, the country, the type of device, the site or campaign you came from, clicks on contact and outside links, forms sent (never what you write) and booking steps, with the number of nights, days ahead and guests you search for. Our counter shortens your IP address before using it and never stores it, and the daily code we use to count visitors cannot be traced back to you once the day is over. When a booking is completed, we record its number and value. We keep these records for 26 months at most, in the European Union, and use them only for statistics on this site. The legal basis is our legitimate interest in improving the site (Article 6(1)(f) GDPR). You can switch this off at any time by refusing Statistics in the cookie settings.",
          "When you send a request through the site, we may also keep with it the type of request, the first page you opened and the site or campaign you came from, so we know what brings people to us. The legal basis is our legitimate interest in improving the site (Article 6(1)(f) GDPR). If you refuse Statistics in the cookie settings, we do not keep the first page or where you came from.",
        ],
      },
      {
        title: "Newsletter",
        body: [
          "If you sign up for the newsletter we keep the email address and the name you give. We use them only to send you news from Lama di Luna by email. The legal basis is your consent, given by ticking the box before signing up (Article 6(1)(a) GDPR). You can leave at any time: write to the email address shown on the Contact page and we remove you from the list. We keep your details until you leave. They are held by Azienda Agricola Lama di Luna di Petroni Pietro Riccardo Maria, the data controller, and by the technical providers described below. We do not sell them.",
        ],
      },
      {
        title: "How long we keep your data",
        body: [
          "We keep your data for the time needed to answer your request and manage the related communication. If a booking follows, we keep the data required by law for accounting and tax purposes.",
        ],
      },
      {
        title: "Who receives your data",
        body: [
          "Your data are handled by our staff and, where needed, by technical providers who help us run the website and email, acting on our instructions. We do not sell your data and we do not use them for advertising. If a provider is based outside the European Union, we rely on the safeguards required by the GDPR.",
        ],
      },
      {
        title: "Your rights",
        body: [
          "You can ask us at any time for access to your data, correction, deletion, limitation of the processing, a copy of your data in a portable format, or object to the processing. You can withdraw your consent at any time, without affecting the processing done before. You also have the right to lodge a complaint with the Italian data protection authority (Garante per la protezione dei dati personali, www.garanteprivacy.it).",
        ],
      },
    ],
  },
  it: {
    title: "Privacy Policy",
    updated: "Informativa sul trattamento dei dati personali, ai sensi degli articoli 13 e 14 del Regolamento UE 2016/679 (GDPR).",
    sections: [
      {
        title: "Titolare del trattamento",
        body: [
          "Il titolare del trattamento è Azienda Agricola Lama di Luna di Petroni Pietro Riccardo Maria, P.IVA 03729280721, C.da Lama di Luna, 76123 Andria (BT), Italia. Puoi contattarci all'indirizzo email indicato nella pagina Contatti.",
        ],
      },
      {
        title: "Quali dati raccogliamo",
        body: [
          "Quando ci scrivi tramite il modulo di contatto raccogliamo i dati che inserisci: nome, cognome, indirizzo email e contenuto del messaggio. Non chiediamo più di quanto serve per risponderti.",
        ],
      },
      {
        title: "Perché usiamo i tuoi dati e su quale base",
        body: [
          "Usiamo i tuoi dati solo per leggere e rispondere alla tua richiesta e per darle seguito, per esempio inviandoti informazioni su un soggiorno. La base giuridica è il tuo consenso, dato spuntando la casella prima di inviare il modulo, e la necessità di rispondere alla tua richiesta prima di un'eventuale prenotazione (art. 6, par. 1, lett. a e b del GDPR).",
        ],
      },
      {
        title: "Come contiamo le visite",
        body: [
          "Per capire quali pagine sono utili contiamo le visite da soli, senza cookie e senza salvare nulla sul tuo dispositivo. Registriamo la pagina, quanto e per quanto tempo viene letta, il paese, il tipo di dispositivo, il sito o la campagna da cui arrivi, i clic sui contatti e sui link esterni, l'invio dei moduli (mai ciò che scrivi) e i passaggi della prenotazione, con il numero di notti, i giorni di anticipo e gli ospiti che cerchi. Il nostro contatore accorcia il tuo indirizzo IP prima di usarlo e non lo conserva mai, e il codice giornaliero con cui contiamo i visitatori non può più essere ricondotto a te una volta finita la giornata. Quando una prenotazione viene completata, ne registriamo il numero e il valore. Conserviamo questi dati per 26 mesi al massimo, nell'Unione Europea, e li usiamo solo per le statistiche di questo sito. La base giuridica è il nostro legittimo interesse a migliorare il sito (art. 6, par. 1, lett. f del GDPR). Puoi disattivare il conteggio in qualsiasi momento rifiutando le Statistiche nelle impostazioni dei cookie.",
          "Quando ci invii una richiesta dal sito, possiamo conservare insieme alla richiesta anche il tipo di richiesta, la prima pagina che hai aperto e il sito o la campagna da cui arrivi, per sapere che cosa porta le persone da noi. La base giuridica è il nostro legittimo interesse a migliorare il sito (art. 6, par. 1, lett. f del GDPR). Se rifiuti le Statistiche nelle impostazioni dei cookie, non conserviamo la prima pagina né la provenienza.",
        ],
      },
      {
        title: "Newsletter",
        body: [
          "Se ti iscrivi alla newsletter conserviamo l'indirizzo email e il nome che ci dai. Li usiamo solo per inviarti per email le novità di Lama di Luna. La base giuridica è il tuo consenso, dato spuntando la casella prima dell'iscrizione (art. 6, par. 1, lett. a GDPR). Puoi cancellarti in qualsiasi momento: scrivi all'indirizzo email indicato nella pagina Contatti e ti togliamo dalla lista. Conserviamo i tuoi dati fino alla cancellazione. Li tiene Azienda Agricola Lama di Luna di Petroni Pietro Riccardo Maria, titolare del trattamento, insieme ai fornitori tecnici indicati più avanti. Non li vendiamo.",
        ],
      },
      {
        title: "Per quanto tempo conserviamo i dati",
        body: [
          "Conserviamo i dati per il tempo necessario a rispondere alla tua richiesta e a gestire la comunicazione collegata. Se segue una prenotazione, conserviamo i dati richiesti dalla legge per scopi contabili e fiscali.",
        ],
      },
      {
        title: "A chi vengono comunicati i dati",
        body: [
          "I tuoi dati sono trattati dal nostro personale e, se necessario, da fornitori tecnici che ci aiutano a gestire il sito e la posta elettronica, che agiscono su nostre istruzioni. Non vendiamo i tuoi dati e non li usiamo per pubblicità. Se un fornitore ha sede fuori dall'Unione Europea, ci basiamo sulle garanzie previste dal GDPR.",
        ],
      },
      {
        title: "I tuoi diritti",
        body: [
          "Puoi chiederci in qualsiasi momento l'accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, una copia dei dati in formato portabile, oppure opporti al trattamento. Puoi revocare il consenso in qualsiasi momento, senza effetto sul trattamento già svolto. Hai inoltre il diritto di presentare reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).",
        ],
      },
    ],
  },
  fr: {
    title: "Privacy Policy",
    updated: "Information sur le traitement des données personnelles, conformément aux articles 13 et 14 du Règlement UE 2016/679 (RGPD).",
    sections: [
      {
        title: "Responsable du traitement",
        body: [
          "Le responsable du traitement est Azienda Agricola Lama di Luna di Petroni Pietro Riccardo Maria, P.IVA 03729280721, C.da Lama di Luna, 76123 Andria (BT), Italie. Vous pouvez nous écrire à l'adresse e-mail indiquée sur la page Contact.",
        ],
      },
      {
        title: "Les données que nous collectons",
        body: [
          "Lorsque vous nous écrivez avec le formulaire de contact, nous collectons les données que vous saisissez : prénom, nom, adresse e-mail et contenu du message. Nous ne demandons rien de plus que ce qui nous sert pour vous répondre.",
        ],
      },
      {
        title: "Pourquoi nous utilisons vos données et sur quelle base",
        body: [
          "Nous utilisons vos données uniquement pour lire votre demande, y répondre et lui donner suite, par exemple en vous envoyant des informations sur un séjour. La base juridique est votre consentement, donné en cochant la case avant l'envoi du formulaire, et la nécessité de répondre à votre demande avant une éventuelle réservation (article 6, paragraphe 1, points a et b du RGPD).",
        ],
      },
      {
        title: "Comment nous comptons les visites",
        body: [
          "Pour comprendre quelles pages sont utiles, nous comptons les visites nous-mêmes, sans cookies et sans rien enregistrer sur votre appareil. Nous relevons la page, jusqu'où et combien de temps elle est lue, le pays, le type d'appareil, le site ou la campagne d'où vous venez, les clics sur les contacts et les liens externes, l'envoi des formulaires (jamais ce que vous écrivez) et les étapes de réservation, avec le nombre de nuits, le délai avant l'arrivée et le nombre de personnes recherchés. Notre compteur raccourcit votre adresse IP avant de l'utiliser et ne la conserve jamais, et le code quotidien qui nous sert à compter les visiteurs ne permet plus de remonter jusqu'à vous une fois la journée terminée. Lorsqu'une réservation est finalisée, nous relevons son numéro et son montant. Nous conservons ces données 26 mois au maximum, dans l'Union européenne, et uniquement pour les statistiques de ce site. La base juridique est notre intérêt légitime à améliorer le site (article 6, paragraphe 1, point f du RGPD). Vous pouvez désactiver ce comptage à tout moment en refusant les Statistiques dans les paramètres des cookies.",
          "Lorsque vous nous envoyez une demande depuis le site, nous pouvons aussi conserver avec elle le type de demande, la première page que vous avez ouverte et le site ou la campagne d'où vous venez, afin de savoir ce qui amène les gens chez nous. La base juridique est notre intérêt légitime à améliorer le site (article 6, paragraphe 1, point f du RGPD). Si vous refusez les Statistiques dans les paramètres des cookies, nous ne conservons ni la première page ni votre provenance.",
        ],
      },
      {
        title: "Newsletter",
        body: [
          "Si vous vous inscrivez à la newsletter, nous conservons l'adresse e-mail et le prénom que vous indiquez. Nous les utilisons uniquement pour vous envoyer par e-mail des nouvelles de Lama di Luna. La base juridique est votre consentement, donné en cochant la case avant l'inscription (article 6, paragraphe 1, point a du RGPD). Vous pouvez vous désinscrire à tout moment : écrivez à l'adresse e-mail indiquée sur la page Contact et nous vous retirons de la liste. Nous conservons vos données jusqu'à votre désinscription. Elles sont détenues par Azienda Agricola Lama di Luna di Petroni Pietro Riccardo Maria, responsable du traitement, et par les prestataires techniques mentionnés plus bas. Nous ne les vendons pas.",
        ],
      },
      {
        title: "Durée de conservation",
        body: [
          "Nous conservons vos données le temps nécessaire pour répondre à votre demande et gérer les échanges qui en découlent. Si une réservation suit, nous conservons les données exigées par la loi à des fins comptables et fiscales.",
        ],
      },
      {
        title: "Qui reçoit vos données",
        body: [
          "Vos données sont traitées par notre équipe et, si nécessaire, par des prestataires techniques qui nous aident à gérer le site et la messagerie, et qui agissent selon nos instructions. Nous ne vendons pas vos données et ne les utilisons pas pour de la publicité. Si un prestataire est établi hors de l'Union européenne, nous nous appuyons sur les garanties prévues par le RGPD.",
        ],
      },
      {
        title: "Vos droits",
        body: [
          "Vous pouvez nous demander à tout moment l'accès à vos données, leur rectification, leur effacement, la limitation du traitement, une copie de vos données dans un format portable, ou vous opposer au traitement. Vous pouvez retirer votre consentement à tout moment, sans effet sur le traitement déjà effectué. Vous avez aussi le droit d'introduire une réclamation auprès de l'autorité italienne de protection des données (Garante per la protezione dei dati personali, www.garanteprivacy.it).",
        ],
      },
    ],
  },
  de: {
    title: "Datenschutzerklärung",
    updated: "Informationen zur Verarbeitung personenbezogener Daten gemäß Artikel 13 und 14 der EU Verordnung 2016/679 (DSGVO).",
    sections: [
      {
        title: "Verantwortlicher",
        body: [
          "Verantwortlich für die Datenverarbeitung ist Azienda Agricola Lama di Luna di Petroni Pietro Riccardo Maria, P.IVA 03729280721, C.da Lama di Luna, 76123 Andria (BT), Italien. Sie erreichen uns unter der E-Mail-Adresse, die auf der Kontaktseite angegeben ist.",
        ],
      },
      {
        title: "Welche Daten wir erheben",
        body: [
          "Wenn Sie uns über das Kontaktformular schreiben, erheben wir die Daten, die Sie eingeben: Vorname, Nachname, E-Mail-Adresse und den Inhalt Ihrer Nachricht. Wir fragen nicht mehr ab, als wir für die Antwort brauchen.",
        ],
      },
      {
        title: "Wofür wir Ihre Daten verwenden und auf welcher Grundlage",
        body: [
          "Wir verwenden Ihre Daten nur, um Ihre Anfrage zu lesen, zu beantworten und weiter zu bearbeiten, zum Beispiel um Ihnen Informationen zu einem Aufenthalt zu senden. Rechtsgrundlage ist Ihre Einwilligung, die Sie durch das Ankreuzen des Kästchens vor dem Absenden des Formulars erteilen, sowie die Notwendigkeit, Ihre Anfrage vor einer möglichen Buchung zu beantworten (Art. 6 Abs. 1 lit. a und b DSGVO).",
        ],
      },
      {
        title: "Wie wir Besuche zählen",
        body: [
          "Um zu verstehen, welche Seiten nützlich sind, zählen wir die Besuche selbst, ohne Cookies und ohne etwas auf Ihrem Gerät zu speichern. Wir erfassen die Seite, wie weit und wie lange sie gelesen wird, das Land, die Art des Geräts, die Website oder Kampagne, über die Sie kommen, Klicks auf Kontakte und externe Links, das Absenden von Formularen (nie deren Inhalt) und Buchungsschritte mit der Anzahl der Nächte, den Tagen bis zur Anreise und der Gästezahl Ihrer Suche. Unser Zähler kürzt Ihre IP-Adresse vor der Verwendung und speichert sie nie, und der tägliche Code, mit dem wir Besucher zählen, lässt sich nach Ende des Tages nicht mehr zu Ihnen zurückverfolgen. Wird eine Buchung abgeschlossen, erfassen wir ihre Nummer und ihren Wert. Wir bewahren diese Daten höchstens 26 Monate in der Europäischen Union auf und verwenden sie nur für die Statistik dieser Website. Rechtsgrundlage ist unser berechtigtes Interesse, die Website zu verbessern (Art. 6 Abs. 1 lit. f DSGVO). Sie können die Zählung jederzeit abschalten, indem Sie in den Cookie-Einstellungen die Statistiken ablehnen.",
          "Wenn Sie uns über die Website eine Anfrage senden, können wir dazu auch die Art der Anfrage, die erste von Ihnen geöffnete Seite und die Website oder Kampagne, über die Sie kommen, speichern, damit wir wissen, was Menschen zu uns führt. Rechtsgrundlage ist unser berechtigtes Interesse an der Verbesserung der Website (Art. 6 Abs. 1 lit. f DSGVO). Wenn Sie Statistiken in den Cookie-Einstellungen ablehnen, speichern wir weder die erste Seite noch Ihre Herkunft.",
        ],
      },
      {
        title: "Newsletter",
        body: [
          "Wenn Sie sich für den Newsletter anmelden, speichern wir die E-Mail-Adresse und den Vornamen, die Sie angeben. Wir verwenden sie nur, um Ihnen Neuigkeiten von Lama di Luna per E-Mail zu senden. Rechtsgrundlage ist Ihre Einwilligung, die Sie durch das Ankreuzen des Kästchens vor der Anmeldung erteilen (Art. 6 Abs. 1 lit. a DSGVO). Sie können sich jederzeit abmelden: Schreiben Sie an die E-Mail-Adresse auf der Kontaktseite, und wir nehmen Sie aus dem Verteiler. Wir speichern Ihre Daten, bis Sie sich abmelden. Sie liegen bei Azienda Agricola Lama di Luna di Petroni Pietro Riccardo Maria, dem Verantwortlichen, und bei den weiter unten genannten technischen Dienstleistern. Wir verkaufen sie nicht.",
        ],
      },
      {
        title: "Wie lange wir Ihre Daten speichern",
        body: [
          "Wir speichern Ihre Daten so lange, wie es nötig ist, um Ihre Anfrage zu beantworten und die damit verbundene Kommunikation abzuwickeln. Folgt eine Buchung, bewahren wir die gesetzlich vorgeschriebenen Daten für Buchhaltungs und Steuerzwecke auf.",
        ],
      },
      {
        title: "Wer Ihre Daten erhält",
        body: [
          "Ihre Daten werden von unseren Mitarbeitern verarbeitet und, falls nötig, von technischen Dienstleistern, die uns beim Betrieb der Website und der E-Mail helfen und nach unseren Anweisungen handeln. Wir verkaufen Ihre Daten nicht und nutzen sie nicht für Werbung. Hat ein Dienstleister seinen Sitz außerhalb der Europäischen Union, stützen wir uns auf die von der DSGVO vorgesehenen Garantien.",
        ],
      },
      {
        title: "Ihre Rechte",
        body: [
          "Sie können jederzeit Auskunft über Ihre Daten, deren Berichtigung, Löschung, die Einschränkung der Verarbeitung, eine Kopie Ihrer Daten in einem übertragbaren Format verlangen oder der Verarbeitung widersprechen. Sie können Ihre Einwilligung jederzeit widerrufen, ohne dass dies die bereits erfolgte Verarbeitung berührt. Außerdem haben Sie das Recht, Beschwerde bei der italienischen Datenschutzbehörde einzulegen (Garante per la protezione dei dati personali, www.garanteprivacy.it).",
        ],
      },
    ],
  },
}

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const t = TEXT[lang]
  const c = contact[lang]

  return (
    <>
      <PageSchema lang={lang} path="privacy" />
      <SiteNav locale={lang} variant="solid" />
      <BackLink href={`/${lang}`} label={HOME[lang]} />

      <section className="page-header">
        <h1>{t.title}</h1>
        <p>{t.updated}</p>
      </section>

      <article className="privacy-page">
        {t.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
        <section>
          <h2>{{ en: "Contact", it: "Contatti", fr: "Contact", de: "Kontakt" }[lang]}</h2>
          <p>
            {c.addressValue.replace(/\n/g, ", ")} — <a href={`mailto:${c.emailValue}`}>{c.emailValue}</a>
          </p>
        </section>
      </article>

      <SiteFooter locale={lang} />
    </>
  )
}
