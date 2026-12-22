# Strona Przemysława Dzięgielewskiego

Adres: https://pwdziegielewski.com.pl

## Edycja w przeglądarce

1. Wejdź na https://app.pagescms.org i zaloguj się kontem GitHub.
2. Wybierz to repozytorium i gałąź `main`.
3. Zmień treść i zapisz. Po kilku minutach zmiana jest na stronie.

Repozytorium jest publiczne: każdy może zobaczyć wszystkie pliki, także ukryte tematy i poprzednie wersje.

## Gdzie co jest

| Treść | Plik |
| --- | --- |
| Tematy zajęć | `_tematy/` |
| Przedmioty | `_data/kursy.yml` |
| Materiały do pobrania | `pliki/` |
| Publikacje | `_data/publikacje.yml` |
| Projekty i archiwum | `_data/archiwum.yml` |
| Badania | `_data/badania.yml` |
| O mnie, wstęp, Po godzinach | `_data/strona.yml` |
| Cytaty | `_data/cytaty.yml` |
| Zdjęcia i rysunki | `assets/img/` |

Wygląd: `_layouts/`, `_includes/`, `assets/`. Panel edycji: `.pages.yml`.

## Podgląd na komputerze

```
bundle install
bundle exec jekyll serve
```

Każda zmiana w gałęzi `main` buduje stronę (`.github/workflows/deploy.yml`) i publikuje ją w gałęzi `gh-pages`.
Poprzednia wersja strony (szablon al-folio) jest w historii, ostatni commit `1eeeca4`.
