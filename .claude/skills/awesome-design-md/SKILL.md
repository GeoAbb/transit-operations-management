---
name: awesome-design-md
description: Fetch a ready-made DESIGN.md (colors, typography, spacing, components) modelled on a well-known site from VoltAgent/awesome-design-md. Use when the user asks for UI that looks like a named brand or site, or wants to pick a DESIGN.md for this project.
---

# Awesome DESIGN.md

1. Pick a name from the list below. If the user has not named a style, suggest two or three that suit the page and ask.
2. Fetch it, replacing `<name>`, to a temporary location:

   ```bash
   curl -fsSL https://raw.githubusercontent.com/VoltAgent/awesome-design-md/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/<name>/DESIGN.md
   ```

3. Read it as design reference and apply its tokens and rules to the UI. Do not copy the brand's logos, name or proprietary fonts.
4. Save it as `DESIGN.md` in the project root only if the user wants that style for the whole project. Ask before replacing an existing one.

The URL is pinned to a commit. To update, change the commit and refresh this list.

## Available names

1win, airbnb, airtable, algolia, aljazeera, anthropic, apple, arc, basecamp, binance, bitbucket, bmw, bmw-m, bugatti, cal, character, chase, circleci, claude, clay, clickhouse, cohere, coinbase, composio, cursor, databricks, deepseek, dell-1996, deloitte, dji, docker, dribbble, elevenlabs, expo, ferrari, figma, framer, gamma, gemini, ghost, gitbook, github, gitlab, hashicorp, hp, huggingface, ibm, intercom, jenkins, jobright, kraken, lamborghini, langchain, linear.app, loom, lovable, mastercard, mckinsey, mercury, meta, midjourney, minimax, mintlify, miro, mistral.ai, mixpanel, monday, mongodb, mydealz, nerdwallet, netlify, nike, nintendo-2001, notion, nuxt, nvidia, ollama, openai, opencode.ai, oracle, oura, palantir, paypal, perplexity, pinterest, planetscale, playstation, posthog, prisma, ramp, raycast, renault, replicate, replit, resend, retool, revolut, runwayml, sanity, sap, sentry, shopify, sketch, slack, snowflake, spacex, spotify, squareup, starbucks, storybook, stripe, suno, supabase, superhuman, svelte, tailwindcss, tesla, theverge, threads, todoist, together.ai, uber, v0, vercel, vite, vodafone, voltagent, warp, webflow, wired, wise, x.ai, ysl, zapier
