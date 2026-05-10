const year = document.getElementById("year");
const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("site-nav");
const revealItems = document.querySelectorAll("[data-reveal]");
const tabButtons = document.querySelectorAll("[data-tab-target]");
const tabPanels = document.querySelectorAll(".tab-panel");
const prefillButtons = document.querySelectorAll("[data-prefill]");
const form = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");
const projectType = document.getElementById("project-type");
const message = document.getElementById("message");
const benefitItems = document.querySelectorAll(".benefit-item");
const whatsappTrigger = document.getElementById("whatsapp-trigger");
const contactEmail = "info@geniusgss.com";
const whatsappNumber = "919663362879";

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const updateHeader = () => {
  if (!header) {
    return;
  }

  header.classList.toggle("is-scrolled", window.scrollY > 18);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

if (revealItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

if (tabButtons.length && tabPanels.length) {
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.getAttribute("data-tab-target");

      tabButtons.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });

      tabPanels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });

      button.classList.add("is-active");
      button.setAttribute("aria-selected", "true");
    });
  });
}

if (prefillButtons.length && projectType && message) {
  prefillButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedService = button.getAttribute("data-prefill") || "General Inquiry";

      projectType.value = selectedService;

      if (!message.value.trim()) {
        message.value = `I would like to know more about ${selectedService}. Please share the best option for my property and the next steps.`;
      }

      form?.scrollIntoView({ behavior: "smooth", block: "start" });
      message.focus();
    });
  });
}

if (benefitItems.length) {
  benefitItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) {
        return;
      }

      benefitItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.open = false;
        }
      });
    });
  });
}

const setFormNote = (text) => {
  if (!formNote) {
    return;
  }

  formNote.textContent = text;
  formNote.classList.add("success");
};

const buildInquiryMessage = () => {
  if (!form) {
    return null;
  }

  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const selectedType = String(formData.get("project-type") || "").trim();
  const details = String(formData.get("message") || "").trim();
  const normalizedType = selectedType || "General Inquiry";

  return {
    normalizedType,
    subject: `Website inquiry - ${normalizedType}`,
    body: [
      `Name: ${name}`,
      `Phone: ${phone || "Not provided"}`,
      `Email: ${email}`,
      `Project type: ${normalizedType}`,
      "",
      "Project details:",
      details,
    ].join("\n"),
  };
};

if (form && formNote && projectType && message) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const inquiry = buildInquiryMessage();

    if (!inquiry) {
      return;
    }

    const mailtoLink = `mailto:${contactEmail}?subject=${encodeURIComponent(inquiry.subject)}&body=${encodeURIComponent(inquiry.body)}`;

    setFormNote(`Your email app should open with a prefilled inquiry to ${contactEmail}.`);
    window.location.href = mailtoLink;
  });
}

if (form && whatsappTrigger) {
  whatsappTrigger.addEventListener("click", () => {
    if (!form.reportValidity()) {
      return;
    }

    const inquiry = buildInquiryMessage();

    if (!inquiry) {
      return;
    }

    const whatsappText = encodeURIComponent(`Hello Genius Security Systems,\n\n${inquiry.body}`);
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

    setFormNote("WhatsApp should open with your prefilled inquiry to Genius Security Systems.");
    window.open(whatsappLink, "_blank", "noopener,noreferrer");
  });
}
