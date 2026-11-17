# HairSafe — Site Map

Hierarchical map of every screen. **Back** returns to the parent. Mobile-first single-column layout throughout.

## Screens

| Screen | Route | Reached from | Notes |
| --- | --- | --- | --- |
| Home | `/` | App launch | Feature links; no login needed to browse |
| Hair Quiz | `/quiz` | Home, nav | US-01 — hair type + issues → recommendations |
| Find Stylists | `/stylists?priceTier=&location=&available=` | Home, nav, quiz results | US-02/US-03 — ranked directory + filters |
| Stylist Profile | `/stylists/:id` | Find Stylists | Services, prices, specialties, reviews; "Book" button |
| External Booking | stylist's `booking_url` | Stylist Profile | US-05 — new tab; payment on stylist's platform |
| Learn | `/learn` | Home, nav | US-04 — top-20 Q&A + quiz-based tips |
| My Appointments | `/appointments` | Nav (customer) | US-06/US-07 — tracking, calendar sync, reminder |
| Leave a Review | `/reviews/new?appointmentId=` | Appointments (completed) | US-10 — stars, text, optional photos |
| My Information | `/account` | Nav (logged in) | US-08 — view/update/delete personal data |
| Stylist Dashboard | `/stylist/dashboard` | Nav (stylist) | US-09 — profile editor + booking link |
| Log in | `/login` | Nav | Customer or stylist account |
| Register | `/register` | Login | Role select: customer / hairstylist |

## Text version (Mermaid)

```mermaid
flowchart TD
    HOME["Home<br/><i>no login needed to browse</i>"]
    HOME --> QUIZ["Hair Quiz<br/><i>US-01</i>"]
    HOME --> STYLISTS["Find Stylists<br/><i>US-02 · US-03</i>"]
    HOME --> LEARN["Learn / Q&A<br/><i>US-04</i>"]
    HOME --> LOGIN["Login / Register<br/><i>US-07 · US-09</i>"]

    QUIZ -->|recommendations| STYLISTS
    STYLISTS -->|tap card| PROFILE["Stylist Profile"]
    PROFILE -->|Book| EXTERNAL["Stylist's Booking Site<br/><i>external · US-05 · new tab</i>"]
    PROFILE --> REVIEWS_VIEW["Reviews<br/><i>US-10</i>"]

    LOGIN --> APPTS["My Appointments<br/><i>US-06 · US-07</i>"]
    APPTS -->|completed appt| REVIEW_NEW["Leave a Review<br/><i>US-10</i>"]
    APPTS --> GCAL["Google Calendar + 15-min reminder<br/><i>US-06</i>"]

    LOGIN --> ACCOUNT["My Information<br/><i>US-08</i>"]
    LOGIN --> DASH["Stylist Dashboard<br/><i>stylist role · US-09</i>"]

    classDef ext fill:#fff4e5,stroke:#c2410c;
    class EXTERNAL,GCAL ext;
```
