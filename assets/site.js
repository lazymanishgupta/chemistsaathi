{
  const S = window.SITE, $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const wa = (text) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  const rupees = (n) => "₹" + n.toLocaleString("en-IN");

  $$("[data-wa]").forEach((a) => (a.href = wa(a.dataset.wa)));
  $$("[data-tel]").forEach((a) => { a.href = "tel:+91" + S.phone; a.textContent = S.phone; });
  $$("[data-price]").forEach((el) => {
    const n = S.prices[el.dataset.price];
    el.textContent = n == null ? "बात करके तय होगी" : rupees(n);
    el.classList.toggle("quote", n == null);
  });
  $$("[data-renewal]").forEach((el) => {
    const n = S.renewal[el.dataset.renewal];
    el.textContent = n == null ? "दूसरे साल का शुल्क काम शुरू होने से पहले लिखकर बताएँगे" : `दूसरे साल से मेंटेनेंस ${rupees(n)} हर साल${el.dataset.renewal === "hospital" ? " से शुरू" : ""}`;
  });

  $$("[data-amount]").forEach((el) => {
    const n = S.renewal[el.dataset.amount];
    if (n != null) el.textContent = rupees(n);
  });

  const clients = $("#clients");
  if (clients && S.clientNames.length) {
    $("ul", clients).append(...S.clientNames.map((n) => Object.assign(document.createElement("li"), { textContent: n })));
    clients.hidden = false;
  }

  // Blister strip: press what you already have, send the rest on WhatsApp.
  const strip = $("#strip");
  if (strip) {
    const pockets = $$("button", strip), status = $("#strip-status"), cta = $("#strip-cta");
    const update = () => {
      const left = pockets.filter((b) => b.getAttribute("aria-pressed") !== "true").map((b) => b.dataset.name);
      const have = pockets.length - left.length;
      status.textContent = !have ? "जो आपके पास तैयार है, उसे दबाइए।"
        : left.length ? `${have} तैयार, ${left.length} बाकी।` : "आठों तैयार हैं। अब बस वेबसाइट बनानी है।";
      cta.textContent = have && left.length ? `बाकी ${left.length} के बारे में WhatsApp करें` : "WhatsApp पर बात करें";
      cta.href = wa(!have ? "नमस्ते, मुझे अपने मेडिकल स्टोर की वेबसाइट बनवानी है।"
        : left.length ? `नमस्ते, मुझे अपने मेडिकल स्टोर की वेबसाइट बनवानी है।\nमेरे पास ये अभी बाकी हैं:\n- ${left.join("\n- ")}`
        : "नमस्ते, मुझे अपने मेडिकल स्टोर की वेबसाइट बनवानी है। मेरी आठों जानकारियाँ तैयार हैं।");
    };
    pockets.forEach((b) => b.addEventListener("click", () => {
      b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
      update();
    }));
    update();
  }

  // Sample pharmacy website inside the phone.
  const demo = $("#demo");
  if (demo) {
    const tabs = $$("[role=tab]", demo);
    const show = (t) => tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute("aria-selected", on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => show(t));
      t.addEventListener("keydown", (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!d) return;
        const n = tabs[(i + d + tabs.length) % tabs.length];
        show(n); n.focus();
      });
    });
    const q = $("#demo-q"), rows = $$("#demo-list li"), none = $("#demo-none");
    const filter = () => {
      const s = q.value.trim().toLowerCase();
      rows.forEach((r) => (r.hidden = !r.dataset.k.includes(s)));
      none.hidden = rows.some((r) => !r.hidden);
    };
    q.addEventListener("input", filter);
  }
}
