# Database Models

SQLite tables are created automatically at startup via `config/db.js` using the schema below:

- **users**: stores account information, hashed passwords, and employment metadata.
- **leads**: captures new lead records, assignment, stage, and payment details.
- **call_attempts**: tracks each call made to a lead, including outcome, notes, and operator.

Adjust `config/db.js` if you need to extend the schema or add migrations.
