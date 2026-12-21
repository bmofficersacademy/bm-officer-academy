# Unpublished Reusable Page Templates

These templates are intentionally **excluded** from `dist/`, `sitemap.xml`, and public navigation until **BM Officers Academy** provides written verification and approval for each corresponding dataset.

| Template File | Activate When Client Confirms |
| --- | --- |
| `directors-message.html` | Director/founder name, designation, approved message and portrait rights |
| `faculty.html` | Verified faculty names, subjects, qualifications and portrait consent |
| `results.html` | Verified student selection records, exam cycles and guardian/student consent |
| `fee-structure.html` | Official tuition/course fee tables, instalment options and effective session |
| `upcoming-batches.html` | Confirmed batch start dates, timings, cities and seat counts |
| `hostel-and-mess.html` | Only if residential hostel/mess facilities are actually offered |
| `scholarship.html` | Only if a scholarship test/programme and official criteria exist |
| `online-coaching.html` | Only if live/recorded online coaching or LMS is offered |
| `study-materials.html` | Only when verified original PDFs/notes/brochures are supplied |
| `course-expansion-template.html` | Reusable template for optional future courses (SSB standalone, AFCAT, Agniveer, RIMC, Army/Navy/Air Force recruitment, NDA Foundation/Pre-Foundation) |

To publish a template, populate the matching file in `data/`, register the route inside `scripts/build.mjs`, rebuild (`npm run build`), and verify with `npm run validate`.
