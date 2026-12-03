# Royal Wedding Website — Client Details Form

**Curated by:** Dhruv • Wedding Invitation (`9996461616`)

A minimal, mobile- and desktop-friendly client intake page that collects wedding website details step-by-step, keeps non-essential fields optional (and unentered fields blank), compiles everything into one formatted template text box, and pushes it into a single-input Google Form.

## Connect Your Single-Input Google Form (1-Minute Setup)

1. Open your Google Form (which has **one Paragraph / Long-answer text question**).
2. Click the **⋮ (three dots)** at the top right → **Get pre-filled link**.
3. Type any test word (like `TEST`) into the single text box, click **Get link**, and click **Copy link**.
4. Paste that copied link into Notepad. It will look like:
   ```text
   https://docs.google.com/forms/d/e/1FAIpQLScExampleFormID/viewform?usp=pp_url&entry.123456789=TEST
   ```
5. From that link, copy two values into `GOOGLE_FORM_CONFIG` at the top of `app.js`:
   - `formActionUrl`: replace `/viewform?...` with `/formResponse`
     → `"https://docs.google.com/forms/d/e/1FAIpQLScExampleFormID/formResponse"`
   - `entryId`: the `entry.XXXXXXXX` parameter
     → `"entry.123456789"`

Once saved, every client submission automatically posts the complete formatted template into that single Google Form entry.

> **Fallback included:** Even before configuring `GOOGLE_FORM_CONFIG`, submitting generates the formatted text with 1-click **Copy**, **Send on WhatsApp to Dhruv (9996461616)**, and **Download `.txt`**.
