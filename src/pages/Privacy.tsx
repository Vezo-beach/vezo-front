import { useTranslation } from 'react-i18next'
import { Mail } from 'lucide-react'

type PolicySection = {
  title: string
  paragraphs?: string[]
  items?: string[]
}

const policy = {
  fr: {
    title: 'Confidentialité & données personnelles',
    intro:
      'Le Vezo Beach respecte la confidentialité des personnes qui utilisent son site. Cette page explique quelles données peuvent être recueillies, pourquoi elles le sont et comment exercer vos droits.',
    updated: 'Dernière mise à jour : 15 décembre 2026',
    controllerTitle: 'Responsable du traitement',
    controller: [
      'Le site est exploité sous le nom Le Vezo Beach, Plage de Nosy Kely, Morondava, Madagascar. Pour toute question relative à vos données, écrivez à direction.vezobeach@telma.net ou resa.vezobeach@telma.net.',
      'Le nom juridique complet de l’entité qui exploite l’hôtel doit être confirmé par l’établissement. Le Vezo Beach est désigné ci-dessous par « l’hôtel ».',
    ],
    sections: [
      {
        title: 'Données recueillies et finalités',
        items: [
          'Contact : nom, adresse e-mail, téléphone facultatif, sujet et message, afin de répondre à votre demande.',
          'Demande de réservation : nom, e-mail, téléphone facultatif, dates du séjour, nombre de chambres et de voyageurs, et chambre souhaitée le cas échéant, afin de vérifier la disponibilité et de vous répondre. L’envoi d’une demande ne constitue pas une réservation confirmée.',
          'Demande événementielle : nom, e-mail, téléphone facultatif, date, nombre de participants et détails du projet, afin de préparer une réponse ou un devis.',
          'Disponibilités : dates et paramètres de séjour saisis dans le formulaire, transmis au service de réservation pour rechercher des chambres disponibles.',
          'Newsletter : adresse e-mail, utilisée pour envoyer les actualités et offres lorsque vous choisissez de vous inscrire.',
          'Données techniques : informations nécessaires au fonctionnement, à la sécurité et à l’affichage du site peuvent être traitées par le navigateur et les fournisseurs techniques.',
        ],
      },
      {
        title: 'Bases juridiques',
        items: [
          'Répondre à un contact, une demande de réservation ou de devis : mesures précontractuelles prises à votre demande.',
          'Envoyer la newsletter : votre consentement, que vous pouvez retirer à tout moment.',
          'Faire fonctionner et sécuriser le site, et rechercher les disponibilités : intérêt légitime de l’hôtel à fournir ses services et protéger son site, dans le respect de vos droits.',
        ],
      },
      {
        title: 'Destinataires et prestataires',
        paragraphs: [
          'Les informations sont accessibles aux membres de l’équipe habilités à traiter votre demande. Les demandes de contact, de réservation et d’événement sont transmises par e-mail à l’hôtel via le service d’envoi Resend. Les inscriptions à la newsletter et la recherche de disponibilités utilisent le service API de réservation de l’hôtel.',
          'La page Contact intègre une carte Google Maps. Lorsque cette carte est chargée, Google peut recevoir des données techniques, notamment votre adresse IP, conformément à ses propres conditions et règles de confidentialité. Des prestataires d’hébergement et d’infrastructure peuvent également traiter des données pour faire fonctionner le site.',
          'Ces prestataires peuvent traiter des données depuis différents pays. L’hôtel doit vérifier les lieux de traitement et mettre en place les garanties requises par la réglementation applicable, notamment en cas de transfert international.',
        ],
      },
      {
        title: 'Durée de conservation',
        paragraphs: [
          'Les données sont conservées uniquement le temps nécessaire à la finalité pour laquelle elles ont été recueillies, puis supprimées ou archivées lorsque la loi l’exige. Les demandes envoyées par e-mail peuvent rester dans les boîtes de messagerie de l’hôtel selon leur politique d’archivage. Les données de newsletter sont conservées jusqu’à votre désinscription. Les durées précises dépendent du type de demande et doivent être confirmées dans le calendrier de conservation de l’hôtel.',
        ],
      },
      {
        title: 'Vos droits',
        paragraphs: [
          'Selon la réglementation applicable, vous pouvez demander l’accès à vos données, leur rectification ou leur effacement, la limitation de leur traitement, vous opposer à certains traitements, et retirer votre consentement à tout moment. Lorsque le droit à la portabilité s’applique, vous pouvez également la demander.',
          'Pour exercer vos droits ou vous désinscrire de la newsletter, contactez direction.vezobeach@telma.net ou resa.vezobeach@telma.net. Indiquez l’objet de votre demande et les informations permettant de vous identifier. Vous pouvez également introduire une réclamation auprès de l’autorité de protection des données compétente, notamment celle de votre lieu de résidence si le RGPD s’applique.',
        ],
      },
      {
        title: 'Cookies et stockage local',
        paragraphs: [
          'Le site enregistre dans le stockage local du navigateur votre préférence de langue. Il utilise également un service worker pour mettre en cache certaines ressources du site et améliorer son fonctionnement hors connexion. La carte Google Maps est un contenu tiers susceptible d’utiliser ses propres technologies. Les réglages de votre navigateur vous permettent de gérer le stockage local et les cookies ; leur désactivation peut affecter certaines fonctionnalités.',
        ],
      },
      {
        title: 'Sécurité et modifications',
        paragraphs: [
          'L’hôtel et ses prestataires mettent en œuvre des mesures raisonnables pour protéger les données contre l’accès, la perte ou la divulgation non autorisés. Cette page peut être mise à jour pour refléter les évolutions du site ou des règles applicables ; la date de dernière mise à jour figure en haut de page.',
        ],
      },
    ] as PolicySection[],
    contactLabel: 'Contacter l’hôtel au sujet de vos données',
  },
  en: {
    title: 'Privacy & personal data',
    intro:
      'Le Vezo Beach respects the privacy of people who use its website. This page explains what information may be collected, why it is used and how to exercise your rights.',
    updated: 'Last updated: 15 December 2026',
    controllerTitle: 'Data controller',
    controller: [
      'The website is operated under the name Le Vezo Beach, Plage de Nosy Kely, Morondava, Madagascar. For questions about your personal data, email direction.vezobeach@telma.net or resa.vezobeach@telma.net.',
      'The hotel must confirm the full legal name of the entity operating it. “The hotel” refers to Le Vezo Beach below.',
    ],
    sections: [
      {
        title: 'Information collected and purposes',
        items: [
          'Contact requests: name, email address, optional phone number, subject and message, so we can respond.',
          'Booking requests: name, email, optional phone number, stay dates, number of rooms and guests, and preferred room if applicable, so we can check availability and respond. Sending a request does not confirm a booking.',
          'Event enquiries: name, email, optional phone number, event date, guest count and project details, so we can prepare a response or quote.',
          'Availability searches: dates and stay details entered in the form, sent to the booking service to search for available rooms.',
          'Newsletter: email address, used to send news and offers when you choose to subscribe.',
          'Technical data: information needed to operate, secure and display the website may be processed by your browser and technical providers.',
        ],
      },
      {
        title: 'Legal bases',
        items: [
          'Responding to a contact, booking or quote request: taking steps at your request before entering into a contract.',
          'Sending the newsletter: your consent, which you may withdraw at any time.',
          'Operating and securing the website and checking availability: the hotel’s legitimate interest in providing its services and protecting its website, balanced against your rights.',
        ],
      },
      {
        title: 'Recipients and service providers',
        paragraphs: [
          'Information is available to hotel staff who need it to handle your request. Contact, booking and event requests are sent by email to the hotel through the Resend email delivery service. Newsletter subscriptions and availability searches use the hotel’s booking API service.',
          'The Contact page embeds a Google Maps map. When it loads, Google may receive technical data, including your IP address, under its own terms and privacy practices. Hosting and infrastructure providers may also process data to operate the website.',
          'These providers may process data in different countries. The hotel should verify processing locations and put the safeguards required by applicable law in place, particularly for international transfers.',
        ],
      },
      {
        title: 'Data retention',
        paragraphs: [
          'Information is kept only for as long as needed for the purpose for which it was collected, then deleted or archived where required by law. Requests sent by email may remain in the hotel’s mailboxes under its archiving policy. Newsletter data is kept until you unsubscribe. Exact periods depend on the type of request and should be confirmed in the hotel’s retention schedule.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'Depending on the applicable law, you may request access to, correction or deletion of your data, restrict processing, object to certain processing, and withdraw consent at any time. Where the right to data portability applies, you may also request it.',
          'To exercise your rights or unsubscribe from the newsletter, contact direction.vezobeach@telma.net or resa.vezobeach@telma.net. Please describe your request and provide enough information to identify your records. You may also complain to the competent data protection authority, including the authority where you live if the GDPR applies.',
        ],
      },
      {
        title: 'Cookies and local storage',
        paragraphs: [
          'The website stores your language preference in your browser’s local storage. It also uses a service worker to cache some website resources and improve offline functionality. The Google Maps embed is third-party content and may use its own technologies. You can manage local storage and cookies in your browser settings; disabling them may affect some features.',
        ],
      },
      {
        title: 'Security and changes',
        paragraphs: [
          'The hotel and its providers take reasonable measures to protect data against unauthorised access, loss or disclosure. This page may be updated to reflect changes to the website or applicable rules; the date above shows when it was last updated.',
        ],
      },
    ] as PolicySection[],
    contactLabel: 'Contact the hotel about your data',
  },
}

export default function Privacy() {
  const { i18n } = useTranslation()
  const content = i18n.resolvedLanguage?.startsWith('en') ? policy.en : policy.fr

  return (
    <article className="bg-white pb-20">
      <header className="bg-charcoal text-white pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container-luxe max-w-5xl">
          <h1 className="font-serif text-3xl md:text-5xl leading-tight">{content.title}</h1>
          <p className="mt-6 max-w-3xl text-sm md:text-base leading-relaxed text-white/75">{content.intro}</p>
          <p className="mt-5 text-xs text-white/50">{content.updated}</p>
        </div>
      </header>

      <div className="container-luxe max-w-5xl pt-12 md:pt-16">
        <section className="mb-10 border-l-2 border-gold-500 pl-5">
          <h2 className="font-serif text-xl md:text-2xl text-charcoal">{content.controllerTitle}</h2>
          {content.controller.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-sm leading-7 text-charcoal/75">{paragraph}</p>
          ))}
        </section>

        <div className="space-y-9">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-serif text-xl md:text-2xl text-charcoal">{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-7 text-charcoal/75">{paragraph}</p>
              ))}
              {section.items && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-charcoal/75 marker:text-gold-600">
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>

        <a
          href="mailto:direction.vezobeach@telma.net"
          className="mt-12 inline-flex items-center gap-2 text-sm font-medium text-gold-700 underline underline-offset-4 hover:text-charcoal"
        >
          <Mail size={17} aria-hidden="true" />
          {content.contactLabel}
        </a>
      </div>
    </article>
  )
}