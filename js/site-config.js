// =====================================================
// SITE SETTINGS: THE ONE FILE YOU EDIT FOR BUSINESS INFO
// Change a value here and it updates on every page.
// Keep the quotes " " around each value, and the comma after it.
// =====================================================

const SITE = {
  name: "Vanguard Logistics Solutions",   // Business name

  // ----- Phone and WhatsApp -----
  phone: "(305) 989-8042",                // How the number looks on the site
  phoneLink: "+13059898042",              // The same number, used for tap-to-call

  // The WhatsApp number: digits only, starting with the country code.
  // Example for a US number: "13055551234"
  // While this is "", the WhatsApp buttons only show a draft note.
  whatsapp: "",                           // TODO: add it when the client confirms the number

  // ----- Address and hours -----
  street: "11201 49th St N, Unit B1",
  city: "Clearwater, FL 33762",
  hours: "Mon-Sat, 7:00 AM - 4:00 PM",    // English
  hoursEs: "Lun-Sáb, 7:00 AM - 4:00 PM",  // Spanish

  // ----- Logo -----
  // New logo? Put the file in images/logo/ and write its name here.
  logo: "images/logo/vanguard-logo-header.png",

  // ----- Draft ribbon -----
  // The orange "Draft" line at the top. Set to false on launch day.
  mockup: true,

  // ----- Menu -----
  // label = English, es = Spanish
  nav: [
    { label: "For Brands", es: "Para marcas",      href: "for-brands.html" },
    { label: "For Buyers", es: "Para compradores", href: "for-buyers.html" },
    { label: "About",      es: "Nosotros",         href: "about.html" }
  ],
  navButton: { label: "Contact", es: "Contacto", href: "contact.html" },  // The orange button

  // ----- Ready-made WhatsApp messages -----
  // Each button on the site starts one of these messages.
  messages: {
    general:   { en: "Hi! I have a question.",                     es: "¡Hola! Tengo una pregunta." },
    pilot:     { en: "Hi! I'd like to talk about a pilot.",        es: "¡Hola! Me interesa una prueba piloto." },
    product:   { en: "Hi! I'm looking for a product.",             es: "¡Hola! Busco un producto." },
    quote:     { en: "Hi! I'd like a quote for my business.",      es: "¡Hola! Quiero una cotización para mi negocio." },
    caribbean: { en: "Hi! I'm in the Caribbean. Can you help?",    es: "¡Hola! Estoy en el Caribe. ¿Me pueden ayudar?" },
    brands:    { en: "Hi! Which brands do you carry?",             es: "¡Hola! ¿Qué marcas tienen?" },

    // The six boxes on the For Buyers shelf
    chemicals: { en: "Hi! I'm looking for pool chemicals.",        es: "¡Hola! Busco químicos para piscina." },
    equipment: { en: "Hi! I'm looking for pool equipment.",        es: "¡Hola! Busco equipos para piscina." },
    parts:     { en: "Hi! I'm looking for pool parts.",            es: "¡Hola! Busco repuestos para piscina." },
    kitchens:  { en: "Hi! I'm looking for an outdoor kitchen.",    es: "¡Hola! Busco una cocina para exteriores." },
    lighting:  { en: "Hi! I'm looking for outdoor lighting.",      es: "¡Hola! Busco iluminación para exteriores." },
    furniture: { en: "Hi! I'm looking for outdoor furniture.",     es: "¡Hola! Busco muebles para exteriores." }
  }
};
