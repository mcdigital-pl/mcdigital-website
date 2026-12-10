export type Service = {
  slug: string;
  index: string;
  icon: string;
  title: string;
  shortTitle: string;
  short: string;
  lead: string;
  description: string;
  benefits: string[];
  useCases: string[];
  includes: string[];
  ctaLabel: string;
};

export const services: Service[] = [
  {
    slug: "landing-pages",
    index: "01",
    icon: "ri-cursor-line",
    title: "Landing Pages",
    shortTitle: "Landing Pages",
    short:
      "Skuteczne strony docelowe zaprojektowane wokół konkretnego celu: pozyskiwania zapytań i klientów.",
    lead:
      "Jedna strona, jeden jasny cel. Landing page prowadzi odwiedzającego krok po kroku do kontaktu lub zakupu — bez rozpraszania uwagi.",
    description:
      "Projektuję strony docelowe pod kampanie reklamowe, nowe usługi i oferty sezonowe. Każda sekcja ma swoje zadanie: wyjaśnić wartość, rozwiać wątpliwości i ułatwić podjęcie decyzji. Struktura powstaje na podstawie celu biznesowego, a nie gotowego szablonu.",
    benefits: [
      "Czytelna ścieżka od pierwszego wrażenia do zapytania",
      "Komunikaty dopasowane do konkretnej grupy odbiorców",
      "Szybkie wdrożenie i łatwe testowanie kolejnych wersji",
    ],
    useCases: [
      "Kampanie Google Ads i Meta Ads",
      "Premiery nowych usług i produktów",
      "Zapisy na konsultacje lub wydarzenia",
      "Walidacja pomysłu na nowy kierunek działalności",
    ],
    includes: [
      "Struktura treści i konspekt sekcji",
      "Projekt graficzny desktop i mobile",
      "Responsywny development",
      "Formularz kontaktowy z zabezpieczeniem antyspamowym",
      "Podstawowa analityka i optymalizacja szybkości",
    ],
    ctaLabel: "Zaprojektujmy landing page",
  },
  {
    slug: "strony-firmowe",
    index: "02",
    icon: "ri-layout-4-line",
    title: "Strony internetowe dla firm",
    shortTitle: "Strony firmowe",
    short:
      "Nowoczesne, wielostronicowe witryny prezentujące ofertę, usługi i profesjonalny wizerunek Twojej firmy.",
    lead:
      "Witryna, która w kilka sekund odpowiada na pytanie: czym się zajmujesz i dlaczego warto Ci zaufać.",
    description:
      "Buduję strony firmowe, które porządkują ofertę i prowadzą klienta do kontaktu. Zamiast listy usług tworzę jasną narrację: dla kogo pracujesz, jak wygląda współpraca i jak zacząć. Wszystko w spójnej strukturze, którą można rozwijać wraz z firmą.",
    benefits: [
      "Profesjonalny wizerunek dopasowany do charakteru marki",
      "Przejrzysta prezentacja usług i procesu współpracy",
      "Możliwość prostej rozbudowy o kolejne podstrony",
    ],
    useCases: [
      "Kancelarie prawne i doradcy",
      "Salony beauty i barber shopy",
      "Warsztaty i serwisy samochodowe",
      "Usługi lokalne i firmy rodzinne",
    ],
    includes: [
      "Architektura informacji i mapa podstron",
      "Indywidualny projekt wizualny",
      "Do 6 podstron w standardowym zakresie",
      "Blog lub aktualności opcjonalnie",
      "Konfiguracja domeny, poczty i wdrożenie",
    ],
    ctaLabel: "Porozmawiajmy o stronie firmowej",
  },
  {
    slug: "custom-web",
    index: "03",
    icon: "ri-code-s-slash-line",
    title: "Custom Web Solutions",
    shortTitle: "Custom Web",
    short:
      "Indywidualne rozwiązania internetowe dopasowane do specyfiki Twojego biznesu i procesów.",
    lead:
      "Gdy gotowe narzędzia przestają wystarczać, projektuję rozwiązania szyte na miarę — od kalkulatorów po panele obsługi zleceń.",
    description:
      "Nie każdy proces da się zamknąć w gotowym szablonie. Tworzę dedykowane aplikacje webowe: konfiguratory ofert, kalkulatory wyceny, systemy rezerwacji czy wewnętrzne panele do obsługi zamówień. Rozwiązanie powstaje wokół sposobu, w jaki faktycznie pracuje Twoja firma.",
    benefits: [
      "Proces dopasowany do firmy, a nie firma do narzędzia",
      "Mniej ręcznej pracy i mniej pomyłek w danych",
      "Możliwość rozbudowy wraz z rozwojem działalności",
    ],
    useCases: [
      "Kalkulatory wyceny i konfiguratory",
      "Systemy rezerwacji terminów",
      "Panele do obsługi zgłoszeń i zleceń",
      "Wewnętrzne narzędzia dla zespołu",
    ],
    includes: [
      "Warsztat wymagań i opis zakresu",
      "Projekt interfejsu i przepływów użytkownika",
      "Development z bazą danych i logiką biznesową",
      "Testy, wdrożenie i dokumentacja",
    ],
    ctaLabel: "Opowiedz o swoim procesie",
  },
  {
    slug: "seo",
    index: "04",
    icon: "ri-line-chart-line",
    title: "SEO i optymalizacja",
    shortTitle: "SEO",
    short:
      "Techniczne SEO, optymalizacja wydajności i przygotowanie strony do lepszej widoczności w wyszukiwarkach.",
    lead:
      "Dobra strona musi być szybka i zrozumiała dla robotów wyszukiwarek — inaczej nawet najlepszy design nie przyniesie efektu.",
    description:
      "Zajmuję się fundamentami, które realnie wpływają na widoczność: semantyczną strukturą, poprawnymi metadanymi, mapą strony, szybkością ładowania i czytelnością treści. To prace, które procentują przez cały czas życia strony.",
    benefits: [
      "Lepsze wyniki w Google nie muszą oznaczać wysokich budżetów",
      "Szybsza strona to mniej porzuconych wizyt",
      "Poprawna struktura ułatwia dalsze pozycjonowanie",
    ],
    useCases: [
      "Nowe strony wymagające technicznych podstaw",
      "Istniejące strony z problemami wydajności",
      "Strony bez poprawnych metadanych i struktury nagłówków",
      "Przygotowanie witryny pod kampanie remarketingowe",
    ],
    includes: [
      "Audyt techniczny i checklista poprawek",
      "Optymalizacja Core Web Vitals",
      "Semantyczny HTML i hierarchia nagłówków",
      "Metadane, Open Graph i dane strukturalne",
      "Sitemap oraz konfiguracja robots.txt",
    ],
    ctaLabel: "Zamów audyt techniczny",
  },
  {
    slug: "integracje",
    index: "05",
    icon: "ri-links-line",
    title: "Integracje i automatyzacja",
    shortTitle: "Integracje",
    short:
      "Integracja formularzy, systemów zewnętrznych, API i narzędzi wspierających codzienną pracę firmy.",
    lead:
      "Zapytania z formularza nie powinny ginąć w skrzynce. Łączę stronę z narzędziami, których już używasz.",
    description:
      "Konfiguruję przepływ danych między stroną a systemami firmy: powiadomienia e-mail, arkusze, CRM, kalendarze, płatności. Dzięki temu każde zapytanie trafia we właściwe miejsce, a zespół nie traci czasu na ręczne przenoszenie informacji.",
    benefits: [
      "Mniej ręcznej pracy przy obsłudze zapytań",
      "Szybsza reakcja na nowe zgłoszenia",
      "Dane w jednym miejscu, bez duplikacji",
    ],
    useCases: [
      "Formularze kontaktowe z powiadomieniami",
      "Płatności online i potwierdzenia",
      "Rezerwacje połączone z kalendarzem",
      "Eksport zgłoszeń do arkusza lub CRM",
    ],
    includes: [
      "Analiza obecnych narzędzi i procesów",
      "Konfiguracja integracji i testy przepływu",
      "Zabezpieczenie formularzy przed spamem",
      "Krótka instrukcja obsługi",
    ],
    ctaLabel: "Połączmy Twoje narzędzia",
  },
  {
    slug: "opieka",
    index: "06",
    icon: "ri-shield-check-line",
    title: "Opieka techniczna",
    shortTitle: "Opieka",
    short:
      "Regularne aktualizacje, utrzymanie, monitoring i rozwój Twojej strony internetowej.",
    lead:
      "Strona to nie projekt, który kończy się w dniu publikacji. To narzędzie, które wymaga regularnej troski.",
    description:
      "Zapewniam bieżące wsparcie: aktualizacje, kopie zapasowe, monitoring dostępności, drobne zmiany treści i rozwój funkcji. Wiesz, że strona działa, a w razie problemu masz kontakt z osobą, która ją zbudowała.",
    benefits: [
      "Stabilne działanie i szybsze reagowanie na problemy",
      "Strona aktualna treściowo bez angażowania zespołu",
      "Jasne zasady i przewidywalny zakres wsparcia",
    ],
    useCases: [
      "Firmy bez własnego działu IT",
      "Strony z regularnie zmieniającą się ofertą",
      "Witryny obsługujące zapytania i rezerwacje",
      "Projekty rozwijane etapami",
    ],
    includes: [
      "Aktualizacje techniczne i kopie zapasowe",
      "Monitoring dostępności strony",
      "Drobne poprawki treści i grafiki",
      "Kwartalny przegląd wydajności",
    ],
    ctaLabel: "Zapytaj o opiekę",
  },
];

export const quoteNote = {
  title: "Każdy projekt wyceniam indywidualnie",
  description:
    "Nie publikuję sztywnych cenników, ponieważ zakres prac bywa bardzo różny. Po krótkiej rozmowie przygotowuję ofertę z jasno opisanym zakresem, etapami i terminami. Wiesz dokładnie, za co płacisz, zanim zaczniemy.",
  points: [
    "Bezpłatna wstępna konsultacja",
    "Oferta z podziałem na etapy prac",
    "Jasny zakres i brak ukrytych kosztów",
  ],
};