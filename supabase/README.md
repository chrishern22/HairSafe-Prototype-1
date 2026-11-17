# supabase

- `migrations/` — ordered SQL migrations (`YYYYMMDDHHMMSS_snake_description.sql`)
- `seeds/` — development seed data (sample Chico stylists + top-20 Q&A)

Apply locally with the Supabase CLI:

```bash
supabase start        # local Postgres
supabase db reset     # run migrations + seeds
```
