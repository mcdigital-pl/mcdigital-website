import Reveal from "@/components/base/Reveal";
import SectionHeading from "@/components/base/SectionHeading";

const values = [
  {
    icon: "ri-award-line",
    title: "Profesjonalny wizerunek",
    description:
      "Buduję strony, które wzmacniają wiarygodność Twojej marki i robią dobre pierwsze wrażenie.",
  },
  {
    icon: "ri-user-heart-line",
    title: "Nastawienie na klientów",
    description:
      "Projektuję doświadczenia użytkownika tak, aby odwiedzający wiedzieli, co oferujesz i jak się z Tobą skontaktować.",
  },
  {
    icon: "ri-rocket-line",
    title: "Technologia i wydajność",
    description:
      "Dbam o szybkość działania, responsywność, bezpieczeństwo i techniczne podstawy SEO.",
  },
];

export default function ValueSection() {
  return (
    <section className="border-y border-background-200/60 bg-background-100/60">
      <div className="mx-auto w-full max-w-page px-5 py-16 md:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Wartość, nie tylko wygląd"
            title={
              <>
                Nie tylko strona internetowa.
                <br className="hidden sm:block" /> Narzędzie do rozwoju Twojego biznesu.
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-16 lg:gap-5">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 90}>
              <article className="group h-full rounded-lg border border-background-200/70 bg-background-50/80 p-6 transition-colors duration-500 hover:border-primary-400/40 lg:p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-background-200/70 text-primary-400 transition-colors duration-500 group-hover:bg-primary-500/15">
                  <i aria-hidden="true" className={`${value.icon} text-[19px]`} />
                </div>
                <h3 className="mt-5 font-heading text-[17px] font-semibold text-foreground-950">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-foreground-600">
                  {value.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}