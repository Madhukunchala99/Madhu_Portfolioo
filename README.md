# Madhu Portfolio — Reference Edition (2026)

An interactive React + Vite portfolio for Kunchala Venkata Madhu, based on the original four-door portfolio. Existing theme switching, notebook, door opening, journey, certificate, resume downloads and ability-card interaction have been retained.

## Run on Windows

1. Extract the ZIP. Open the extracted **Madhu_Portfolio_Reference_Edition** folder (the folder containing `package.json`) in VS Code.
2. Open its terminal and run:

   ```powershell
   npm install
   npm run dev
   ```

3. Open the URL Vite displays (normally http://localhost:5173). `npm start` also works.

Use Node.js 22 LTS or newer. To verify the folder, run `dir package.json` before installing.

## Production build

```powershell
npm run test
npm run build
npm run preview
```

Deploy using **Vite** on Vercel or Netlify. Build command: `npm run build`; output directory: `dist`. This uses hash-based role navigation, so the project sections do not require backend routing. The original resumes and certificates are included.

## What changed

- Reviewed the live reference at https://madhu-portfolioo.vercel.app/ and restored its original homepage stylesheet, layout, dimensions, spacing, colors, notebook, wooden doors, opening sequence, hanging light, story, certificates and connection section. Onest and EB Garamond are bundled locally so external font network availability does not change the typography.
- Replaced the homepage portrait with the supplied angled portrait and the LinkedIn presentation with the supplied pointing portrait. Background removal uses genuine transparent PNG cutouts, without CSS polygons or rectangular image backgrounds. The skill card uses the full angled portrait with a fit that avoids cutting off the head. The home portrait reveals its original color wherever the cursor moves; touch and keyboard users can reveal color too.
- Notebook titles: AI Engineer, ML Engineer, Data Engineer, Forward Deployed Engineer.
- Doors (left to right), preserving the original door color order and opening animation, with their distinct project browsing experiences:
  - **Data Engineer**: 6 projects, original sticky stacking-scroll cards with alternating image/copy positions and angled frames.
  - **ML Engineer**: 12 projects, horizontal slide viewer with progress, selectable thumbnails, all-projects view, arrow keys and touch swipe.
  - **AI Engineer**: 13 projects, persistent 3D coverflow with selectable adjacent covers, direct project selector and project details.
  - **Forward Deployed Engineer**: 9 projects, animated application gallery, live/GitHub filters and expanding project dossiers.
- 35 unique projects; five deployed ML/AI projects are intentionally also shown in Forward Deployed Engineering as application integration examples. All project banner links prioritize documented live URLs, otherwise specific GitHub repositories. Live projects retain GitHub fallback links.
- Skills and experience include NLP, Transformers, fine-tuning, transfer learning, RAG, LangChain, LangGraph, LangSmith, LLMs, Gemini API, ChromaDB, vector databases, RLHF, FastAPI and React. Role names describe the portfolio focus, not unverified held job titles.
- The thematic project covers are illustrations rather than fabricated screenshots. Existing source-artwork examples are identified.
- The earlier analytics and business resumes remain available in the original resume modal; the Data Engineer and Forward Deployed Engineer PDFs have not been provided and show Coming soon.

## Connect EmailJS to your Gmail

EmailJS is installed and the existing three-step contact wizard calls its browser SDK when valid configuration is provided. **No real message is sent by EmailJS until you create and configure your account.** Without configuration, the final button opens the visitor's email application with the completed enquiry. A failed send retains their message.

1. Open https://www.emailjs.com/ and create your EmailJS account.
2. In **Email Services**, add and authorize your Gmail service. Copy the **Service ID**.
3. In **Email Templates**, create a template. Copy its **Template ID**.
4. In the template editor, set **To Email** to your fixed receiving address (the address in profile.js is `kunchalamadhu824@gmail.com`). Set **From Name** to `{{from_name}}`, **Reply To** to `{{reply_to}}` and **Subject** to `{{subject}}`. Use your EmailJS service's authenticated sender address as the From Email — do not use the visitor's address as the sender.
5. Paste this template body:

   ```text
   New portfolio enquiry

   Name: {{from_name}}
   Email: {{from_email}}
   Enquiry: {{enquiry_type}}
   Area of interest: {{area_of_interest}}

   Message:
   {{message}}
   ```

6. In **Account**, find your **Public Key** (never use a private key in the frontend).
7. In the same folder as `package.json`, run:

   ```powershell
   Copy-Item .env.example .env.local
   notepad .env.local
   ```

   Fill in:

   ```dotenv
   VITE_EMAILJS_SERVICE_ID=service_your_id
   VITE_EMAILJS_TEMPLATE_ID=template_your_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

8. Restart the dev server after changing environment variables. Open **Hire me**, finish all three steps and send a test message. Verify it arrives in your inbox.
9. For deployment, add the same **three VITE_ environment variables** in your hosting project's environment settings and redeploy. If you enable EmailJS domain restrictions, allow your production domain and localhost for testing. Keep the template recipient fixed and enable any available account anti-abuse settings. The public key is intentionally exposed by frontend SDKs; never place private credentials in a Vite variable.

The old Netlify Forms endpoint is no longer used. Netlify remains supported as a hosting platform.

## Edit content later

| File | What it controls |
|---|---|
| `src/data/profile.js` | Profile, email, social links, skills, experience and resumes |
| `src/data/projects.js` | Project titles, descriptions, roles, GitHub URLs, live URLs and covers |
| `public/images/profile-cutout.png and public/images/profile.png` | Home transparent portrait and ability-card portrait |
| `public/images/linkedin-cutout.png` | LinkedIn transparent presentation pose |
| `public/projects/covers/` | Project banner art |
| `src/components/ContactWizard.jsx` | EmailJS integration |
| `src/styles/portfolio-premium.css` | Portrait alignment, notebook label fit, responsive fixes and distinct internal room styling |

A project card always prefers its `live` URL over its `repo` URL. Set `live` to `null` to use GitHub. If a deployed service becomes unavailable (e.g. sleeping hosted API), the visitor can still open the GitHub link. All resume PDFs are unchanged; update the files separately when you revise your resumes.

## Validation

- Install the package from the root of the archive (where package.json is located), then run npm run test and npm run build.
- Content tests check the exact door order, 35 unique project IDs, the expected room counts, destination formats and local assets.
- Browser checks cover the homepage, portrait hover, both images, the four room interactions, mobile overflow, keyboard controls, dark theme, ability card and contact form.
- Deployment URLs are retained from the previous verified portfolio edition. During earlier checks, Reliability360, CampusAI, Coding Mentor and Clothzy returned HTTP 200; CareConnect returned HTTP 502, and delivery/subscription redirects timed out. Availability can change; GitHub alternative links are retained.
- Live EmailJS transmission requires your service/template/public-key configuration and a real inbox test. No real contact email is sent during local browser testing.
