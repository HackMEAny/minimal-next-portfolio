---
title: "🍲 Building Slow Simmer: A Zero-Database Full-Stack Supper Club on Next.js 16"
date: "2026-12-25"
description: "How Slow Simmer runs editorial storytelling, online bookings, verified payments, live seat availability, and private media delivery on Next.js 16, Razorpay, and Google Workspace — without a traditional database."
tags: ["NextJS", "Full Stack", "Payments", "Architecture"]
coverImage: "/blogs/slow-simmer/logo.png"
featured: true
---

> **TL;DR:** You don't always need Postgres, an ORM, S3, and a custom admin dashboard to ship a real booking platform.  
> For an intimate 5–6 seat supper club in Kolkata & Bangalore, **Google Workspace handles operations**, **server-side payment verification acts as the source of truth**, and **lightweight native Node APIs** replace bulky SDKs.

**Slow Simmer — The Supper Club** is a production Next.js 16 (App Router) + React 19 application hosting seasonal evenings across Kolkata and Bangalore. This post walks through the high-level architecture, key engineering patterns, and lessons learned — without exposing production internals.

---

## Why Skip a Traditional Database?

Most booking platforms start by provisioning a database, writing migrations, building an admin UI to update event dates, and maintaining auth just so the host can check who paid.

For an intimate supper club hosting **5–6 guests per evening**, the host already works inside Google Workspace every day:

- Updating upcoming dates, pricing, and capacity happens in a spreadsheet.
- Reviewing confirmed guests and dietary preferences happens in a familiar tabular view.
- Publishing new event photography happens by dropping images into a private cloud folder.

Putting a strict Next.js server layer in front of those tools eliminated database hosting, schema migrations, a custom admin dashboard, and heavyweight third-party SDKs — while keeping every credential and business rule off the browser.

---

## High-Level Architecture

```text
Browser (Next.js 16 + React 19 + React Hook Form + Zod)
  │
  ├── Editorial Landing Page (Lenis + GSAP ScrollTrigger + Dark/Light theme)
  ├── Media & Event Data     ──► Server API layer ──► Google Workspace APIs
  │
  └── Booking Pipeline
        1. Guest submits form    ──► Server checks live availability & cutoff
                                 ──► Server computes authoritative order total
        2. Payment Checkout      ──► Hosted payment gateway modal
        3. Async Webhook         ──► Cryptographic signature verification
                                 ──► Idempotent booking persistence
                                 ──► Confirmation email sent & awaited
```

All sensitive credentials live exclusively on the server and never enter the client bundle.

---

## Lightweight Auth Without Heavy SDKs

Instead of installing a massive cloud client library just to talk to a couple of REST endpoints, you can mint short-lived OAuth2 RS256 JWTs directly with Node's built-in `crypto` module and cache access tokens per scope in memory:

```ts
import crypto from "crypto"

function base64url(input: string): string {
  return Buffer.from(input).toString("base64url")
}

function signJwt(payload: Record<string, unknown>, privateKey: string): string {
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }))
  const body = base64url(JSON.stringify(payload))
  const data = `${header}.${body}`
  const sig = crypto.sign("sha256", Buffer.from(data), privateKey)
  return `${data}.${sig.toString("base64url")}`
}
```

Two practical details that make this reliable in serverless hosting:

1. **Normalize escaped newlines** in PEM keys loaded from environment variables before signing.
2. **Cache with an expiry buffer** (e.g., refresh ~60 seconds before expiration) keyed by OAuth scope so read and write tokens stay isolated.

That gives you zero-dependency authentication in a few dozen lines of TypeScript.

---

## Treating a Spreadsheet as an Operations Backend

For low-volume hospitality bookings, a spreadsheet works surprisingly well when you follow a few guardrails:

- **Separate configuration from records:** Keep event schedules/capacity in one tab and confirmed bookings in another.
- **Format timestamps explicitly in the event's timezone** (IST for Kolkata & Bangalore) so hosts never do mental UTC math. Using `Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata", ... })` gives clean ISO-like ordering without pulling in a date library.
- **Enforce idempotency before writing:** Check whether a payment reference has already been recorded so retried callbacks never create duplicate guest entries.

---

## Payment Pipeline Patterns That Matter

With real money involved, a few rules apply regardless of which payment gateway you choose:

### 1. Never Trust Client-Side Amounts or Availability

The browser only submits the selected event and party size. The server re-reads the current price, seat count, and registration cutoff window before creating a payment order — returning `409 Conflict` if the event is full or past the 24-hour preparation cutoff.

### 2. Constant-Time Signature Verification

Always verify payment and webhook signatures with their **respective** secrets (don't mix client checkout secrets with webhook secrets), hash the **exact raw request body** for webhooks, and compare digests with `crypto.timingSafeEqual`:

```ts
import crypto from "crypto"

export function verifyHmac(rawBody: string, signature: string, secret: string): boolean {
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex")
  try {
    const receivedBuf = Buffer.from(signature, "hex")
    const expectedBuf = Buffer.from(expected, "hex")
    if (receivedBuf.length !== expectedBuf.length) return false
    return crypto.timingSafeEqual(receivedBuf, expectedBuf)
  } catch {
    return false
  }
}
```

### 3. Make the Webhook Your Source of Truth

Users can close their browser tab the second a payment succeeds on UPI or card. Relying solely on a browser callback drops bookings. Driving persistence and confirmation emails from the verified server-to-server webhook guarantees bookings are captured reliably.

### 4. Always `await` Side Effects in Serverless Routes

Fire-and-forget promises work fine in local development and silently vanish when a serverless function freezes after returning its HTTP response. Always `await` persistence and email calls before returning.

---

## Keeping Private Media Private

Instead of making an entire cloud storage folder public just to display gallery photos, you can stream image assets through a server-side proxy:

1. Authenticate server-side with a read-only scope.
2. Validate that the requested asset is an allowed media type and actually belongs to the intended gallery folder before streaming.
3. Return appropriate `Cache-Control` headers so repeat views feel instant while the underlying folder stays private.

---

## Zero-SDK Transactional Emails

Confirmation emails don't require a heavy email SDK either. Posting directly to a transactional email provider's REST API via native `fetch` keeps the bundle clean, simplifies upgrades, and lets you template dark/light-aware HTML emails containing the event summary and host contact details.

---

## Editorial Frontend, Validation & Motion

Because a supper club sells atmosphere as much as food, the frontend balances calm typography with crisp motion:

- **Typography:** High-contrast display serif (`Bodoni Moda`, normal & italic) paired with a geometric sans (`Jost`) via `next/font/google` and CSS custom properties.
- **Smooth Scroll + ScrollTrigger Sync:** Driving Lenis from GSAP's ticker with `lagSmoothing(0)` prevents competing animation loops and keeps scroll-linked reveals steady:

```tsx
useEffect(() => {
  gsap.registerPlugin(ScrollTrigger)
  const lenis = new Lenis({ duration: 1.2 })
  lenis.on("scroll", ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  return () => {
    lenis.destroy()
    gsap.ticker.lagSmoothing(1)
  }
}, [])
```

- **Typed Validation:** React Hook Form + Zod handles Indian mobile formats, age constraints, dynamic guest rows, and mandatory Terms acceptance. (One nice Zod v4 detail: prefer `z.coerce.number(...)` for clean TypeScript coercion.)
- **Performance:** The booking flow is lazy-loaded so the editorial hero stays fast on initial load.
- **SEO:** Dynamic metadata, OpenGraph/Twitter tags, `sitemap`, `robots`, and `LocalBusiness` JSON-LD structured data.
- **Testing:** Unit and component tests with Vitest and React Testing Library cover validation rules, timezone cutoff logic, signature verification, email formatting, and interactive booking UI.

---

## Key Takeaways

- **Right-size your backend.** For intimate, low-volume bookings, managed workspace tools plus a thin Next.js server layer beat maintaining a full database and admin panel.
- **Keep pricing, availability, and secrets strictly server-side.**
- **Verify raw webhook bodies in constant time**, and treat webhooks as the source of truth.
- **Prefer built-in Node and Web APIs** (`crypto`, `fetch`, `Intl`) over heavyweight SDKs when you only need a couple of calls.
- **Await serverless side effects** so emails and writes don't get cut off mid-flight.
