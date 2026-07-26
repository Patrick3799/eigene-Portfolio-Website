// Zentrale Stelle für Angaben, die auf mehreren Seiten auftauchen.
// Hier ändern statt in jeder Seite einzeln zu suchen.

export const site = {
  name: "Patrick Weiler",
  role: "Freelance Website-Designer",
  tagline: "Websites, die Vertrauen schaffen und Kunden gewinnen.",
  // TODO: Sobald eine Domain + professionelle E-Mail-Adresse eingerichtet sind, hier eintragen.
  // Ohne funktionierende E-Mail-Adresse darf die Seite nicht live gehen (Impressumspflicht, §5 TMG).
  email: "TODO-E-MAIL-EINTRAGEN@platzhalter.de",
  location: "Saarbrücken",
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Über mich", href: "/ueber-mich" },
  { label: "Kontakt", href: "/kontakt" },
  // Blog bewusst nicht gelistet, siehe README.md → Abschnitt "Blog aktivieren"
];

export const footerLegalNav = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];

// Formular-Endpoint: siehe .env.example. Fällt auf einen sichtbaren Platzhalter zurück,
// damit ein fehlendes .env beim lokalen Start sofort auffällt statt still zu scheitern.
export const contactFormEndpoint =
  import.meta.env.PUBLIC_CONTACT_FORM_ENDPOINT ?? "https://formspree.io/f/DEINE_FORM_ID";
