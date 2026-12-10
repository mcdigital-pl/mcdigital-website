import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";

const FORM_URL = "https://readdy.ai/api/form/dcd9761sts0dkic4gdbg";

const serviceOptions = [
  "Landing page",
  "Strona internetowa dla firmy",
  "Custom web solution",
  "SEO i optymalizacja",
  "Integracje i automatyzacja",
  "Opieka techniczna",
  "Nie wiem jeszcze — potrzebuję doradztwa",
];

const budgetOptions = [
  "Do 3 000 zł",
  "3 000 – 6 000 zł",
  "6 000 – 12 000 zł",
  "Powyżej 12 000 zł",
  "Trudno powiedzieć",
];

const fieldClass =
  "mt-2 box-border w-full rounded-md border border-background-300/70 bg-background-50 px-3.5 py-2.5 font-body text-[13.5px] text-foreground-900 placeholder:text-foreground-500 transition-colors duration-300 focus:border-primary-400/70 focus:outline-none focus:ring-2 focus:ring-primary-400/25";

const labelClass = "font-label text-[11.5px] uppercase tracking-[0.1em] text-foreground-600";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [messageLength, setMessageLength] = useState(0);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "loading") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const honeypot = String(formData.get("website_alt") ?? "").trim();
    formData.delete("website_alt");

    if (honeypot) {
      setStatus("success");
      setMessage(
        "Dziękuję za wiadomość. Zapytanie zostało przyjęte — odpowiem najszybciej, jak to możliwe.",
      );
      form.reset();
      setMessageLength(0);
      return;
    }

    const params = new URLSearchParams();
    formData.forEach((value, key) => {
      if (typeof value === "string") params.append(key, value);
    });

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });

      const responseText = await response.text();
      let parsed: {
        code?: string;
        message?: string;
        meta?: { message?: string; detail?: string };
      } | null = null;

      try {
        parsed = JSON.parse(responseText) as typeof parsed;
      } catch {
        parsed = null;
      }

      const code = parsed?.code;
      const serverMessage =
        parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || responseText;
      const isSpam =
        typeof serverMessage === "string" && serverMessage.toLowerCase().includes("spam");

      if (!response.ok || code !== "OK" || isSpam) {
        setStatus("error");
        setMessage(
          typeof serverMessage === "string" && serverMessage.length > 0 && !isSpam
            ? serverMessage
            : "Nie udało się wysłać zapytania. Spróbuj ponownie za chwilę lub napisz bezpośrednio na e-mail.",
        );
        return;
      }

      setStatus("success");
      setMessage(
        "Dziękuję za wiadomość. Zapytanie zostało wysłane — odpowiem zwykle w ciągu 1–2 dni roboczych.",
      );
      form.reset();
      setMessageLength(0);
    } catch {
      setStatus("error");
      setMessage(
        "Wystąpił problem z połączeniem. Sprawdź internet i spróbuj ponownie lub napisz na e-mail.",
      );
    }
  };

  return (
    <div className="rounded-lg border border-background-200/70 bg-background-100/40 p-5 sm:p-7 lg:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-heading text-[19px] font-semibold text-foreground-950 sm:text-[21px]">
          Formularz zapytania
        </h2>
        <span className="hidden items-center gap-1.5 font-label text-[11px] text-foreground-500 sm:flex">
          <i aria-hidden="true" className="ri-lock-2-line text-[13px]" />
          Dane wykorzystam wyłącznie do kontaktu
        </span>
      </div>

      <form data-readdy-form onSubmit={handleSubmit} className="mt-6" noValidate={false}>
        <input
          className="form-honeypot"
          type="text"
          name="website_alt"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          readOnly
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label className={labelClass} htmlFor="full-name">
              Imię i nazwisko <span className="text-primary-400">*</span>
            </label>
            <input
              id="full-name"
              name="full_name"
              type="text"
              required
              autoComplete="name"
              placeholder="Jan Kowalski"
              className={fieldClass}
            />
          </div>

          <div className="min-w-0">
            <label className={labelClass} htmlFor="email">
              Adres e-mail <span className="text-primary-400">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="jan@firma.pl"
              className={fieldClass}
            />
          </div>

          <div className="min-w-0">
            <label className={labelClass} htmlFor="company">
              Nazwa firmy <span className="text-foreground-500">(opcjonalnie)</span>
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Nazwa Twojej firmy"
              className={fieldClass}
            />
          </div>

          <div className="min-w-0">
            <label className={labelClass} htmlFor="service">
              Rodzaj usługi <span className="text-primary-400">*</span>
            </label>
            <div className="relative">
              <select id="service" name="service" required defaultValue="" className={`${fieldClass} appearance-none pr-9`}>
                <option value="" disabled>
                  Wybierz usługę
                </option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <i
                aria-hidden="true"
                className="ri-arrow-down-s-line pointer-events-none absolute right-3 top-1/2 mt-1 text-[16px] text-foreground-500"
              />
            </div>
          </div>

          <div className="min-w-0 sm:col-span-2">
            <label className={labelClass} htmlFor="budget">
              Budżet projektu <span className="text-foreground-500">(opcjonalnie)</span>
            </label>
            <div className="relative">
              <select id="budget" name="budget" defaultValue="" className={`${fieldClass} appearance-none pr-9`}>
                <option value="">Nie chcę podawać / trudno powiedzieć</option>
                {budgetOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <i
                aria-hidden="true"
                className="ri-arrow-down-s-line pointer-events-none absolute right-3 top-1/2 mt-1 text-[16px] text-foreground-500"
              />
            </div>
          </div>

          <div className="min-w-0 sm:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <label className={labelClass} htmlFor="project-message">
                Opis projektu <span className="text-primary-400">*</span>
              </label>
              <span className="font-label text-[10.5px] text-foreground-500">
                {messageLength}/500
              </span>
            </div>
            <textarea
              id="project-message"
              name="message"
              required
              rows={5}
              maxLength={500}
              placeholder="Opowiedz o swojej firmie, celu strony i oczekiwanym terminie realizacji."
              onChange={(event) => setMessageLength(event.target.value.length)}
              className={`${fieldClass} resize-none`}
            />
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2.5">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            value="tak"
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-background-400 accent-primary-500"
          />
          <label htmlFor="consent" className="text-[12px] leading-relaxed text-foreground-600">
            Wyrażam zgodę na przetwarzanie moich danych osobowych w celu odpowiedzi na zapytanie,
            zgodnie z{" "}
            <Link
              to="/polityka-prywatnosci"
              className="text-foreground-900 underline decoration-background-400 underline-offset-2 transition-colors hover:text-primary-400"
            >
              Polityką prywatności
            </Link>
            . <span className="text-primary-400">*</span>
          </label>
        </div>

        {status === "success" || status === "error" ? (
          <div
            role="status"
            aria-live="polite"
            className={`mt-5 flex items-start gap-2.5 rounded-md border px-4 py-3 text-[12.5px] leading-relaxed ${
              status === "success"
                ? "border-primary-400/40 bg-primary-500/10 text-foreground-800"
                : "border-accent-500/40 bg-accent-500/10 text-foreground-800"
            }`}
          >
            <i
              aria-hidden="true"
              className={`mt-0.5 text-[15px] ${
                status === "success" ? "ri-checkbox-circle-line text-primary-400" : "ri-error-warning-line text-accent-400"
              }`}
            />
            <span>{message}</span>
          </div>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={status === "loading"}
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary-500 px-6 py-3 font-label text-[14px] font-medium text-background-50 transition-all duration-300 hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {status === "loading" ? (
              <>
                <i aria-hidden="true" className="ri-loader-4-line animate-spin text-[16px]" />
                Wysyłanie…
              </>
            ) : (
              <>
                Wyślij zapytanie
                <i
                  aria-hidden="true"
                  className="ri-arrow-right-line text-[16px] transition-transform duration-300 group-hover:translate-x-1"
                />
              </>
            )}
          </button>
          <p className="text-[11.5px] leading-relaxed text-foreground-500">
            Pola oznaczone <span className="text-primary-400">*</span> są wymagane.
          </p>
        </div>
      </form>
    </div>
  );
}