export type Project = {
  slug: string;
  name: string;
  industry: string;
  tag: string;
  summary: string;
  shortDescription: string;
  overview: string;
  businessType: string;
  objectives: string[];
  designDirection: string;
  designNotes: string[];
  features: string[];
  palette: { name: string; value: string }[];
  typography: string;
  coverImage: string;
  desktopPreview: string;
  mobilePreview: string;
  scope: string[];
};

export const projects: Project[] = [
  {
    slug: "legalpro",
    name: "LegalPro",
    industry: "Usługi prawne",
    tag: "Projekt koncepcyjny",
    summary:
      "Elegancki concept strony dla kancelarii prawnej, z naciskiem na wiarygodność i czytelność zakresu usług.",
    shortDescription:
      "Concept witryny kancelarii prawnej. Spokojna typografia, granatowa paleta i oszczędne złote akcenty budują wrażenie dyskrecji i kompetencji.",
    overview:
      "LegalPro to koncepcyjny projekt strony dla kancelarii prawnej obsługującej klientów indywidualnych i firmy. Celem było stworzenie witryny, która w pierwszym kontakcie komunikuje profesjonalizm, a jednocześnie nie przytłacza formalnym językiem.",
    businessType: "Kancelaria prawna · obsługa klientów indywidualnych i biznesowych",
    objectives: [
      "Zbudować wrażenie wiarygodności już w pierwszych sekundach",
      "Uporządkować szeroki zakres usług w czytelne obszary praktyki",
      "Ułatwić zapis na konsultację bez zbędnych kroków",
    ],
    designDirection:
      "Kierunek wizualny opiera się na klasycznej elegancji: głęboka granatowa baza, dużo światła w układzie i oszczędne złote akcenty wyłącznie w miejscach kluczowych. Typografia łączy szeryfowe nagłówki z neutralnym, czytelnym tekstem.",
    designNotes: [
      "Wyraźna hierarchia nagłówków i dużo odstępów",
      "Zdjęcia organizacyjne zamiast portretów zespołu",
      "Akcenty kolorystyczne tylko przy wezwaniach do działania",
    ],
    features: [
      "Strona główna z podziałem na obszary praktyki",
      "Rozbudowane opisy usług z pytaniami i odpowiedziami",
      "Formularz kontaktowy z wyborem tematu sprawy",
      "Sekcja publikacji i aktualności prawnych",
      "Wersja mobilna z uproszczoną nawigacją",
    ],
    palette: [
      { name: "Navy", value: "#12203A" },
      { name: "Paper", value: "#F6F4EF" },
      { name: "Gold", value: "#B99B62" },
    ],
    typography: "Szeryfowe nagłówki + neutralny krój tekstowy",
    coverImage:
      "https://readdy.ai/api/search-image?query=Elegant%20minimal%20law%20firm%20website%20mockup%20with%20deep%20navy%20background%20and%20muted%20gold%20accents%2C%20serif%20headline%2C%20clean%20editorial%20grid%20layout%2C%20soft%20studio%20lighting%2C%20premium%20digital%20studio%20presentation&width=1200&height=900&seq=mcd-proj-legalpro-cover&orientation=landscape",
    desktopPreview:
      "https://readdy.ai/api/search-image?query=Desktop%20website%20layout%20for%20a%20law%20firm%20shown%20flat%2C%20navy%20hero%20with%20serif%20headline%2C%20cream%20service%20sections%2C%20gold%20divider%20lines%2C%20minimal%20professional%20typography%2C%20high%20detail%20editorial%20design&width=1400&height=900&seq=mcd-proj-legalpro-desk&orientation=landscape",
    mobilePreview:
      "https://readdy.ai/api/search-image?query=Mobile%20website%20layout%20for%20a%20law%20firm%20shown%20flat%2C%20navy%20header%20with%20serif%20headline%2C%20stacked%20cream%20content%20cards%2C%20gold%20buttons%2C%20minimal%20professional%20design%2C%20high%20detail&width=700&height=1400&seq=mcd-proj-legalpro-mobile&orientation=portrait",
    scope: ["Struktura treści", "Projekt UI", "Development", "Formularz kontaktowy"],
  },
  {
    slug: "lumi-beauty",
    name: "Lumi Beauty",
    industry: "Beauty & Wellness",
    tag: "Projekt koncepcyjny",
    summary:
      "Ciepły, kobiecy concept strony dla salonu beauty z wyraźnym naciskiem na atmosferę marki.",
    shortDescription:
      "Concept witryny salonu beauty. Ciepłe neutralne barwy, miękkie kadry i spokojna typografia tworzą zaproszenie do środka.",
    overview:
      "Lumi Beauty to koncepcyjna strona salonu beauty oferującego zabiegi pielęgnacyjne i stylizację. Projekt miał oddać atmosferę miejsca: spokojną, kameralną i premium, a jednocześnie prowadzić do rezerwacji bez zbędnych kroków.",
    businessType: "Salon beauty · pielęgnacja twarzy, stylizacja, zabiegi premium",
    objectives: [
      "Oddać atmosferę salonu już na poziomie projektu",
      "Pokazać cennik i czas trwania usług bez ukrywania szczegółów",
      "Skrócić drogę do rezerwacji terminu",
    ],
    designDirection:
      "Paleta oparta na ciepłych neutralach i kremowych tłach, z delikatnymi akcentami beżu. Uwagę przyciągają duże, spokojne kadry i typografia o miękkich proporcjach.",
    designNotes: [
      "Duże, spokojne kadry zamiast siatki małych zdjęć",
      "Cennik w formie czytelnych kart usług",
      "Rezerwacja widoczna w każdym momencie przeglądania",
    ],
    features: [
      "Strona główna z atmosferycznym hero",
      "Katalog usług z czasem trwania",
      "Cennik z podziałem na kategorie",
      "Sekcja inspiracji i efektów",
      "Wersja mobilna z przyciskiem rezerwacji",
    ],
    palette: [
      { name: "Cream", value: "#F3EAE0" },
      { name: "Clay", value: "#C9A38C" },
      { name: "Ink", value: "#2C2622" },
    ],
    typography: "Miękkie szeryfowe nagłówki + lekki tekst",
    coverImage:
      "https://readdy.ai/api/search-image?query=Warm%20neutral%20beauty%20salon%20website%20mockup%20with%20cream%20beige%20palette%2C%20elegant%20serif%20headings%2C%20refined%20editorial%20layout%2C%20soft%20natural%20daylight%2C%20subtle%20linen%20texture%2C%20premium%20calm%20aesthetic&width=1200&height=900&seq=mcd-proj-lumi-cover&orientation=landscape",
    desktopPreview:
      "https://readdy.ai/api/search-image?query=Desktop%20website%20layout%20for%20a%20beauty%20salon%20shown%20flat%2C%20cream%20background%2C%20serif%20headline%2C%20soft%20beige%20service%20cards%2C%20price%20list%20section%2C%20elegant%20refined%20spacing%2C%20high%20detail%20editorial%20design&width=1400&height=900&seq=mcd-proj-lumi-desk&orientation=landscape",
    mobilePreview:
      "https://readdy.ai/api/search-image?query=Mobile%20website%20layout%20for%20a%20beauty%20salon%20shown%20flat%2C%20cream%20header%20with%20serif%20headline%2C%20stacked%20beige%20service%20cards%2C%20soft%20booking%20button%2C%20elegant%20refined%20design%2C%20high%20detail&width=700&height=1400&seq=mcd-proj-lumi-mobile&orientation=portrait",
    scope: ["Struktura treści", "Projekt UI", "Development", "Sekcja cennika"],
  },
  {
    slug: "autocraft",
    name: "AutoCraft",
    industry: "Usługi motoryzacyjne",
    tag: "Projekt koncepcyjny",
    summary:
      "Mocny, techniczny concept strony warsztatu samochodowego z czytelnym cennikiem usług.",
    shortDescription:
      "Concept witryny warsztatu samochodowego. Ciemne tło, wyraźna typografia i konkretne informacje: zakres usług, lokalizacja, kontakt.",
    overview:
      "AutoCraft to koncepcyjna strona warsztatu samochodowego oferującego mechanikę, diagnostykę i serwis ogumienia. Projekt stawia na konkret: szybki dostęp do zakresu usług, lokalizacji i numeru telefonu.",
    businessType: "Warsztat samochodowy · mechanika, diagnostyka, serwis ogumienia",
    objectives: [
      "Zbudować wrażenie solidności i profesjonalizmu",
      "Umożliwić szybki kontakt telefoniczny z telefonu",
      "Jasno przedstawić zakres usług i orientacyjne ceny",
    ],
    designDirection:
      "Ciemne, techniczne tło, ostre kontrasty i wyraźna typografia. Zdjęcia detali samochodowych pełnią rolę tła i budują klimat, a nie dominują nad informacją.",
    designNotes: [
      "Kontrastowe sekcje i wyraźne bloki informacyjne",
      "Numer telefonu jako element stały na mobile",
      "Cennik orientacyjny zamiast ukrytych widełek",
    ],
    features: [
      "Hero z bezpośrednim wezwaniem do kontaktu",
      "Zakres usług z orientacyjnymi cenami",
      "Sekcja lokalizacji z mapą i godzinami",
      "Formularz zgłoszenia serwisowego",
      "Wersja mobilna z klikalnym telefonem",
    ],
    palette: [
      { name: "Graphite", value: "#15181C" },
      { name: "Steel", value: "#8A9099" },
      { name: "Signal", value: "#E2643B" },
    ],
    typography: "Mocne, techniczne nagłówki + czytelny tekst",
    coverImage:
      "https://readdy.ai/api/search-image?query=Bold%20automotive%20workshop%20website%20mockup%20with%20dark%20charcoal%20background%2C%20strong%20condensed%20typography%2C%20warm%20orange%20accent%20highlights%2C%20dramatic%20studio%20lighting%20on%20car%20details%2C%20industrial%20premium%20aesthetic&width=1200&height=900&seq=mcd-proj-autocraft-cover&orientation=landscape",
    desktopPreview:
      "https://readdy.ai/api/search-image?query=Desktop%20website%20layout%20for%20an%20automotive%20workshop%20shown%20flat%2C%20dark%20charcoal%20background%2C%20bold%20condensed%20headline%2C%20service%20grid%20with%20orange%20accents%2C%20price%20list%20blocks%2C%20high%20detail%20industrial%20design&width=1400&height=900&seq=mcd-proj-autocraft-desk&orientation=landscape",
    mobilePreview:
      "https://readdy.ai/api/search-image?query=Mobile%20website%20layout%20for%20an%20automotive%20workshop%20shown%20flat%2C%20dark%20charcoal%20header%2C%20bold%20headline%2C%20stacked%20service%20cards%20with%20orange%20accents%2C%20sticky%20call%20button%2C%20high%20detail&width=700&height=1400&seq=mcd-proj-autocraft-mobile&orientation=portrait",
    scope: ["Struktura treści", "Projekt UI", "Development", "Sekcja lokalizacji"],
  },
];