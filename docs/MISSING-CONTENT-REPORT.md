# Missing Client Information & Unpublished Templates Report

**Date:** 21 December 2026  
**Project:** BM Officers Academy — Complete Multi-Page Upgrade

To protect credibility and strictly follow content-preservation rules, **zero** unverified claims, competitor data, invented statistics, fake student selections, or unapproved policies were published.

## 1. Information Required From Client

| Item | Current Handling | Action Needed From Client |
| --- | --- | --- |
| **Production Domain** | Placeholder `https://bmofficersacademy.example` | Confirm final domain (e.g. `bmofficersacademy.com`), then update `data/academy.json` & `config/site.config.js`. |
| **Branch Addresses & Hours** | Omitted publicly | Confirm exact street address(es), active cities (legacy flyers referenced Dehradun and Bareilly under a previous name), visiting hours and Google Map link. |
| **Director / Founder Message** | Template ready (`templates/unpublished/directors-message.html`) | Supply confirmed name, designation, approved message and portrait rights. |
| **Faculty & Mentors** | Stub (`data/faculty.json`, `published: false`) | Supply verified names, subjects, qualifications and portrait consent. |
| **Student Results & Selections** | Stub (`data/results.json`, `published: false`) | Supply verified selection records, exam cycles and written consent (guardian consent for minors). |
| **Fee Structure** | Stub (`data/fees.json`, `published: false`) | Supply approved tuition/program fee tables, taxes and instalment rules. |
| **Upcoming Batch Dates** | Stub (`data/batches.json`, `published: false`) | Supply confirmed future start dates & timings. *(Legacy 7 December 2026 batch excluded because the date has passed.)* |
| **Hostel & Mess** | Unpublished template ready | Confirm in writing whether residential hostel/mess facilities are actually offered before publishing. |
| **Scholarships** | Unpublished template ready | Confirm whether an official scholarship scheme exists, plus criteria and rules. |
| **Online Coaching / LMS** | Unpublished template ready | Confirm whether live/recorded online coaching or mobile app is offered. |
| **Additional Courses** | Unpublished reusable course template | Confirm whether standalone SSB, AFCAT, Agniveer, RIMC, Army/Navy/Air Force recruitment, or NDA Foundation/Pre-Foundation are offered. |
| **Testimonials & Reviews** | Stub (`data/testimonials.json`, `published: false`) | Provide genuine family/student testimonials with written permission. |
| **Brochures & Study PDFs** | Unpublished template ready | Provide genuine approved PDF brochures or notes to place in `assets/documents/`. |
| **Official Logo & Social Handles** | Current SVG emblem retained; social links omitted | Approve final vector logo and provide active Facebook/Instagram/YouTube/LinkedIn URLs. |
| **Media Release Rights** | Archive photos & `training.mp4` reused with consent note | Obtain written participant permissions (including parent/guardian consent for minors) and clear third-party venue signage before public release. |
| **Legal Policies** | Draft pages built at `/legal/*` (`noindex`) | Have legal counsel / management review and approve Privacy Policy, Terms & Conditions and Refund Policy. |
| **Server-Side Form Backend** | WhatsApp draft handoff active (zero fake submit) | Optional: supply Formspree / serverless API endpoint in `config/site.config.js` if email/CRM storage is desired. |

## 2. Unpublished Templates Prepared (Excluded From `dist/`)

Located in `templates/unpublished/`:
1. `directors-message.html`
2. `faculty.html`
3. `results.html`
4. `fee-structure.html`
5. `upcoming-batches.html`
6. `hostel-and-mess.html`
7. `scholarship.html`
8. `online-coaching.html`
9. `study-materials.html`
10. `course-expansion-template.html`
