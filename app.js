/**
 * ============================================================================
 * GOOGLE FORM CONFIGURATION (Single-Entry Textbox Integration)
 * ============================================================================
 * 1. Replace `formActionUrl` with your Google Form's `/formResponse` URL:
 *    e.g. "https://docs.google.com/forms/d/e/1FAIpQLSc.../formResponse"
 * 2. Replace `entryId` with the single paragraph/text input's `entry.XXXXXXXX` ID:
 *    e.g. "entry.123456789"
 *
 * See README.md for 30-second instructions on finding these two values.
 */
const GOOGLE_FORM_CONFIG = {
  formActionUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLScIQv-f_YKGGnXx8TxwnZ-aDth79atObv9Cae6vhD49ZjsTlg/formResponse",
  entryId: "entry.1604734942",
};

const DHRUV_WHATSAPP_NUMBER = "919996461616";
const DRAFT_STORAGE_KEY = "dhruv_royal_wedding_form_draft_v2";

const DEFAULT_EVENT_HINTS = [
  "Haldi Ceremony",
  "Wedding / Reception",
];

const EXTRA_EVENT_HINTS = [
  "Mehendi Ceremony",
  "Sangeet & Musical Night",
  "Engagement / Ring Ceremony",
  "Reception",
];

const REQUIRED_FIELDS = [
  { id: "brideFullName", label: "Bride's Full Name", step: 1 },
  { id: "groomFullName", label: "Groom's Full Name", step: 1 },
  { id: "contact1Name", label: "Contact 1 (Main Host) Name", step: 5 },
  { id: "contact1No", label: "Contact 1 Number", step: 5 },
];

const state = {
  currentStep: 0,
  viewAll: false,
  events: DEFAULT_EVENT_HINTS.map((hint, index) => ({
    id: index + 1,
    hint,
    name: "",
    dateDay: "",
    time: "",
    venue: "",
    maps: "",
    dressCode: "",
  })),
  nextEventId: DEFAULT_EVENT_HINTS.length + 1,
};

const form = document.getElementById("weddingForm");
const stepPanels = Array.from(document.querySelectorAll("[data-step-panel]"));
const stepPills = Array.from(document.querySelectorAll(".step-pill"));
const progressFill = document.getElementById("progressFill");
const stepStatusText = document.getElementById("stepStatusText");
const draftStatusText = document.getElementById("draftStatusText");
const liveCoupleBanner = document.getElementById("liveCoupleBanner");
const reviewSummaryGrid = document.getElementById("reviewSummaryGrid");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const toggleViewBtn = document.getElementById("toggleViewBtn");
const clearDraftBtn = document.getElementById("clearDraftBtn");
const eventsContainer = document.getElementById("eventsContainer");
const addEventBtn = document.getElementById("addEventBtn");
const formError = document.getElementById("formError");
const togglePreviewBtn = document.getElementById("togglePreviewBtn");
const previewBoxWrap = document.getElementById("previewBoxWrap");
const compiledSummaryBox = document.getElementById("compiledSummaryBox");

const confirmationCard = document.getElementById("confirmationCard");
const confirmTitle = document.getElementById("confirmTitle");
const confirmMessage = document.getElementById("confirmMessage");
const submittedPreviewPre = document.getElementById("submittedPreviewPre");
const copySummaryBtn = document.getElementById("copySummaryBtn");
const whatsappDhruvBtn = document.getElementById("whatsappDhruvBtn");
const downloadTxtBtn = document.getElementById("downloadTxtBtn");
const editAgainBtn = document.getElementById("editAgainBtn");
const newEntryBtn = document.getElementById("newEntryBtn");

function val(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

function radioVal(name) {
  const checked = form.querySelector(`input[name="${name}"]:checked`);
  return checked ? checked.value.trim() : "";
}

function formatLine(label, value, padWidth = 31) {
  const safeValue = value ? String(value).trim() : "";
  const padded = label.padEnd(padWidth, " ");
  return safeValue ? `${padded}${safeValue}` : label;
}

function formatParentPair(mother, father) {
  if (!mother && !father) return "";
  if (mother && father) return `Smt. ${mother} & Shri ${father}`;
  if (mother) return `Smt. ${mother}`;
  return `Shri ${father}`;
}

function formatPrefixedName(prefix, name) {
  return name ? `${prefix} ${name}` : "";
}

function formatContact(name, number) {
  if (!name && !number) return "";
  return `Name: ${name || ""} | No: ${number || ""}`;
}

function formatWhatsapp(number) {
  if (!number) return "";
  if (number.startsWith("+")) return number;
  return `+91 ${number}`;
}

/**
 * Compiles all user-entered fields into a single formatted plain-text document.
 * Any field not entered by the user is kept completely blank.
 */
function buildFormattedTemplate() {
  const dividerEq = "=".repeat(80);
  const dividerDash = "-".repeat(80);

  const lines = [
    dividerEq,
    "                    ROYAL WEDDING WEBSITE - CLIENT DETAILS FORM",
    dividerEq,
    "",
    "1. BASIC WEBSITE PREFERENCES",
    dividerDash,
    formatLine("Name Order on Card:", val("nameOrder")),
    formatLine("Hosting Side (Main Host):", radioVal("hostingSide")),
    formatLine("Languages Needed:", radioVal("languagesNeeded")),
    formatLine("Include RSVP Form Section?:", radioVal("includeRsvp")),
    formatLine("Include Sweet Request (Kids)?:", radioVal("includeSweetRequest")),
    formatLine("Custom Website Link Name:", val("customLinkName")),
    "",
    "2. COUPLE INFORMATION",
    dividerDash,
    formatLine("Bride's Full Name:", val("brideFullName")),
    formatLine("Groom's Full Name:", val("groomFullName")),
    formatLine("Couple's Monogram Initials:", val("monogramInitials")),
    formatLine("Wedding Hashtag (Optional):", val("weddingHashtag")),
    formatLine("Wedding City & State:", val("weddingCityState")),
    "",
    "3. DEVOTIONAL & FORMAL INVITATION CARD DETAILS",
    dividerDash,
    formatLine("Preferred Devotional Blessing:", val("devotionalBlessing")),
    formatLine("Include Heavenly Blessings of Grandparents?:", radioVal("includeGrandparents")),
    formatLine("- Bride's Grandparents:", formatParentPair(val("brideGrandmother"), val("brideGrandfather"))),
    formatLine("- Groom's Grandparents:", formatParentPair(val("groomGrandmother"), val("groomGrandfather"))),
    "",
    formatLine("Host Parents Name (Inviter):", formatParentPair(val("hostMother"), val("hostFather"))),
    formatLine("Invitation Line Preference:", val("invitationLine")),
    "",
    "Bride's Parents & Hometown:",
    formatLine("- Mother's Name:", formatPrefixedName("Smt.", val("brideMother"))),
    formatLine("- Father's Name:", formatPrefixedName("Shri", val("brideFather"))),
    formatLine("- Hometown / City:", val("brideHometown")),
    "",
    "Groom's Parents & Hometown:",
    formatLine("- Mother's Name:", formatPrefixedName("Smt.", val("groomMother"))),
    formatLine("- Father's Name:", formatPrefixedName("Shri", val("groomFather"))),
    formatLine("- Hometown / City:", val("groomHometown")),
    "",
    "4. MAIN WEDDING / RECEPTION DATE, TIMINGS & VENUE",
    dividerDash,
    formatLine("Day & Date:", val("mainDayDate")),
    formatLine("Countdown Target Time:", val("countdownTargetTime")),
    "",
    "Timings to Display:",
    formatLine("- Event 1 Timing:", val("timing1")),
    formatLine("- Event 2 Timing:", val("timing2")),
    formatLine("- Event 3 Timing:", val("timing3")),
    "",
    formatLine("Main Venue Name:", val("mainVenueName")),
    formatLine("Main Venue Full Address:", val("mainVenueAddress").replace(/\s*\n\s*/g, ", ")),
    formatLine("Main Venue Google Maps Link:", val("mainVenueMaps")),
    "",
    "5. EVENT ITINERARY",
    dividerDash,
  ];

  state.events.forEach((ev, index) => {
    const num = index + 1;
    const evName = ev.name.trim();
    lines.push(evName ? `EVENT ${num}: ${evName}` : `EVENT ${num}:`);
    lines.push(formatLine("- Date & Day:", ev.dateDay));
    lines.push(formatLine("- Time:", ev.time));
    lines.push(formatLine("- Venue Name & Address:", ev.venue.replace(/\s*\n\s*/g, ", ")));
    lines.push(formatLine("- Google Maps Link:", ev.maps));
    lines.push(formatLine("- Dress Code / Theme Colors:", ev.dressCode));
    lines.push("");
  });

  lines.push(
    "6. FAMILY HONOR ROLLS (FOOTER SECTIONS)",
    dividerDash,
    formatLine("Warm Welcome (Swagatatur):", val("warmWelcome").replace(/\s*\n\s*/g, ", ")),
    formatLine("Samdhi Pariwar (In-laws):", val("samdhiPariwar")),
    formatLine("Maternal Blessings (Nanera):", val("maternalBlessings")),
    formatLine("Sweet Request (Bal Manuhar):", val("sweetRequest")),
    formatLine("Special Request & Hospitality:", val("specialRequest")),
    "",
    formatLine("Contact 1 (Main Host):", formatContact(val("contact1Name"), val("contact1No"))),
    formatLine("Contact 2 (Co-Host):", formatContact(val("contact2Name"), val("contact2No"))),
    formatLine("WhatsApp Number for RSVPs:", formatWhatsapp(val("whatsappRsvp"))),
    "",
    "7. MUSIC & CUSTOM QUOTE",
    dividerDash,
    formatLine("Background Song Name / Audio:", val("backgroundSong")),
    formatLine("Exact Start Time (mm:ss):", val("songStartTime")),
    formatLine("Moments Section Quote:", val("momentsQuote").replace(/\s*\n\s*/g, " ")),
    dividerEq
  );

  return lines.join("\n");
}

function syncPreviewBox() {
  if (compiledSummaryBox) {
    compiledSummaryBox.value = buildFormattedTemplate();
  }
}

function renderEvents() {
  eventsContainer.innerHTML = "";
  if (state.events.length === 0) {
    eventsContainer.innerHTML = `
      <div class="events-empty">
        <p>No ceremonies added yet. Click <strong>+ Add Another Event</strong> below if you'd like to add events.</p>
      </div>
    `;
    return;
  }

  state.events.forEach((ev, idx) => {
    const card = document.createElement("div");
    card.className = "event-card";
    card.dataset.eventId = String(ev.id);

    const hintText = ev.hint || "Ceremony / Function";
    card.innerHTML = `
      <div class="event-card-head">
        <span class="event-badge">Event ${idx + 1}</span>
        <button type="button" class="remove-event-btn" data-remove-event="${ev.id}" aria-label="Remove Event ${idx + 1}">
          &times; Remove Event
        </button>
      </div>
      <div class="field-group">
        <label>Event Name <span class="opt">Optional</span></label>
        <div class="chip-row">
          <button type="button" class="chip" data-event-preset="${ev.id}" data-preset-value="${escapeHtml(hintText)}">Use: ${escapeHtml(hintText)}</button>
        </div>
        <input type="text" data-event-field="name" placeholder="e.g., ${escapeHtml(hintText)}" value="${escapeHtml(ev.name)}" />
      </div>
      <div class="field-grid two-col">
        <div class="field-group">
          <label>Date &amp; Day <span class="opt">Optional</span></label>
          <input type="text" data-event-field="dateDay" placeholder="e.g., Thursday, 10th Dec 2026" value="${escapeHtml(ev.dateDay)}" />
        </div>
        <div class="field-group">
          <label>Time <span class="opt">Optional</span></label>
          <input type="text" data-event-field="time" placeholder="e.g., 11:00 AM onwards" value="${escapeHtml(ev.time)}" />
        </div>
      </div>
      <div class="field-group">
        <label>Venue Name &amp; Address <span class="opt">Optional</span></label>
        <input type="text" data-event-field="venue" placeholder="Venue name &amp; location" value="${escapeHtml(ev.venue)}" />
      </div>
      <div class="field-grid two-col">
        <div class="field-group">
          <label>Google Maps Link <span class="opt">Optional</span></label>
          <input type="url" data-event-field="maps" placeholder="https://maps.app.goo.gl/..." value="${escapeHtml(ev.maps)}" />
        </div>
        <div class="field-group">
          <label>Dress Code / Theme Colors <span class="opt">Optional</span></label>
          <input type="text" data-event-field="dressCode" placeholder="e.g., Shades of Yellow / Festive Attire" value="${escapeHtml(ev.dressCode)}" />
        </div>
      </div>
    `;

    eventsContainer.appendChild(card);
  });
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function goToStep(stepIndex, shouldScroll = true) {
  const total = stepPanels.length;
  state.currentStep = Math.max(0, Math.min(stepIndex, total - 1));

  stepPanels.forEach((panel, idx) => {
    panel.classList.toggle("is-active", idx === state.currentStep);
  });

  stepPills.forEach((pill, idx) => {
    pill.classList.toggle("is-active", idx === state.currentStep);
    if (idx < state.currentStep) {
      pill.classList.add("is-visited");
    }
  });

  const activePill = stepPills[state.currentStep];
  if (activePill && activePill.scrollIntoView) {
    activePill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  const percent = ((state.currentStep + 1) / total) * 100;
  progressFill.style.width = `${percent}%`;
  if (stepStatusText) {
    stepStatusText.textContent = `Step ${state.currentStep + 1} of ${total}`;
  }

  updateActionButtons();
  syncLiveUI();
  syncPreviewBox();

  if (shouldScroll) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function updateActionButtons() {
  const isFirst = state.currentStep === 0;
  const isLast = state.currentStep === stepPanels.length - 1;
  const canSubmit = state.viewAll || isLast;

  if (state.viewAll) {
    prevBtn.hidden = true;
    nextBtn.hidden = true;
  } else {
    prevBtn.hidden = isFirst;
    nextBtn.hidden = isLast;
  }

  submitBtn.hidden = !canSubmit;
  submitBtn.disabled = !canSubmit;
}

function toggleViewMode() {
  state.viewAll = !state.viewAll;
  document.body.classList.toggle("view-all", state.viewAll);
  toggleViewBtn.setAttribute("aria-pressed", String(state.viewAll));
  toggleViewBtn.textContent = state.viewAll ? "Step-by-Step View" : "Show All Sections";
  updateActionButtons();
  syncLiveUI();
  syncPreviewBox();
}

function showError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

function clearError() {
  formError.hidden = true;
  formError.textContent = "";
  form.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
}

function validateStepRange(maxStepIndex, actionLabel = "continuing") {
  clearError();
  const missing = REQUIRED_FIELDS.filter((field) => {
    if (field.step > maxStepIndex) return false;
    const input = document.getElementById(field.id);
    return !input || !input.value.trim();
  });

  if (missing.length === 0) {
    return true;
  }

  const first = missing[0];
  if (!state.viewAll && state.currentStep !== first.step) {
    goToStep(first.step, false);
  }

  missing
    .filter((item) => item.step === first.step)
    .forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) el.classList.add("is-invalid");
    });

  const firstInput = document.getElementById(first.id);
  if (firstInput) {
    firstInput.focus({ preventScroll: false });
    firstInput.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  const missingNames = missing
    .filter((item) => item.step === first.step)
    .map((item) => item.label)
    .join(" and ");
  showError(`Please enter ${missingNames} before ${actionLabel}.`);
  return false;
}

function validateRequiredFields() {
  return validateStepRange(stepPanels.length - 1, "submitting");
}

function tryGoToStep(targetIndex) {
  const clamped = Math.max(0, Math.min(targetIndex, stepPanels.length - 1));
  if (clamped > state.currentStep && !validateStepRange(clamped - 1, "moving to the next step")) {
    return false;
  }
  clearError();
  goToStep(clamped);
  return true;
}

function saveDraft() {
  try {
    const fields = {};
    const elements = form.querySelectorAll("input, textarea");
    elements.forEach((el) => {
      if (!el.name) return;
      if (el.type === "radio") {
        if (el.checked) fields[el.name] = el.value;
      } else {
        fields[el.name] = el.value;
      }
    });
    localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({
        fields,
        events: state.events,
        nextEventId: state.nextEventId,
      })
    );
    if (draftStatusText) {
      draftStatusText.textContent = "Draft saved";
    }
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && saved.fields) {
      Object.entries(saved.fields).forEach(([name, value]) => {
        const radios = form.querySelectorAll(`input[type="radio"][name="${name}"]`);
        if (radios.length) {
          radios.forEach((r) => {
            r.checked = r.value === value;
          });
        } else {
          const input = form.elements.namedItem(name);
          if (input && "value" in input) {
            input.value = value;
          }
        }
      });
    }
    if (saved && Array.isArray(saved.events) && saved.events.length > 0) {
      state.events = saved.events;
      state.nextEventId = saved.nextEventId || saved.events.length + 1;
    }
  } catch {
    // Ignore malformed saved drafts
  }
}

function syncLiveUI() {
  const bride = val("brideFullName");
  const groom = val("groomFullName");
  const order = val("nameOrder");

  if (liveCoupleBanner) {
    const displayNames =
      order ||
      (bride && groom
        ? `${bride.split(/\s+/)[0]} & ${groom.split(/\s+/)[0]}`
        : bride || groom);
    if (displayNames) {
      liveCoupleBanner.textContent = `Preparing invitation for ${displayNames}`;
      liveCoupleBanner.hidden = false;
    } else {
      liveCoupleBanner.hidden = true;
    }
  }

  if (reviewSummaryGrid) {
    const coupleReady = Boolean(bride && groom);
    const contactReady = Boolean(val("contact1Name") && val("contact1No"));
    const mainDate = val("mainDayDate");
    const filledEvents = state.events.filter(
      (ev) => ev.name.trim() || ev.dateDay.trim() || ev.time.trim() || ev.venue.trim()
    ).length;

    const items = [
      {
        label: "Couple Names",
        value: coupleReady ? `${bride} & ${groom}` : "Required (Step 2)",
        missing: !coupleReady,
      },
      {
        label: "Main Date",
        value: mainDate || "Not entered",
        missing: false,
      },
      {
        label: "Events Added",
        value: `${filledEvents} of ${state.events.length} filled`,
        missing: false,
      },
      {
        label: "Main Contact",
        value: contactReady ? `${val("contact1Name")} (${val("contact1No")})` : "Required (Step 6)",
        missing: !contactReady,
      },
    ];

    reviewSummaryGrid.innerHTML = items
      .map(
        (item) => `
        <div class="review-item">
          <span class="review-item-label">${escapeHtml(item.label)}</span>
          <span class="review-item-value ${item.missing ? "is-missing" : ""}">${escapeHtml(item.value)}</span>
        </div>`
      )
      .join("");
  }
}

function syncConditionalSections() {
  const grandparentsBox = document.getElementById("grandparentsBox");
  if (grandparentsBox) {
    grandparentsBox.hidden = radioVal("includeGrandparents") !== "Yes";
  }
}

function resetAll() {
  form.reset();
  state.events = DEFAULT_EVENT_HINTS.map((hint, index) => ({
    id: index + 1,
    hint,
    name: "",
    dateDay: "",
    time: "",
    venue: "",
    maps: "",
    dressCode: "",
  }));
  state.nextEventId = DEFAULT_EVENT_HINTS.length + 1;
  renderEvents();
  syncConditionalSections();
  clearError();
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore
  }
  goToStep(0);
}

function isGoogleFormConfigured() {
  return (
    Boolean(GOOGLE_FORM_CONFIG.formActionUrl) &&
    Boolean(GOOGLE_FORM_CONFIG.entryId) &&
    GOOGLE_FORM_CONFIG.formActionUrl.includes("docs.google.com/forms")
  );
}

async function submitToGoogleForm(compiledText) {
  const payload = new URLSearchParams();
  payload.append(GOOGLE_FORM_CONFIG.entryId, compiledText);

  await fetch(GOOGLE_FORM_CONFIG.formActionUrl, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
    },
    body: payload.toString(),
  });
}

function showConfirmation(compiledText, pushedToGoogleForm) {
  form.hidden = true;
  document.querySelector(".stepper-nav").hidden = true;
  confirmationCard.hidden = false;
  submittedPreviewPre.textContent = compiledText;

  if (pushedToGoogleForm) {
    confirmTitle.textContent = "Wedding Details Submitted";
    confirmMessage.textContent =
      "Thank you! Your wedding details have been submitted to our form. Dhruv will review and start crafting your invitation website.";
  } else {
    confirmTitle.textContent = "Formatted Details Ready";
    confirmMessage.textContent =
      "Your details are formatted into the single-entry template below. Copy or send them directly on WhatsApp to Dhruv (9996461616).";
  }

  const coupleHint = val("nameOrder") || `${val("brideFullName")} & ${val("groomFullName")}`;
  const waMessage = `Namaste Dhruv, here are the wedding website details for ${coupleHint}:\n\n${compiledText}`;
  whatsappDhruvBtn.href = `https://wa.me/${DHRUV_WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Event Listeners
prevBtn.addEventListener("click", () => tryGoToStep(state.currentStep - 1));
nextBtn.addEventListener("click", () => tryGoToStep(state.currentStep + 1));

stepPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const idx = Number(pill.dataset.step);
    tryGoToStep(idx);
  });
});

toggleViewBtn.addEventListener("click", toggleViewMode);

togglePreviewBtn.addEventListener("click", () => {
  const willShow = previewBoxWrap.hidden;
  previewBoxWrap.hidden = !willShow;
  togglePreviewBtn.textContent = willShow ? "Hide Preview" : "Preview Text";
  if (willShow) syncPreviewBox();
});

clearDraftBtn.addEventListener("click", () => {
  if (window.confirm("Clear all entered details and start fresh?")) {
    resetAll();
  }
});

addEventBtn.addEventListener("click", () => {
  const hint =
    EXTRA_EVENT_HINTS[Math.max(0, state.events.length - DEFAULT_EVENT_HINTS.length) % EXTRA_EVENT_HINTS.length];
  state.events.push({
    id: state.nextEventId++,
    hint,
    name: "",
    dateDay: "",
    time: "",
    venue: "",
    maps: "",
    dressCode: "",
  });
  renderEvents();
  saveDraft();
  syncLiveUI();
  syncPreviewBox();
});

eventsContainer.addEventListener("input", (event) => {
  const target = event.target;
  const card = target.closest(".event-card");
  if (!card) return;
  const id = Number(card.dataset.eventId);
  const field = target.dataset.eventField;
  const item = state.events.find((e) => e.id === id);
  if (item && field) {
    item[field] = target.value;
    saveDraft();
    syncLiveUI();
    syncPreviewBox();
  }
});

eventsContainer.addEventListener("click", (event) => {
  const removeBtn = event.target.closest("[data-remove-event]");
  if (removeBtn) {
    const id = Number(removeBtn.dataset.removeEvent);
    state.events = state.events.filter((e) => e.id !== id);
    renderEvents();
    saveDraft();
    syncLiveUI();
    syncPreviewBox();
    return;
  }

  const presetBtn = event.target.closest("[data-event-preset]");
  if (presetBtn) {
    const id = Number(presetBtn.dataset.eventPreset);
    const presetVal = presetBtn.dataset.presetValue || "";
    const item = state.events.find((e) => e.id === id);
    if (item) {
      item.name = presetVal;
      const card = presetBtn.closest(".event-card");
      const nameInput = card.querySelector('[data-event-field="name"]');
      if (nameInput) nameInput.value = presetVal;
      saveDraft();
      syncLiveUI();
      syncPreviewBox();
    }
  }
});

// Quick-fill chips & Name Order helper
form.addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;

  const fillRow = chip.closest("[data-fill-target]");
  if (fillRow) {
    const targetInput = document.getElementById(fillRow.dataset.fillTarget);
    if (targetInput) {
      targetInput.value = chip.dataset.value || "";
      saveDraft();
      syncLiveUI();
      syncPreviewBox();
    }
    return;
  }

  const swapRow = chip.closest('[data-mode="swap-names"]');
  if (swapRow) {
    const bride = val("brideFullName").split(/\s+/)[0] || "Bride";
    const groom = val("groomFullName").split(/\s+/)[0] || "Groom";
    const nameOrderInput = document.getElementById("nameOrder");
    if (nameOrderInput) {
      nameOrderInput.value =
        chip.dataset.preset === "groom-first" ? `${groom} & ${bride}` : `${bride} & ${groom}`;
      saveDraft();
      syncLiveUI();
      syncPreviewBox();
    }
  }
});

form.addEventListener("keydown", (event) => {
  if (
    event.key === "Enter" &&
    event.target.tagName === "INPUT" &&
    !state.viewAll &&
    state.currentStep < stepPanels.length - 1
  ) {
    event.preventDefault();
    tryGoToStep(state.currentStep + 1);
  }
});

form.addEventListener("input", () => {
  clearError();
  saveDraft();
  syncLiveUI();
  if (!previewBoxWrap.hidden) {
    syncPreviewBox();
  }
});

form.addEventListener("change", () => {
  clearError();
  syncConditionalSections();
  saveDraft();
  syncLiveUI();
  if (!previewBoxWrap.hidden) {
    syncPreviewBox();
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!state.viewAll && state.currentStep !== stepPanels.length - 1) {
    tryGoToStep(state.currentStep + 1);
    return;
  }
  if (!validateRequiredFields()) return;

  const compiledText = buildFormattedTemplate();
  compiledSummaryBox.value = compiledText;

  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";

  let pushed = false;
  try {
    if (isGoogleFormConfigured()) {
      await submitToGoogleForm(compiledText);
      pushed = true;
    }
    showConfirmation(compiledText, pushed);
  } catch {
    showError("Could not reach Google Form right now. Please check your internet connection or use the Copy / WhatsApp option.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Submit Wedding Details";
  }
});

copySummaryBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(submittedPreviewPre.textContent);
    copySummaryBtn.textContent = "Copied!";
    setTimeout(() => {
      copySummaryBtn.textContent = "Copy Formatted Details";
    }, 2000);
  } catch {
    // Fallback selection
    const range = document.createRange();
    range.selectNodeContents(submittedPreviewPre);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    copySummaryBtn.textContent = "Selected — Press Ctrl+C";
  }
});

downloadTxtBtn.addEventListener("click", () => {
  const text = submittedPreviewPre.textContent;
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const slug = (val("customLinkName") || val("brideFullName") || "wedding-details")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
  a.href = url;
  a.download = `${slug}-details.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

editAgainBtn.addEventListener("click", () => {
  confirmationCard.hidden = true;
  form.hidden = false;
  document.querySelector(".stepper-nav").hidden = false;
});

newEntryBtn.addEventListener("click", () => {
  confirmationCard.hidden = true;
  form.hidden = false;
  document.querySelector(".stepper-nav").hidden = false;
  resetAll();
});

// Initialize
loadDraft();
renderEvents();
syncConditionalSections();
goToStep(0, false);
