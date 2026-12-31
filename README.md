# Portfolio of M. Alif Rinaldi

Personal site built with Next.js (App Router) and plain CSS.

## Run locally

    npm install
    npm run dev

Open http://localhost:3000.

## Features

- Switch the order and pitch between security and web development roles.
- Simplified link checker that runs in the browser. Nothing is sent.
- SSH log demo that flags repeated failed logins.
- Searchable, filterable project list.

## Security

Response headers are set in `next.config.mjs`, including a Content Security Policy.
The policy still allows inline scripts, which Next.js needs for a static page without nonces.

## CV

Put the file at `public/cv.pdf`, then rebuild. The download buttons appear only when it exists.
