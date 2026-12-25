// Google Ads campaigns: the ad copy and the landing page each ad leads to.
//
// ADS_LIVE is the one switch. While false, the landing pages (/lp/<slug>/ and
// /es/lp/<slug>/) and Leo's preview (/preview/ads/) load no analytics, and the
// quote form shows a notice instead of sending. Set it to true when the ads
// launch: the landing pages start tracking and their forms start working.
// They stay noindexed and out of the sitemap either way.
import type { Locale } from "../i18n";

export const ADS_LIVE = false;

// Set to true once a lender has approved Leo to offer financing. Until then the
// live landing pages say nothing about it (the preview shows where it goes).
// Keep it to "financing available": naming a payment amount, a number of
// payments or a down payment means also giving the APR and full terms (Reg Z, 12 CFR 1026.24(d)).
export const FINANCING_READY = false;

export interface PriceOption {
  name: string;
  detail: string;
  /** Leo sets this, e.g. "$1,450". The options section stays off the live page until every option has one. */
  price: string | null;
}

interface Ad {
  /** Google allows 15 headlines (30 characters) and 4 descriptions (90). The first 3 headlines and first 2 descriptions are shown in the preview. */
  headlines: string[];
  descriptions: string[];
  /** Display path after the domain, 15 characters each. */
  path: [string, string?];
  /** Example searches that would show the ad. */
  searches: string[];
}

interface Landing {
  title: string;
  description: string;
  h1: string;
  intro: string;
  proof: [string, string, string];
  formHeading: string;
  signsHeading: string;
  signs: { title: string; body: string }[];
  stepsHeading: string;
  steps: { title: string; body: string }[];
  options?: { heading: string; intro: string; items: PriceOption[] };
  faq: { q: string; a: string }[];
  closing: string;
}

export interface Campaign {
  slug: string;
  /** Posted as `service` with the lead, and reported to GA4. */
  service: string;
  /** Author of the review to show first on this page (see REVIEW_EXCERPTS). */
  leadReview?: string;
  /** Adds the financing question to this page. For jobs big enough to finance. */
  financing?: boolean;
  en: { ad: Ad; page: Landing };
  es: { ad: Ad; page: Landing };
}

export const CAMPAIGNS: Campaign[] = [
  {
    slug: "water-heater",
    service: "water-heater",
    financing: true,
    en: {
      ad: {
        path: ["water-heaters", "avalon-park"],
        searches: ["water heater replacement near me", "water heater leaking", "4 point inspection water heater"],
        headlines: [
          "Water heater out? Call Leo",
          "Often replaced the same day",
          "Price agreed before we start",
          "Water heater replacement",
          "Water heater leaking?",
          "Avalon Park plumber",
          "Tank or tankless installed",
          "5.0 stars on Google",
          "Talk directly to the owner",
          "Licensed & insured plumber",
          "Permit and haul-away included",
          "Free estimates",
          "Flagged on a 4-point?",
          "Serving East Orlando",
          "Hablamos español",
        ],
        descriptions: [
          "New tank or tankless, with the price agreed before any work starts. Free estimates.",
          "You talk to Leo, the owner, and he does the work. Licensed, insured, 5.0 on Google.",
          "Text a photo of your water heater for a quick quote. Old unit hauled away.",
          "Leaking tank or no hot water? Often replaced the same day in Avalon Park.",
        ],
      },
      page: {
        title: "Water Heater Replacement in Avalon Park | Bonet Plumbing",
        description: "Same-day water heater replacement in most cases across Avalon Park and East Orlando. Price agreed before we start.",
        h1: "No hot water in Avalon Park? Leo can often fix that today.",
        intro: "New tank or tankless, and you agree on the price before he starts. East Orlando too.",
        proof: ["Price agreed before any work starts", "Old water heater hauled away", "Leo, the owner, does the work"],
        formHeading: "Get your water heater quote",
        signsHeading: "Time to replace it?",
        signs: [
          { title: "Water under the tank", body: "A tank that leaks from the bottom can't be repaired. It needs to be replaced." },
          { title: "Rusty hot water", body: "Rust that only shows on the hot side usually means the tank is wearing out inside." },
          { title: "Popping or rumbling", body: "That's hard-water sediment cooking at the bottom of the tank." },
          { title: "Over 8 years old", body: "Tanks last about 8 to 12 years here. Hard water pushes many to the short end." },
        ],
        stepsHeading: "How it works",
        steps: [
          { title: "Call, or text a photo", body: "A photo of the heater and its label lets Leo quote faster." },
          { title: "Agree on the price", body: "You know what it costs before he starts." },
          { title: "Hot water again", body: "New unit in, connections up to code, old one gone." },
        ],
        options: {
          heading: "Pick the one that fits",
          intro: "One set price for each, installed.",
          items: [
            { name: "Standard tank", detail: "Same size as the one you have. The quickest way back to hot water.", price: null },
            { name: "Longer-warranty tank", detail: "Same footprint, with more years of coverage from the manufacturer.", price: null },
            { name: "Tankless", detail: "Endless hot water, a longer life, and your garage floor back.", price: null },
          ],
        },
        faq: [
          { q: "Can you really do it the same day?", a: "In most cases, yes, for a straightforward tank swap. Tankless conversions take more planning because of the gas line and venting." },
          { q: "Can mine be repaired instead?", a: "Sometimes. A bad thermostat, heating element or gas valve on a newer unit is worth fixing, and Leo will tell you if it is. A leaking tank isn't." },
          { q: "Is tankless worth it?", a: "For a lot of families it is: endless hot water, lower energy bills and a 15 to 20 year life. It often needs a bigger gas line and new venting, so get both prices and compare." },
        ],
        closing: "Don't wait for the garage to flood.",
      },
    },
    es: {
      ad: {
        path: ["calentadores", "avalon-park"],
        searches: ["cambiar calentador de agua", "calentador de agua roto", "instalar calentador de agua"],
        headlines: [
          "¿Se dañó el calentador?",
          "Muchas veces, el mismo día",
          "Precio acordado de antemano",
          "Cambio de calentador de agua",
          "¿Su calentador gotea?",
          "Plomero en Avalon Park",
          "Con tanque o sin tanque",
          "5.0 estrellas en Google",
          "Hable directo con el dueño",
          "Plomero con licencia y seguro",
          "Nos llevamos el viejo",
          "Presupuestos gratis",
          "Rinnai, Navien y Rheem",
          "Servicio en East Orlando",
          "Atención en español",
        ],
        descriptions: [
          "Con tanque o sin tanque, y el precio acordado antes de empezar. Presupuestos gratis.",
          "Habla con Leo, el dueño, y él hace el trabajo. Con licencia, seguro y 5.0 en Google.",
          "Mande una foto de su calentador y reciba su precio más rápido.",
          "¿Gotea o no hay agua caliente? Muchas veces lo cambiamos el mismo día.",
        ],
      },
      page: {
        title: "Cambio de Calentador de Agua en Avalon Park | Bonet Plumbing",
        description: "Cambio de calentador de agua el mismo día en la mayoría de los casos, en Avalon Park y East Orlando. Precio acordado antes de empezar.",
        h1: "¿Sin agua caliente en Avalon Park? Leo suele resolverlo el mismo día.",
        intro: "Calentador nuevo, con tanque o sin tanque, y usted acuerda el precio antes de empezar. También en East Orlando.",
        proof: ["Precio acordado antes de empezar", "Nos llevamos el calentador viejo", "Leo, el dueño, hace el trabajo"],
        formHeading: "Pida el precio de su calentador",
        signsHeading: "¿Ya es hora de cambiarlo?",
        signs: [
          { title: "Agua debajo del tanque", body: "Un tanque que gotea por abajo no se puede reparar. Hay que cambiarlo." },
          { title: "Agua caliente oxidada", body: "Si el óxido sale solo con el agua caliente, el tanque se está gastando por dentro." },
          { title: "Truena o retumba", body: "Es el sedimento del agua dura que se cocina en el fondo del tanque." },
          { title: "Más de 8 años", body: "Aquí un tanque dura de 8 a 12 años, y el agua dura acorta la vida de muchos." },
        ],
        stepsHeading: "Cómo funciona",
        steps: [
          { title: "Llame o mande una foto", body: "Con una foto del calentador y su etiqueta, Leo cotiza más rápido." },
          { title: "Acuerden el precio", body: "Usted sabe cuánto cuesta antes de que empiece." },
          { title: "Agua caliente otra vez", body: "Calentador nuevo, conexiones según el código, y el viejo se va." },
        ],
        options: {
          heading: "Escoja el que le conviene",
          intro: "Un precio fijo para cada uno, ya instalado.",
          items: [
            { name: "Tanque estándar", detail: "Del mismo tamaño que el suyo. La forma más rápida de volver a tener agua caliente.", price: null },
            { name: "Tanque con más garantía", detail: "Ocupa el mismo espacio, con más años de cobertura del fabricante.", price: null },
            { name: "Sin tanque", detail: "Agua caliente sin fin, más años de vida y más espacio en su garaje.", price: null },
          ],
        },
        faq: [
          { q: "¿De verdad lo cambian el mismo día?", a: "En la mayoría de los casos, sí, cuando es un cambio sencillo de tanque. Pasar a un sistema sin tanque requiere más planificación por la línea de gas y la ventilación." },
          { q: "¿No se puede reparar el mío?", a: "A veces. Un termostato, una resistencia o una válvula de gas en un equipo más nuevo sí vale la pena repararlos, y Leo se lo dirá. Un tanque que gotea, no." },
          { q: "¿Vale la pena uno sin tanque?", a: "Para muchas familias, sí: agua caliente sin fin, menos gasto de energía y de 15 a 20 años de vida. Muchas veces necesita una línea de gas más grande y ventilación nueva, así que pida los dos precios y compare." },
        ],
        closing: "No espere a que se inunde el garaje.",
      },
    },
  },
  {
    slug: "drain-cleaning",
    service: "drain-cleaning",
    leadReview: "Sharon Gryskiewicz",
    en: {
      ad: {
        path: ["drain-cleaning", "east-orlando"],
        searches: ["drain cleaning near me", "clogged drain plumber", "kitchen sink backed up"],
        headlines: [
          "Drain backed up? Call Leo",
          "Often cleared the same day",
          "Price agreed before we start",
          "Drain cleaning East Orlando",
          "Slow sink or shower?",
          "5.0 stars on Google",
          "Talk directly to the owner",
          "Licensed & insured plumber",
          "Avalon Park plumber",
          "Free estimates",
          "Hablamos español",
        ],
        descriptions: [
          "Sinks, showers, tubs and main lines, with the price agreed before any work starts.",
          "You talk to Leo, the owner, and he does the work. Licensed, insured, 5.0 on Google.",
          "Keeps clogging? We run a camera down the line and show you why.",
        ],
      },
      page: {
        title: "Drain Cleaning in East Orlando | Bonet Plumbing",
        description: "Same-day drain cleaning in Avalon Park and East Orlando. Price agreed before we start.",
        h1: "Drain backed up in East Orlando? Leo can often clear it today.",
        intro: "Sinks, showers, tubs and main lines, and you agree on the price before he starts. Avalon Park too.",
        proof: ["Price agreed before any work starts", "No mess left behind", "Leo, the owner, does the work"],
        formHeading: "Get your drain quote",
        signsHeading: "Sound familiar?",
        signs: [
          { title: "Slow sink or tub", body: "Usually a clog close to the drain, and usually a quick job." },
          { title: "Gurgling", body: "Air is getting trapped behind a blockage further down the line." },
          { title: "Several drains at once", body: "That points to the main line. Stop running water and call." },
          { title: "Same clog, again", body: "A drain that keeps backing up has a cause. A camera shows what it is." },
        ],
        stepsHeading: "How it works",
        steps: [
          { title: "Call or text", body: "Say which drains are backed up and for how long." },
          { title: "Agree on the price", body: "You know what it costs before he starts." },
          { title: "Drains flowing again", body: "If something bigger is wrong, he shows you before suggesting anything." },
        ],
        faq: [
          { q: "Can you come today?", a: "In most cases, yes. Call and Leo will tell you when he can be there." },
          { q: "Should I try a drain cleaner first?", a: "Skip it. Chemical cleaners can damage pipes, and they make the drain dangerous to work on if they don't clear it." },
          { q: "Why does it keep clogging?", a: "Grease, roots or a low spot in the pipe are common causes. A camera inspection shows which one, so you're not paying for the same clog twice." },
        ],
        closing: "Get your drains moving again.",
      },
    },
    es: {
      ad: {
        path: ["drenajes", "east-orlando"],
        searches: ["destapar drenaje cerca de mí", "plomero drenaje tapado", "fregadero tapado"],
        headlines: [
          "¿Drenaje tapado? Llame a Leo",
          "Muchas veces, el mismo día",
          "Precio acordado de antemano",
          "Destape de drenajes",
          "5.0 estrellas en Google",
          "Hable directo con el dueño",
          "Plomero con licencia y seguro",
          "Plomero en Avalon Park",
          "Presupuestos gratis",
          "Atención en español",
        ],
        descriptions: [
          "Fregaderos, duchas y líneas principales, con el precio acordado antes de empezar.",
          "Habla con Leo, el dueño, y él hace el trabajo. Con licencia, seguro y 5.0 en Google.",
          "¿Se tapa una y otra vez? Pasamos una cámara y le mostramos por qué.",
        ],
      },
      page: {
        title: "Destape de Drenajes en East Orlando | Bonet Plumbing",
        description: "Destape de drenajes el mismo día en Avalon Park y East Orlando. Precio acordado antes de empezar.",
        h1: "¿Drenaje tapado en East Orlando? Leo suele destaparlo el mismo día.",
        intro: "Fregaderos, duchas, bañeras y líneas principales, y usted acuerda el precio antes de empezar. También en Avalon Park.",
        proof: ["Precio acordado antes de empezar", "Sin dejar desorden", "Leo, el dueño, hace el trabajo"],
        formHeading: "Pida el precio de su destape",
        signsHeading: "¿Le suena conocido?",
        signs: [
          { title: "Fregadero o bañera lentos", body: "Casi siempre es un tapón cerca del desagüe, y suele ser un trabajo rápido." },
          { title: "Gorgoteo", body: "Hay aire atrapado detrás de un tapón más adentro en la línea." },
          { title: "Varios drenajes a la vez", body: "Eso apunta a la línea principal. No use más agua y llame." },
          { title: "El mismo tapón, otra vez", body: "Si se tapa una y otra vez, hay una causa. Una cámara la muestra." },
        ],
        stepsHeading: "Cómo funciona",
        steps: [
          { title: "Llame o escriba", body: "Diga qué drenajes están tapados y desde cuándo." },
          { title: "Acuerden el precio", body: "Usted sabe cuánto cuesta antes de que empiece." },
          { title: "Los drenajes fluyen otra vez", body: "Si hay un problema mayor, se lo muestra antes de recomendarle nada." },
        ],
        faq: [
          { q: "¿Pueden venir hoy?", a: "En la mayoría de los casos, sí. Llame y Leo le dirá a qué hora puede llegar." },
          { q: "¿Pruebo primero con un destapador químico?", a: "Mejor no. Los químicos pueden dañar la tubería y, si no la destapan, hacen peligroso trabajar en ella." },
          { q: "¿Por qué se tapa tanto?", a: "La grasa, las raíces o un hundimiento en la tubería son causas comunes. Una inspección con cámara muestra cuál es, para que no pague dos veces por el mismo tapón." },
        ],
        closing: "Haga que sus drenajes vuelvan a fluir.",
      },
    },
  },
  {
    slug: "repiping",
    service: "repiping",
    financing: true,
    en: {
      ad: {
        path: ["repiping", "east-orlando"],
        searches: ["repipe house cost orlando", "cpvc pipe replacement", "pinhole leak plumber"],
        headlines: [
          "Repipe once, stop the leaks",
          "Most homes done in 1-3 days",
          "Price agreed before we start",
          "Whole-home repiping",
          "Another pinhole leak?",
          "CPVC cracking? Repipe in PEX",
          "Polybutylene replacement",
          "East Orlando repiping",
          "Drywall patched behind us",
          "5.0 stars on Google",
          "Talk directly to the owner",
          "Licensed & insured plumber",
          "Free repipe estimates",
          "Hablamos español",
        ],
        descriptions: [
          "Free inspection, and the price agreed before any work starts. PEX or copper.",
          "You talk to Leo, the owner, and he does the work. Licensed, insured, 5.0 on Google.",
          "Homes from the 2000s were often piped in CPVC, which turns brittle. Free estimates.",
        ],
      },
      page: {
        title: "Whole-Home Repiping in East Orlando | Bonet Plumbing",
        description: "Whole-home repiping in PEX or copper, 1 to 3 days for most homes. Price agreed before we start.",
        h1: "Tired of patching pipe leaks? Repipe once and be done.",
        intro: "Most East Orlando and Avalon Park homes take 1 to 3 days. Leo inspects for free, and you agree on the price first.",
        proof: ["Price agreed before any work starts", "Drywall patched behind us", "Leo, the owner, does the work"],
        formHeading: "Get your repipe estimate",
        signsHeading: "Do you need a repipe?",
        signs: [
          { title: "Leaks in more than one spot", body: "The second leak is the sign. The pipe is failing, not just the fitting." },
          { title: "CPVC from the 2000s", body: "The cream-colored pipe in many homes here turns brittle after 15 to 20 years in a hot attic." },
          { title: "Gray polybutylene", body: "Installed from 1978 to 1995. It can fail without warning." },
          { title: "Rusty water, low pressure", body: "Galvanized steel rusts shut from the inside." },
        ],
        stepsHeading: "How it works",
        steps: [
          { title: "Free inspection", body: "Leo looks at the pipe and tells you if a partial repipe is enough." },
          { title: "Agree on the price", body: "You know what it costs before he starts." },
          { title: "Done in 1 to 3 days", body: "Room by room for most homes, with the drywall patched." },
        ],
        faq: [
          { q: "Will I be without water for days?", a: "We work room by room and restore water service as quickly as possible. Leo will walk you through the plan before he starts." },
          { q: "Do I need the whole house done?", a: "Not always. If one run is failing, a partial repipe can be the smart call, and Leo will say so." },
          { q: "PEX or copper?", a: "We mostly use PEX: flexible, corrosion-resistant and backed by a long warranty. Copper is available if you prefer it." },
        ],
        closing: "Stop patching the same pipe.",
      },
    },
    es: {
      ad: {
        path: ["tuberias", "east-orlando"],
        searches: ["cambio de tuberías casa orlando", "fuga de agua en la pared", "plomero cerca de mí"],
        headlines: [
          "No parche más: tubería nueva",
          "Casi siempre en 1 a 3 días",
          "Precio acordado de antemano",
          "Cambio completo de tuberías",
          "¿Otra fuga en la pared?",
          "Reemplazo de CPVC con PEX",
          "5.0 estrellas en Google",
          "Hable directo con el dueño",
          "Plomero con licencia y seguro",
          "Presupuestos gratis",
          "Atención en español",
        ],
        descriptions: [
          "Inspección gratis y precio acordado antes de empezar. Tubería PEX o de cobre.",
          "Habla con Leo, el dueño, y él hace el trabajo. Con licencia, seguro y 5.0 en Google.",
          "Muchas casas de los 2000 tienen CPVC, que se vuelve quebradizo. Presupuesto gratis.",
        ],
      },
      page: {
        title: "Cambio de Tuberías en East Orlando | Bonet Plumbing",
        description: "Cambio completo de tuberías en PEX o cobre, de 1 a 3 días en la mayoría de las casas. Precio acordado antes de empezar.",
        h1: "¿Otra fuga más? Cambie las tuberías una sola vez.",
        intro: "La mayoría de las casas en East Orlando y Avalon Park toma de 1 a 3 días. Leo inspecciona gratis y usted acuerda el precio antes.",
        proof: ["Precio acordado antes de empezar", "Reparamos el drywall al terminar", "Leo, el dueño, hace el trabajo"],
        formHeading: "Pida su presupuesto de tuberías",
        signsHeading: "¿Necesita cambiar las tuberías?",
        signs: [
          { title: "Fugas en más de un lugar", body: "La segunda fuga es la señal. Está fallando la tubería, no solo la unión." },
          { title: "CPVC de los años 2000", body: "El tubo color crema de muchas casas de aquí se vuelve quebradizo tras 15 a 20 años en un ático caliente." },
          { title: "Polibutileno gris", body: "Se instaló de 1978 a 1995. Puede fallar sin aviso." },
          { title: "Agua oxidada, poca presión", body: "El acero galvanizado se cierra de óxido por dentro." },
        ],
        stepsHeading: "Cómo funciona",
        steps: [
          { title: "Inspección gratis", body: "Leo revisa la tubería y le dice si basta con un cambio parcial." },
          { title: "Acuerden el precio", body: "Usted sabe cuánto cuesta antes de que empiece." },
          { title: "Listo en 1 a 3 días", body: "Cuarto por cuarto en la mayoría de las casas, con el drywall reparado." },
        ],
        faq: [
          { q: "¿Me quedo sin agua varios días?", a: "Trabajamos cuarto por cuarto y restablecemos el agua lo antes posible. Leo le explica el plan antes de empezar." },
          { q: "¿Hay que cambiar toda la casa?", a: "No siempre. Si falla un solo tramo, puede bastar con un cambio parcial, y Leo se lo dirá." },
          { q: "¿PEX o cobre?", a: "Usamos sobre todo PEX: flexible, resistente a la corrosión y con una garantía larga. También hay cobre si lo prefiere." },
        ],
        closing: "Deje de parchar la misma tubería.",
      },
    },
  },
];

/**
 * The part of each Google review the landing pages quote, word for word.
 * reviews.json is refreshed by itself every week, so an excerpt that no longer
 * matches is left off the page rather than failing the build.
 */
export const REVIEW_EXCERPTS: { author: string; en: string; es: string }[] = [
  {
    author: "Expedition",
    en: "He took care of the job efficiently, completed the work in a timely manner, and made sure everything was done right.",
    es: "Realizó el trabajo con eficiencia, lo completó a tiempo y se aseguró de que todo quedara perfecto.",
  },
  {
    author: "Denell De Jesus",
    en: "Leo responded promptly, arrived on time, and had my issue fixed in no time. He was professional, knowledgeable, and efficient.",
    es: "Leo respondió con prontitud, llegó puntual y solucionó mi problema enseguida. Fue profesional, experto y eficiente.",
  },
  {
    author: "Sharon Gryskiewicz",
    en: "We had a blockage in our drain and all our bathroom plumbing was at a stand still. Leo came quickly, fixed the problem and was very professional.",
    es: "Teníamos una obstrucción en el desagüe y la plomería del baño estaba paralizada. Leo llegó rápidamente, solucionó el problema y fue muy profesional.",
  },
];

// Google rejects ads over these limits, so catch it at build time.
for (const c of CAMPAIGNS) {
  for (const lang of ["en", "es"] as const) {
    const { ad } = c[lang];
    const over = [
      ...ad.headlines.filter((h) => h.length > 30),
      ...ad.descriptions.filter((d) => d.length > 90),
      ...ad.path.filter((p) => p && p.length > 15),
    ];
    if (over.length) throw new Error(`Ad copy too long in ${c.slug}/${lang}: ${over.join(" | ")}`);
  }
}

export function getCampaign(slug: string): Campaign {
  const c = CAMPAIGNS.find((x) => x.slug === slug);
  if (!c) throw new Error(`No ad campaign "${slug}"`);
  return c;
}

/** Labels on the landing pages that aren't specific to one campaign. */
export const LP_STRINGS: Record<Locale, {
  preview: string; previewSent: string; leoPrice: string; faq: string; call: string; reviews: string;
  financing: { q: string; a: string; heading: string; ways: [string, string][] };
}> = {
  en: {
    preview: "Preview only. The form doesn't send.",
    previewSent: "This is a preview, so nothing was sent. On the live page, this goes straight to Leo.",
    leoPrice: "Leo sets the price",
    faq: "Common questions",
    call: "Call Leo:",
    reviews: "What customers say",
    financing: { q: "Can I pay monthly?", a: "Yes, if you're approved. You apply on your phone with our financing partner, and seeing your options doesn't affect your credit score. The lender sets the rate and terms.", heading: "Two ways to pay", ways: [["All at once", "When the job is done."], ["Monthly", "Apply on your phone. Subject to credit approval."]] },
  },
  es: {
    preview: "Vista previa. El formulario no envía nada.",
    previewSent: "Esto es una vista previa, así que no se envió nada. En la página activa, le llega directo a Leo.",
    leoPrice: "Leo pone el precio",
    faq: "Preguntas frecuentes",
    call: "Llame a Leo:",
    reviews: "Lo que dicen los clientes",
    financing: { q: "¿Puedo pagar por mes?", a: "Sí, si lo aprueban. Usted aplica desde su teléfono con la financiera, y ver sus opciones no afecta su crédito. La financiera decide el interés y los plazos.", heading: "Dos formas de pagar", ways: [["Todo de una vez", "Cuando terminemos el trabajo."], ["Por mes", "Aplique desde su teléfono. Sujeto a aprobación de crédito."]] },
  },
};
