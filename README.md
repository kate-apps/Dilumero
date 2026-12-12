# Dilumero

Selainsovellus, joka julkaistaan Netlifyssä. Ostos (Dilumero Pro) hoidetaan Stripen Managed Payments -palvelulla.

## Rakenne
- `site/` – julkinen sivu (index.html ja kuvakkeet)
- `netlify/functions/` – maksun palvelinosa: `checkout` (avaa Stripen maksusivun), `verify` (tarkistaa maksun), `restore` (palauttaa ostoksen sähköpostilla)
- `netlify.toml` – Netlifyn asetukset

## Netlifyn ympäristömuuttujat
- `STRIPE_SECRET_KEY` – Stripen salainen avain (sk_live_… tai testiin sk_test_…). Pidä salassa, älä lisää tähän tietovarastoon.
- `STRIPE_PRICE_ID` – vapaaehtoinen. Jos puuttuu, hinta haetaan Stripestä tuotteen nimellä "Dilumero Pro".
- `SALES_OPEN` – myynnin pääkatkaisija. Kun arvo on `true`, ostopainike näkyy ja maksut toimivat. Muuten sovelluksessa lukee "Tulossa pian".
