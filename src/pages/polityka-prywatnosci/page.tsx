import SiteLayout from "@/components/feature/SiteLayout";
import PageHero from "@/components/feature/PageHero";
import Reveal from "@/components/base/Reveal";
import useDocumentMeta from "@/hooks/useDocumentMeta";
import { siteInfo } from "@/mocks/site";

const sections = [
  {
    id: "administrator",
    title: "1. Administrator danych",
    body: [
      `Administratorem danych osobowych jest ${siteInfo.ownerName}, prowadzący MCDigital — niezależne studio projektowania i tworzenia stron internetowych.`,
      `Kontakt w sprawach związanych z danymi osobowymi: ${siteInfo.email}, tel. ${siteInfo.phone}.`,
    ],
  },
  {
    id: "zakres",
    title: "2. Zakres przetwarzanych danych",
    body: [
      "Przetwarzam wyłącznie dane przekazane dobrowolnie przez formularz kontaktowy: imię i nazwisko, adres e-mail, opcjonalnie nazwę firmy, rodzaj usługi, orientacyjny budżet oraz opis projektu.",
      "Strona nie zbiera danych wrażliwych ani informacji o stanie zdrowia. Nie proszę o dane, które nie są potrzebne do przygotowania odpowiedzi na zapytanie.",
    ],
  },
  {
    id: "cel",
    title: "3. Cel i podstawa prawna",
    body: [
      "Dane są przetwarzane w celu odpowiedzi na zapytanie, przygotowania oferty oraz prowadzenia dalszej korespondencji związanej z projektem.",
      "Podstawą prawną jest art. 6 ust. 1 lit. b RODO (działania niezbędne do podjęcia działań na żądanie osoby, której dane dotyczą, przed zawarciem umowy) oraz art. 6 ust. 1 lit. f RODO (uzasadniony interes administratora polegający na obsłudze korespondencji).",
    ],
  },
  {
    id: "okres",
    title: "4. Okres przechowywania",
    body: [
      "Dane z zapytań przechowuję przez czas niezbędny do obsługi korespondencji, a następnie do momentu wycofania zgody lub wniesienia sprzeciwu — nie dłużej niż jest to konieczne dla celów, w których zostały zebrane.",
      "W przypadku zawarcia umowy dane mogą być przechowywane przez okres wymagany przepisami prawa, w tym przepisami podatkowymi.",
    ],
  },
  {
    id: "odbiorcy",
    title: "5. Odbiorcy danych",
    body: [
      "Dane mogą być powierzane dostawcom usług technicznych niezbędnych do działania strony: dostawcy hostingu, dostawcy infrastruktury formularza kontaktowego oraz dostawcy poczty e-mail.",
      "Dane nie są sprzedawane ani udostępniane podmiotom trzecim w celach marketingowych.",
    ],
  },
  {
    id: "prawa",
    title: "6. Twoje prawa",
    body: [
      "Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia lub ograniczenia przetwarzania, prawo do przenoszenia danych, wniesienia sprzeciwu wobec przetwarzania oraz prawo do wycofania zgody w dowolnym momencie.",
      "Masz również prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych, jeśli uważasz, że przetwarzanie narusza przepisy RODO.",
    ],
  },
  {
    id: "cookies",
    title: "7. Pliki cookies",
    body: [
      "Strona wykorzystuje wyłącznie niezbędne pliki cookies oraz pamięć techniczną przeglądarki, potrzebne do prawidłowego działania serwisu.",
      "Jeśli w przyszłości zostaną dodane narzędzia analityczne lub marketingowe, niniejsza polityka zostanie zaktualizowana, a zgoda na ich stosowanie będzie zbierana w sposób zgodny z przepisami.",
    ],
  },
  {
    id: "bezpieczenstwo",
    title: "8. Bezpieczeństwo",
    body: [
      "Stosuję środki techniczne i organizacyjne odpowiednie do ryzyka, w tym szyfrowane połączenie HTTPS oraz zabezpieczenia formularza przed automatycznymi zgłoszeniami.",
    ],
  },
  {
    id: "kontakt",
    title: "9. Kontakt",
    body: [
      `W sprawach dotyczących danych osobowych napisz na adres: ${siteInfo.email} lub zadzwoń pod numer ${siteInfo.phone}. Odpowiem najszybciej, jak to możliwe.`,
    ],
  },
];

export default function PrivacyPage() {
  useDocumentMeta({
    title: "Polityka prywatności | MCDigital",
    description:
      "Zasady przetwarzania danych osobowych i wykorzystania plików cookies w serwisie MCDigital.",
    path: "/polityka-prywatnosci",
  });

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Dokumenty"
        breadcrumb={[{ label: "Polityka prywatności" }]}
        title="Polityka prywatności"
        description="Jakie dane zbieram, w jakim celu je przetwarzam i jakie masz prawa. Dokument opisuje zasady obowiązujące w serwisie MCDigital."
      />

      <section className="mx-auto w-full max-w-page px-5 py-14 md:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="font-label text-[10.5px] uppercase tracking-[0.18em] text-foreground-500">
                Spis treści
              </p>
              <ul className="mt-4 space-y-2.5">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-[12.5px] leading-relaxed text-foreground-600 transition-colors duration-300 hover:text-foreground-950"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-background-200/70 pt-4 font-label text-[10.5px] text-foreground-500">
                Ostatnia aktualizacja: 10 grudnia 2026
              </p>
            </div>
          </aside>

          <div className="max-w-2xl">
            {sections.map((section, index) => (
              <Reveal key={section.id} delay={index * 40}>
                <article id={section.id} className="scroll-mt-28 border-b border-background-200/60 pb-8 pt-2 first:pt-0 last:border-0">
                  <h2 className="font-heading text-[17px] font-semibold tracking-[-0.02em] text-foreground-950 sm:text-[19px]">
                    {section.title}
                  </h2>
                  <div className="mt-3 space-y-3">
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="text-[13.5px] leading-relaxed text-foreground-600">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}