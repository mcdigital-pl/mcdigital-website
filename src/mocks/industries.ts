export type Industry = {
  slug: string;
  title: string;
  description: string;
  landingPath?: string;
  icon: string;
  meta: string;
  image: string;
};

export const industries: Industry[] = [
  {
    slug: "kancelarie",
    title: "Kancelarie i prawnicy",
    description:
      "Profesjonalne strony budujące zaufanie i prezentujące zakres usług prawnych.",
    landingPath: "/uslugi/strony-internetowe-dla-kancelarii",
    icon: "ri-scales-3-line",
    meta: "Zaufanie · klarowność · dyskrecja",
    image:
      "https://readdy.ai/api/search-image?query=Minimal%20elegant%20law%20office%20website%20preview%20on%20dark%20navy%20surface%20with%20muted%20gold%20details%2C%20serif%20typography%2C%20clean%20editorial%20grid%2C%20soft%20directional%20light%2C%20premium%20digital%20studio%20aesthetic&width=900&height=700&seq=mcd-industry-legal&orientation=landscape",
  },
  {
    slug: "beauty",
    title: "Salony beauty i barber shopy",
    description:
      "Estetyczne strony, które pokazują charakter marki i ułatwiają kontakt oraz rezerwacje.",
    landingPath: "/uslugi/strony-internetowe-dla-salonow-kosmetycznych",
    icon: "ri-scissors-2-line",
    meta: "Estetyka · atmosfera · rezerwacje",
    image:
      "https://readdy.ai/api/search-image?query=Warm%20neutral%20beauty%20studio%20brand%20composition%20with%20cream%20beige%20surfaces%2C%20soft%20linen%20textures%2C%20elegant%20serif%20lettering%20card%2C%20natural%20daylight%20shadows%2C%20refined%20minimal%20aesthetic&width=900&height=700&seq=mcd-industry-beauty&orientation=landscape",
  },
  {
    slug: "motoryzacja",
    title: "Warsztaty samochodowe",
    description:
      "Przejrzyste prezentacje usług, cenników, lokalizacji i formularzy kontaktowych.",
    landingPath: "/uslugi/strony-internetowe-dla-warsztatow-samochodowych",
    icon: "ri-tools-line",
    meta: "Konkret · lokalizacja · zaufanie",
    image:
      "https://readdy.ai/api/search-image?query=Dark%20automotive%20workshop%20brand%20composition%20with%20charcoal%20metal%20surface%2C%20car%20headlight%20details%2C%20strong%20industrial%20typography%2C%20dramatic%20studio%20lighting%2C%20deep%20shadows&width=900&height=700&seq=mcd-industry-auto&orientation=landscape",
  },
  {
    slug: "msp",
    title: "Małe i średnie firmy",
    description:
      "Indywidualne strony internetowe dopasowane do potrzeb i specyfiki działalności.",
    icon: "ri-building-2-line",
    meta: "Elastyczność · rozwój · wsparcie",
    image:
      "https://readdy.ai/api/search-image?query=Modern%20minimal%20business%20brand%20composition%20with%20layered%20paper%20cards%2C%20cool%20grey%20and%20soft%20blue%20tones%2C%20architectural%20shadows%2C%20clean%20geometric%20layout%2C%20premium%20editorial%20studio%20lighting&width=900&height=700&seq=mcd-industry-sme&orientation=landscape",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Rozmowa",
    description: "Poznaję Twoją firmę, potrzeby i cele biznesowe.",
    detail: "Krótka konsultacja, pytania o klientów i oczekiwania. Bez zobowiązań.",
    icon: "ri-chat-3-line",
  },
  {
    number: "02",
    title: "Projekt",
    description: "Przygotowuję strukturę strony i dopasowuję kierunek wizualny.",
    detail: "Konspekt treści, kierunek wizualny i projekt kluczowych widoków.",
    icon: "ri-pen-nib-line",
  },
  {
    number: "03",
    title: "Development",
    description: "Tworzę stronę, dbając o wydajność, responsywność i funkcjonalność.",
    detail: "Czysty kod, testy na urządzeniach, optymalizacja szybkości.",
    icon: "ri-code-box-line",
  },
  {
    number: "04",
    title: "Publikacja",
    description: "Uruchamiam stronę i pomagam zadbać o jej dalsze działanie.",
    detail: "Wdrożenie, konfiguracja domeny i wsparcie po starcie.",
    icon: "ri-rocket-2-line",
  },
];

export const benefits = [
  {
    title: "Bezpośredni kontakt",
    description: "Współpracujesz bezpośrednio z osobą realizującą projekt.",
    icon: "ri-user-voice-line",
  },
  {
    title: "Indywidualne podejście",
    description: "Każde rozwiązanie jest dopasowane do Twojego biznesu.",
    icon: "ri-focus-3-line",
  },
  {
    title: "Nowoczesne technologie",
    description: "Wydajność i jakość techniczna są równie ważne jak design.",
    icon: "ri-speed-up-line",
  },
  {
    title: "Przejrzysta współpraca",
    description: "Jasne zasady, komunikacja i ustalony zakres prac.",
    icon: "ri-list-check-2",
  },
];