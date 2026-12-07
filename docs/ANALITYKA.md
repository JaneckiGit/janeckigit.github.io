# Klucze i analityka strony

## 1. Sekrety w GitHub (wymagane przed kolejnym deployem)

Identyfikatory nie są już w kodzie źródłowym. Workflow deployu pobiera je z
sekretów repozytorium: **Settings → Secrets and variables → Actions → New repository secret**.

| Nazwa sekretu | Skąd wziąć |
|---|---|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics → Administracja → Strumienie danych (format `G-…`) |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager → ID kontenera (format `GTM-…`) |
| `NEXT_PUBLIC_COOKIEBOT_CBID` | Cookiebot → Settings → Your scripts (Domain Group ID) |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Formspree → formularz → pełny URL `https://formspree.io/f/…` |
| `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` | *(opcjonalnie)* LinkedIn Campaign Manager → Analyze → Insight Tag |

Jeśli któregoś z czterech wymaganych sekretów brakuje, deploy zatrzyma się z
błędem, a obecna strona zostaje bez zmian (analityka dalej działa).

> Uwaga: to są identyfikatory publiczne — przeglądarka odwiedzającego musi je
> dostać, więc zawsze będą widoczne w kodzie gotowej strony. Usunięcie ich z
> repozytorium utrudnia kopiowanie, ale nie jest szyfrowaniem. Żadne z nich nie
> daje dostępu do Twoich kont. Prawdziwych haseł / kluczy API nigdy nie
> wkładaj do kodu strony statycznej.

## 2. Gdzie oglądać kto i kiedy wchodzi

**Google Analytics 4** — https://analytics.google.com (konto, na którym jest właściwość z ID `G-…`):

- **Raporty → Czas rzeczywisty** — kto jest na stronie teraz (kraj, miasto, urządzenie, źródło).
- **Raporty → Pozyskiwanie → Pozyskiwanie ruchu** — skąd przychodzą (LinkedIn, Google, bezpośrednio…).
- **Raporty → Użytkownik → Dane demograficzne / Technologia** — kraj, miasto, język, urządzenie, przeglądarka.
- **Eksploracje → Eksploracja dowolna** — wymiary *Data + godzina*, *Miasto*, *Źródło* = dokładnie „kiedy i skąd”.
- **Zdarzenia** — `file_download` (pobranie CV, z pomiarem zaawansowanym), `click` (kliknięcia w LinkedIn/GitHub), `generate_lead` (wysłany formularz kontaktowy — dodane w kodzie). Oznacz `generate_lead` jako *Kluczowe zdarzenie*.
- Aplikacja mobilna **Google Analytics** (iOS/Android) — podgląd na telefonie.

**LinkedIn Insight Tag** (opcjonalnie, po dodaniu sekretu) — Campaign Manager → Website demographics:
firmy, branże, stanowiska odwiedzających będących członkami LinkedIn (dane zbiorcze,
pokazywane dopiero powyżej progu ok. 300 osób). Ładuje się tylko po zgodzie
„marketing” w banerze Cookiebot.

**Ograniczenia (RODO):** żadne z tych narzędzi nie pokaże imienia i nazwiska konkretnej
osoby. Odwiedzający, którzy odrzucą cookies, są liczeni tylko w modelowanych danych.

## 3. Lokalnie

```bash
cp modern-portfolio/.env.example modern-portfolio/.env.local
```

Uzupełnij wartości w `.env.local` (plik jest ignorowany przez git).
