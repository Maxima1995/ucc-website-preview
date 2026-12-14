/* Shared Interactive Modals (Event Details+Parking, Conditional Rental Inquiry, Dual Donate 501c3/501c4, Membership & Volunteer) */
(function () {
  function injectStyles() {
    if (document.getElementById("ucc-modal-styles")) return;
    const style = document.createElement("style");
    style.id = "ucc-modal-styles";
    style.textContent = `
      .ucc-modal-backdrop {
        position: fixed; inset: 0; z-index: 9999;
        background: rgba(9, 24, 48, 0.62);
        backdrop-filter: blur(4px);
        display: none; align-items: center; justify-content: center;
        padding: 20px;
      }
      .ucc-modal-backdrop.open { display: flex; }
      .ucc-modal-card {
        background: #ffffff; color: #10243e;
        width: 100%; max-width: 680px; max-height: 90vh;
        overflow-y: auto; border-radius: 14px;
        box-shadow: 0 28px 70px rgba(8, 22, 44, 0.34);
        font-family: 'Inter', 'Plus Jakarta Sans', system-ui, sans-serif;
        position: relative;
      }
      .ucc-modal-head {
        display: flex; align-items: flex-start; justify-content: space-between;
        gap: 16px; padding: 24px 28px 18px; border-bottom: 1px solid #e6ebf2;
        position: sticky; top: 0; background: #fff; z-index: 2;
      }
      .ucc-modal-head h3 {
        margin: 0; font-size: 1.35rem; line-height: 1.25; color: #0b2545; font-weight: 700;
      }
      .ucc-modal-close {
        border: 1px solid #d5deea; background: #f6f8fb; color: #0b2545;
        width: 36px; height: 36px; border-radius: 50%; cursor: pointer;
        font-size: 1.15rem; line-height: 1; flex-shrink: 0;
      }
      .ucc-modal-close:hover { background: #0b2545; color: #fff; }
      .ucc-modal-body { padding: 22px 28px 28px; font-size: 0.96rem; line-height: 1.6; }
      .ucc-pill-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
      .ucc-pill {
        padding: 7px 14px; border-radius: 999px; border: 1px solid #cdd8e6;
        background: #f5f8fc; color: #0b2545; font-size: 0.85rem; font-weight: 600; cursor: pointer;
      }
      .ucc-pill.active { background: #0b2545; color: #fff; border-color: #0b2545; }
      .ucc-info-box {
        background: #f4f7fb; border: 1px solid #dce5f0; border-radius: 10px;
        padding: 14px 16px; margin: 14px 0;
      }
      .ucc-info-box.warn { background: #fffaf0; border-color: #ead59c; }
      .ucc-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
      @media (max-width: 600px) { .ucc-grid-2 { grid-template-columns: 1fr; } }
      .ucc-field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
      .ucc-field label { font-size: 0.84rem; font-weight: 600; color: #1b365d; }
      .ucc-field input, .ucc-field select, .ucc-field textarea {
        padding: 10px 12px; border: 1px solid #cbd6e4; border-radius: 8px;
        font-size: 0.94rem; font-family: inherit; color: #0b2545;
      }
      .ucc-field input:focus, .ucc-field select:focus, .ucc-field textarea:focus {
        outline: 2px solid #0d47a1; outline-offset: 1px; border-color: #0d47a1;
      }
      .ucc-btn-primary {
        display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        background: #0b2545; color: #fff; border: none; padding: 11px 20px;
        border-radius: 8px; font-weight: 600; font-size: 0.94rem; cursor: pointer; text-decoration: none;
      }
      .ucc-btn-primary:hover { background: #143b6b; }
      .ucc-btn-gold {
        display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        background: #c89428; color: #0b1c33; border: none; padding: 11px 20px;
        border-radius: 8px; font-weight: 700; font-size: 0.94rem; cursor: pointer; text-decoration: none;
      }
      .ucc-btn-gold:hover { background: #b5821c; }
      .ucc-btn-ghost {
        display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        background: #f1f5fa; color: #0b2545; border: 1px solid #cbd6e4; padding: 10px 16px;
        border-radius: 8px; font-weight: 600; font-size: 0.9rem; cursor: pointer; text-decoration: none;
      }
      .ucc-entity-card {
        border: 1px solid #d5e0ec; border-radius: 12px; padding: 18px; display: flex; flex-direction: column; justify-content: space-between;
      }
      .ucc-entity-card.tax { background: #f4f8ff; border-color: #9cb9e8; }
      .ucc-entity-card.ops { background: #fffdf5; border-color: #e6cf8b; }
      .ucc-tag {
        display: inline-block; font-size: 0.78rem; font-weight: 700; padding: 3px 9px;
        border-radius: 999px; margin-bottom: 10px;
      }
      .ucc-tag.blue { background: #dceaff; color: #0a3573; }
      .ucc-tag.gold { background: #fcefc7; color: #6e4e05; }
      .ucc-toast {
        position: fixed; bottom: 24px; right: 24px; z-index: 10001;
        background: #0b2545; color: #fff; padding: 12px 18px; border-radius: 10px;
        box-shadow: 0 12px 30px rgba(0,0,0,0.25); font-size: 0.9rem; font-weight: 600;
        opacity: 0; transform: translateY(10px); transition: all 0.22s ease; pointer-events: none;
      }
      .ucc-toast.show { opacity: 1; transform: translateY(0); }
    `;
    document.head.appendChild(style);
  }

  function ensureModalRoot() {
    injectStyles();
    let root = document.getElementById("ucc-modal-backdrop");
    if (!root) {
      root = document.createElement("div");
      root.id = "ucc-modal-backdrop";
      root.className = "ucc-modal-backdrop";
      root.setAttribute("role", "dialog");
      root.setAttribute("aria-modal", "true");
      root.innerHTML = `<div class="ucc-modal-card" id="ucc-modal-card"></div>`;
      root.addEventListener("click", (e) => {
        if (e.target === root) closeModal();
      });
      document.body.appendChild(root);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
      });
    }
    let toast = document.getElementById("ucc-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "ucc-toast";
      toast.className = "ucc-toast";
      document.body.appendChild(toast);
    }
    return root;
  }

  function showToast(msg) {
    ensureModalRoot();
    const t = document.getElementById("ucc-toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window._uccToastTimer);
    window._uccToastTimer = setTimeout(() => t.classList.remove("show"), 3200);
  }

  function closeModal() {
    const root = document.getElementById("ucc-modal-backdrop");
    if (root) root.classList.remove("open");
  }

  function openModal(title, bodyHtml) {
    const root = ensureModalRoot();
    const card = document.getElementById("ucc-modal-card");
    card.innerHTML = `
      <div class="ucc-modal-head">
        <h3>${title}</h3>
        <button class="ucc-modal-close" aria-label="Close" onclick="window.UCC_MODALS.close()">&times;</button>
      </div>
      <div class="ucc-modal-body">${bodyHtml}</div>
    `;
    root.classList.add("open");
  }

  function openEvent(eventId, lang) {
    const l = lang || window.UCC_LANG || "en";
    const ev = window.UCC_DATA.events.find((x) => x.id === eventId) || window.UCC_DATA.events[0];
    const d = ev[l] || ev.en;
    const promoHtml = ev.promoCode
      ? `<div class="ucc-info-box warn">
           <strong>Exclusive UCC Discount Code: <code>${ev.promoCode}</code> (20% Off)</strong><br/>
           <button class="ucc-btn-ghost" style="margin-top:8px" onclick="navigator.clipboard && navigator.clipboard.writeText('${ev.promoCode}'); window.UCC_MODALS.toast('Copied code ${ev.promoCode} to clipboard');">Copy code ${ev.promoCode}</button>
         </div>`
      : "";
    const ticketBtn = ev.ticketUrl
      ? `<a class="ucc-btn-primary" href="${ev.ticketUrl}" target="_blank" rel="noopener">${d.cta}</a>`
      : `<button class="ucc-btn-primary" onclick="window.UCC_MODALS.openVolunteer('${ev.id}')">Sign up to volunteer</button>`;
    openModal(
      d.title,
      `
      <img src="${ev.img}" alt="${d.title}" style="width:100%;height:220px;object-fit:cover;border-radius:10px;margin-bottom:16px;" />
      <p style="margin:0 0 6px;font-weight:700;color:#0d47a1;">${d.date}</p>
      <p style="margin:0 0 12px;color:#3b4f6b;"><strong>Venue:</strong> ${d.venue}</p>
      <p>${d.summary}</p>
      <div class="ucc-info-box">
        <strong>Language & Audience Guidance:</strong><br/>${d.audience}
      </div>
      <div class="ucc-info-box">
        <strong>Verified Parking & Arrival Instructions:</strong><br/>${d.parking}
      </div>
      ${promoHtml}
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;">
        ${ticketBtn}
        <button class="ucc-btn-ghost" onclick="window.UCC_MODALS.toast('Calendar file (.ics) ready for ${d.title.replace(/'/g, '')}')">Add to Calendar (.ics)</button>
        <button class="ucc-btn-ghost" onclick="window.UCC_MODALS.openVolunteer('${ev.id}')">Volunteer for this event</button>
      </div>
      <p style="margin-top:16px;font-size:0.82rem;color:#5a6e87;">Single-source event record: updating time or parking once updates Homepage, Events list, and translations simultaneously.</p>
    `
    );
  }

  function openRental(initialType, lang) {
    const l = lang || window.UCC_LANG || "en";
    const startType = initialType || "events";
    const labels = {
      en: { title: "Rent Our Space — Structured Inquiry", note: "Our internal facility calendar is confidential to our Hall Manager & Board. Submitting this form creates a tracked request with an instant reference number and routes directly to our Rentals team." },
      uk: { title: "Запит на оренду зали УКО", note: "Внутрішній календар зайнятості є конфіденційним для адміністратора зали та Управи. Ця форма створює офіційний запит із номером підтвердження." },
      es: { title: "Solicitud de Alquiler del Salón (4315 Melrose)", note: "Nuestro calendario interno es confidencial para la administración y la Junta. Al enviar este formulario recibirá un número de referencia inmediato." }
    }[l];

    function renderForm(type) {
      const isFilm = type === "film";
      const isNonprofit = type === "nonprofit";
      const rateBanner = isFilm
        ? "<strong>Film & TV Flat Rate:</strong> $7,500 / 12-hr day · Includes 20 parking spots, full facility & on-site staff. <strong>Mandatory:</strong> Productions must supply generators for film lighting."
        : isNonprofit
        ? "<strong>Cultural & Nonprofit Rate:</strong> Board-reviewed community terms covering hard operating costs (parking, security, cleaning, utilities)."
        : "<strong>Private Event Base Rates:</strong> Saturday $4,200 · Friday $3,700 · Sun–Thu $3,700 (negotiable). Optional LACC parking ($500 garage / $200 side lot), security ($18/hr), cleaning ($420), utilities ($230).";

      openModal(
        labels.title,
        `
        <div class="ucc-pill-row">
          <button class="ucc-pill ${type === "events" ? "active" : ""}" onclick="window.UCC_MODALS.openRental('events')">Private Event / Celebration</button>
          <button class="ucc-pill ${type === "film" ? "active" : ""}" onclick="window.UCC_MODALS.openRental('film')">Film & TV Production</button>
          <button class="ucc-pill ${type === "nonprofit" ? "active" : ""}" onclick="window.UCC_MODALS.openRental('nonprofit')">Cultural / Nonprofit</button>
        </div>
        <div class="ucc-info-box ${isFilm ? "warn" : ""}">${rateBanner}</div>
        <form id="ucc-rental-form">
          <div class="ucc-grid-2">
            <div class="ucc-field"><label>Your Name *</label><input required placeholder="Full name" /></div>
            <div class="ucc-field"><label>Email or Phone *</label><input required placeholder="name@example.com / (323)..." /></div>
          </div>
          <div class="ucc-grid-2">
            <div class="ucc-field"><label>Preferred Date *</label><input type="date" required value="2027-04-17" /></div>
            <div class="ucc-field"><label>Alternate Date</label><input type="date" value="2027-04-24" /></div>
          </div>
          <div class="ucc-grid-2">
            <div class="ucc-field"><label>Estimated Guests / Crew *</label><input type="number" required value="${isFilm ? 65 : 180}" min="10" max="600" /></div>
            <div class="ucc-field"><label>Spaces Needed</label>
              <select>
                <option>Main Hall + Stage + Lobby</option>
                <option ${isFilm ? "selected" : ""}>Full Building (Downstairs + Upstairs Studio & Classrooms)</option>
                <option>Main Hall + Commercial Kitchen & Bar</option>
                <option>Upstairs Dance Studio / Classrooms Only</option>
              </select>
            </div>
          </div>
          ${
            isFilm
              ? `<div class="ucc-field"><label>Production Company & Generator Plan *</label><input required placeholder="Production company name + generator confirmation" /></div>`
              : `<div class="ucc-field"><label>Alcohol & Parking Needs</label>
                   <select>
                     <option>Complimentary drinks only (private event — no ABC permit needed) + LACC Garage</option>
                     <option>Selling alcohol (will obtain California ABC permit / licensed caterer) + LACC Garage</option>
                     <option>Non-alcoholic event · Small side lot ($200) or street parking</option>
                   </select>
                 </div>`
          }
          <div class="ucc-field"><label>Notes (hours including setup/teardown, AV, tables)</label><textarea rows="2" placeholder="Tell us about your event timeline and special requirements..."></textarea></div>
          <p style="font-size:0.82rem;color:#4f627b;margin:8px 0 14px;">${labels.note}</p>
          <button type="submit" class="ucc-btn-primary">Submit Rental Inquiry (Demo)</button>
        </form>
      `
      );
      const form = document.getElementById("ucc-rental-form");
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          openModal(
            "Inquiry Received — Ref #UCC-REQ-2026-1042",
            `
            <div class="ucc-info-box" style="background:#edf7f1;border-color:#9bd2b1;">
              <strong>Saved safely & routed to Hall Manager + Board Rentals Team.</strong><br/>
              Reference Number: <code>UCC-REQ-2026-1042</code>
            </div>
            <p><strong>What happens next:</strong></p>
            <ol style="padding-left:20px;margin:0 0 16px;">
              <li>Your copy of the <strong>2026 UCC Rate & Facility Spec Sheet PDF</strong> is emailed immediately.</li>
              <li>Our Hall Manager checks the confidential internal calendar and responds within 2 business days (automated backup alert fires if unanswered).</li>
              <li>No date is held until confirmed in writing by the UCC Board.</li>
            </ol>
            <button class="ucc-btn-primary" onclick="window.UCC_MODALS.close()">Done</button>
          `
          );
        });
      }
    }
    renderForm(startType);
  }

  function openDonate() {
    openModal(
      "Support UCC — Choose Your Legal Destination Clearly",
      `
      <p style="margin-top:0;">To protect donors and maintain full IRS compliance, our <strong>501(c)(3) Foundation</strong> and <strong>501(c)(4) Culture Center</strong> accept gifts through clearly labeled channels:</p>
      <div class="ucc-grid-2">
        <div class="ucc-entity-card tax">
          <div>
            <span class="ucc-tag blue">501(c)(3) · Tax-Deductible</span>
            <h4 style="margin:0 0 8px;color:#0b2545;">Ukrainian Culture Center Foundation, Inc.</h4>
            <p style="font-size:0.88rem;margin:0 0 12px;color:#2b415e;">Supports charitable cultural programs, Holodomor educator grants, youth arts, and community aid. <strong>Tax-deductible to the fullest extent of the law.</strong></p>
            <p style="font-size:0.82rem;color:#4a5e78;">Checks payable to: <em>The Ukrainian Culture Center Foundation, Inc.</em><br/>4315 Melrose Ave, Los Angeles, CA 90029</p>
          </div>
          <button class="ucc-btn-primary" style="width:100%;margin-top:12px;" onclick="window.UCC_MODALS.toast('Routes to verified UCCF 501(c)(3) donation processor (PayPal / dedicated 501c3 Givebutter)')">Give Tax-Deductible Gift</button>
        </div>
        <div class="ucc-entity-card ops">
          <div>
            <span class="ucc-tag gold">501(c)(4) · Building & Operations</span>
            <h4 style="margin:0 0 8px;color:#0b2545;">Ukrainian Culture Center (YKO)</h4>
            <p style="font-size:0.88rem;margin:0 0 12px;color:#3d3420;">Supports historic 1924 building preservation (HVAC, plumbing, hall upkeep), civic advocacy, and daily operations via <strong>Givebutter</strong>. <em>Not tax-deductible as a charitable contribution.</em></p>
            <p style="font-size:0.82rem;color:#665734;">Accepts Card, Apple Pay, Venmo, PayPal & ACH via Givebutter (<code>givebutter.com/7tIRvY</code>).</p>
          </div>
          <a class="ucc-btn-gold" style="width:100%;margin-top:12px;" href="https://givebutter.com/7tIRvY" target="_blank" rel="noopener">Support Building via Givebutter</a>
        </div>
      </div>
      <div class="ucc-info-box" style="margin-top:16px;">
        <strong>Festival & Concert Sponsorships:</strong> Platinum ($1,000+), Gold, and Silver partner packages available for the Ukrainian Film Festival and Independence Day. <a href="mailto:ukrainianculturecenterla@gmail.com">Email our Sponsorship Chair</a>.
      </div>
    `
    );
  }

  function openMembership() {
    openModal(
      "Join or Renew UCC Membership (2025–2027 Rates)",
      `
      <div class="ucc-info-box">
        <strong>Verified Annual Dues (+ $10 one-time new application fee):</strong>
        <ul style="margin:8px 0 0;padding-left:20px;">
          <li><strong>Associate Member</strong> (non-voting): <strong>$25 / year</strong></li>
          <li><strong>Active Individual Member</strong> (voting): <strong>$50 / year</strong></li>
          <li><strong>Family Membership</strong> (up to 3 people, voting): <strong>$75 / year</strong></li>
          <li><strong>Organization Membership</strong> (voting): <strong>$75 / year</strong></li>
          <li><strong>Senior Member (70+)</strong> (voting): <strong>$25 / year</strong> <em>(pre-2025 grandfathered seniors remain $0)</em></li>
        </ul>
      </div>
      <p style="font-size:0.88rem;color:#334966;"><strong>How approval works:</strong> Applicants (18+) list two sponsors (1 Board/Trustee member + 1 active member). Applications are logged privately for our Membership Chair and ratified at the General Meeting. Dues to UCC (501(c)(4)) are not tax-deductible.</p>
      <form id="ucc-mem-form">
        <div class="ucc-grid-2">
          <div class="ucc-field"><label>Full Name *</label><input required placeholder="First and Last Name" /></div>
          <div class="ucc-field"><label>Email Address *</label><input type="email" required placeholder="member@example.com" /></div>
        </div>
        <div class="ucc-grid-2">
          <div class="ucc-field"><label>Membership Tier</label>
            <select>
              <option>Active Individual ($50/yr + $10 app fee)</option>
              <option>Family — up to 3 ($75/yr + $10 app fee)</option>
              <option>Associate — non-voting ($25/yr + $10 app fee)</option>
              <option>Senior 70+ ($25/yr + $10 app fee)</option>
              <option>Organization ($75/yr + $10 app fee)</option>
            </select>
          </div>
          <div class="ucc-field"><label>Endorsing Members (Optional if unsure)</label><input placeholder="Board member & active member names" /></div>
        </div>
        <label style="display:flex;gap:8px;align-items:flex-start;font-size:0.84rem;margin:8px 0 14px;cursor:pointer;">
          <input type="checkbox" checked style="margin-top:3px;" />
          <span><strong>Paperless Opt-In (CA Corp Code §§20–21):</strong> Send me Annual Meeting notices and dues renewals by email instead of postal mail.</span>
        </label>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="submit" class="ucc-btn-primary">Continue to Electronic Payment (Demo)</button>
          <button type="button" class="ucc-btn-ghost" onclick="window.UCC_MODALS.toast('Downloads corrected 2025–2027 PDF (4315 Melrose Ave — fixed address)')">Download Printable PDF (4315 Melrose)</button>
        </div>
      </form>
    `
    );
    const f = document.getElementById("ucc-mem-form");
    if (f) {
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        window.UCC_MODALS.toast("Demo saved! Routed privately to Membership Chair for review.");
        closeModal();
      });
    }
  }

  function openVolunteer(eventId) {
    openModal(
      "Volunteer With UCC — Pick a Shift or Join Year-Round",
      `
      <p style="margin-top:0;">One reusable volunteer hub replaces ad-hoc forms. Volunteer rosters stay strictly private to coordinators.</p>
      <form id="ucc-vol-form">
        <div class="ucc-grid-2">
          <div class="ucc-field"><label>Your Name *</label><input required placeholder="Full name" /></div>
          <div class="ucc-field"><label>Phone / Email *</label><input required placeholder="(310)... or email" /></div>
        </div>
        <div class="ucc-grid-2">
          <div class="ucc-field"><label>Event / Program</label>
            <select>
              <option ${eventId === "war-commemoration-2027" ? "selected" : ""}>Feb 21, 2027 — 5-Year War Commemoration</option>
              <option ${eventId === "pysanka-festival-2027" ? "selected" : ""}>Mar 14, 2027 — Pysanka Festival & Spring Market</option>
              <option ${eventId === "annual-meeting-2027" ? "selected" : ""}>May 16, 2027 — Annual Membership Meeting</option>
              <option>General Year-Round Volunteer Pool</option>
            </select>
          </div>
          <div class="ucc-field"><label>Preferred Shift / Role</label>
            <select>
              <option>Setup & Hall Prep (Morning — 4 spots open)</option>
              <option>Welcome Desk & Check-In (EN/UK — 3 spots open)</option>
              <option>Kitchen & Bar Hospitality (2 spots open)</option>
              <option>Teardown & Cleanup (Evening — 5 spots open)</option>
            </select>
          </div>
        </div>
        <div class="ucc-field"><label>Languages Spoken</label><input value="English, Ukrainian" /></div>
        <button type="submit" class="ucc-btn-primary">Confirm Volunteer Shift (Demo)</button>
      </form>
    `
    );
    const f = document.getElementById("ucc-vol-form");
    if (f) {
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        window.UCC_MODALS.toast("Shift reserved! Confirmation & arrival/parking guide sent.");
        closeModal();
      });
    }
  }

  window.UCC_MODALS = {
    openEvent,
    openRental,
    openDonate,
    openMembership,
    openVolunteer,
    close: closeModal,
    toast: showToast
  };
})();
