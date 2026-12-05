# HairSafe — Site Map (Level 2)

Hierarchical map of every screen, matching `client/src/pages/` 1:1. Each page
displays the exact title below in a bold header. **Back** returns to parent.
Mobile-first single-column layout throughout.

## Screens

| Screen | Route | Reached from | Access | Notes |
| --- | --- | --- | --- | --- |
| Home | `/` | App launch | Everyone | Luxury hero; "My Top 3 Stylists" + saved prefs when logged in as customer |
| Accounts | `/account` | Nav | Guests → forms; Customer → manage info | Customer/Hairstylist login+signup tabs, client-side validation, delete-account flow |
| Hair Quiz | `/quiz` | Home, nav | Everyone (results saved for customers) | 15 questions: hair type, concerns, styling habits — no budget/products |
| Recommendations | `/recommendations` | After quiz, nav | Everyone | Hairstyles + top 3 stylists + top 3 products per care step |
| Find Stylists | `/stylists` | Home, nav, recommendations | Everyone | Top 3 vs. All-within-75-miles toggle; price/location/availability filters |
| Stylist Profile | `/stylists/:id` | Find Stylists | Everyone | License, portfolio (5 photos/spec), services, availability, external Book button, reviews |
| Stylist Profile Editor | `/stylist-dashboard` | Nav | Stylist only | Profile form + rating-monitor status banner (active/warned/locked) |
| Learn | `/learn` | Home, nav | Everyone | Top-20 Q&A accordion + quiz-personalized tips with sources |
| Appointments & Reviews | `/appointments` | Nav | Customer only | Record appointment, 15-min reminder toggle, Google Calendar, review form |

## Text version (Mermaid)

```mermaid
flowchart TD
    HOME["Home<br/><i>everyone</i>"]
    HOME --> STYLISTS["Find Stylists<br/><i>Top 3 / All within 75 mi</i>"]
    HOME --> LEARN["Learn<br/><i>Top-20 Q&A · public</i>"]
    HOME --> QUIZ["Hair Quiz<br/><i>15 questions</i>"]
    HOME --> ACCOUNT["Accounts<br/><i>customer / stylist login+signup</i>"]

    QUIZ -->|submit → results| RECS["Recommendations<br/><i>hairstyles · stylists · products</i>"]
    RECS --> STYLISTS
    STYLISTS -->|View Profile| PROFILE["Stylist Profile<br/><i>license · portfolio · reviews</i>"]
    PROFILE -->|Book ↗| EXTERNAL["Stylist's own booking page<br/><i>external — Linktree/site</i>"]

    ACCOUNT -->|customer logged in| APPTS["Appointments & Reviews<br/><i>record · remind · review</i>"]
    ACCOUNT -->|stylist logged in| EDITOR["Stylist Profile Editor<br/><i>+ rating monitor banner</i>"]

    classDef ext fill:#fff4e5,stroke:#c2410c;
    class EXTERNAL ext;
```

Access rules (Level 2): guests may browse stylists, read the Q&A, and open
booking links. Login is required to save stylists, record appointments, leave
reviews, and manage account data.
