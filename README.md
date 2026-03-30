# BrandPrompt Studio

BrandPrompt Studio is a lightweight, browser-based prompt generation app tailored for a **Brand Solutions Executive at an advertising agency**.

It helps you capture campaign context once and generate a reusable set of prompts for:
- Strategic idea development
- Creative and ad copy generation
- Client proposal structuring
- Weekly optimization planning

## Features

- **Campaign context form** for client, objective, audience, market, budget, channels, tone, CTA, and constraints.
- **One-click prompt pack generation** with four structured prompt templates.
- **Copy buttons** on each prompt card for fast transfer into ChatGPT or other AI tools.
- **Saved profile system** via localStorage so recurring clients/campaigns can be loaded quickly.
- **Responsive UI** for desktop and mobile usage.

## Getting Started

1. Open `index.html` in your browser.
2. Fill in the campaign context.
3. Click **Generate Prompt Pack**.
4. Use **Copy** to paste prompts into your preferred AI assistant.
5. Optionally click **Save Profile** to store campaign presets for future sessions.

## File Structure

- `index.html` — app layout and forms
- `scripts/app.js` — profile storage + prompt generation logic
- `styles.css` — visual design and responsive styles
- `admin.html` — redirect to `index.html`

No build tools or backend required.
