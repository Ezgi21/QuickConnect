const form = document.getElementById("contact-form");
const qrContainer = document.getElementById("qr-container");
const qrInner = document.getElementById("qr-inner");
const statusMessage = document.getElementById("status-message");
const downloadVcfBtn = document.getElementById("download-vcf-btn");
const downloadQrBtn = document.getElementById("download-qr-btn");
const clearFormBtn = document.getElementById("clear-form-btn");
const openLinkButtons = document.querySelectorAll(".open-link-btn");
const phoneInput = document.getElementById("phone");

let currentVcfContent = "";
let qrInstance = null;

const socialConfig = {
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/in/",
  github: "https://github.com/",
  x: "https://x.com/",
  youtube: "https://youtube.com/",
};

function sanitizeText(value) {
  return (value || "").trim();
}

function escapeVCardValue(value) {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

function ensureUrl(value) {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

function normalizeSocialUrl(platform, rawValue) {
  const value = sanitizeText(rawValue).replace(/^@/, "");
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return `${socialConfig[platform]}${value}`;
}

function formatPhoneInput(value) {
  const digits = (value || "").replace(/[^\d]/g, "").slice(0, 15);
  const groups = [];

  if (digits.length <= 10) {
    if (digits.length > 0) groups.push(digits.slice(0, 3));
    if (digits.length > 3) groups.push(digits.slice(3, 6));
    if (digits.length > 6) groups.push(digits.slice(6, 8));
    if (digits.length > 8) groups.push(digits.slice(8, 10));
  } else {
    groups.push(digits.slice(0, 3));
    groups.push(digits.slice(3, 6));
    groups.push(digits.slice(6, 9));
    groups.push(digits.slice(9, 12));
    if (digits.length > 12) groups.push(digits.slice(12, 15));
  }

  return groups.join(" ");
}

function readFormData() {
  const data = new FormData(form);
  const countryCode = sanitizeText(data.get("countryCode")) || "+90";
  const phoneRaw = sanitizeText(data.get("phone"));
  const normalizedPhone = phoneRaw.replace(/[^\d]/g, "");
  const phone = normalizedPhone ? `${countryCode}${normalizedPhone}` : "";

  return {
    firstName: sanitizeText(data.get("firstName")),
    lastName: sanitizeText(data.get("lastName")),
    phone,
    email: sanitizeText(data.get("email")),
    company: sanitizeText(data.get("company")),
    title: sanitizeText(data.get("title")),
    instagram: normalizeSocialUrl("instagram", data.get("instagram")),
    linkedin: normalizeSocialUrl("linkedin", data.get("linkedin")),
    github: normalizeSocialUrl("github", data.get("github")),
    x: normalizeSocialUrl("x", data.get("x")),
    youtube: normalizeSocialUrl("youtube", data.get("youtube")),
    website: ensureUrl(sanitizeText(data.get("website"))),
  };
}

function getOpenableLinks(contact) {
  return {
    email: contact.email ? `mailto:${contact.email}` : "",
    website: contact.website,
    instagram: contact.instagram,
    linkedin: contact.linkedin,
    github: contact.github,
    x: contact.x,
    youtube: contact.youtube,
  };
}

function updateOpenLinkButtons() {
  const contact = readFormData();
  const links = getOpenableLinks(contact);

  openLinkButtons.forEach((button) => {
    const source = button.dataset.linkSource;
    const href = links[source] || "";
    button.disabled = !href;
    button.dataset.href = href;
    button.classList.toggle("opacity-40", !href);
    button.classList.toggle("cursor-not-allowed", !href);
  });
}

function buildFullName(firstName, lastName) {
  const full = `${firstName} ${lastName}`.trim();
  return full || "QuickConnect Contact";
}

function generateVcf(contact) {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCardValue(contact.lastName)};${escapeVCardValue(contact.firstName)};;;`,
    `FN:${escapeVCardValue(buildFullName(contact.firstName, contact.lastName))}`,
  ];

  if (contact.phone) lines.push(`TEL;TYPE=CELL:${escapeVCardValue(contact.phone)}`);
  if (contact.email) lines.push(`EMAIL;TYPE=INTERNET:${escapeVCardValue(contact.email)}`);
  if (contact.company) lines.push(`ORG:${escapeVCardValue(contact.company)}`);
  if (contact.title) lines.push(`TITLE:${escapeVCardValue(contact.title)}`);
  if (contact.website) lines.push(`URL:${escapeVCardValue(contact.website)}`);
  if (contact.instagram) lines.push(`URL;TYPE=Instagram:${escapeVCardValue(contact.instagram)}`);
  if (contact.linkedin) lines.push(`URL;TYPE=LinkedIn:${escapeVCardValue(contact.linkedin)}`);
  if (contact.github) lines.push(`URL;TYPE=GitHub:${escapeVCardValue(contact.github)}`);
  if (contact.x) lines.push(`URL;TYPE=X:${escapeVCardValue(contact.x)}`);
  if (contact.youtube) lines.push(`URL;TYPE=YouTube:${escapeVCardValue(contact.youtube)}`);

  lines.push("END:VCARD");
  return `${lines.join("\r\n")}\r\n`;
}

function getSafeFileName(contact) {
  const name = buildFullName(contact.firstName, contact.lastName).replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "_");
  return (name || "quickconnect_contact").toLowerCase();
}

function downloadVcf(content, contact) {
  const blob = new Blob([`\uFEFF${content}`], { type: "text/vcard;charset=utf-8" });
  const fileName = `${getSafeFileName(contact)}.vcf`;
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.className = isError ? "mt-4 text-sm text-red-600" : "mt-4 text-sm text-emerald-700";
}

function renderQrFromVcf(vcfContent) {
  qrInner.innerHTML = "";
  // Use a fixed-size image renderer to keep preview stable.
  const img = document.createElement("img");
  img.width = 200;
  img.height = 200;
  img.alt = "Kare kod önizleme";
  img.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(vcfContent)}`;
  qrInner.appendChild(img);
}

function downloadQrAsPng(contact) {
  const canvas = qrInner.querySelector("canvas");
  const img = qrInner.querySelector("img");
  if (!canvas && !img) {
    setStatus("Önce kare kod üretmelisin.", true);
    return;
  }

  const anchor = document.createElement("a");
  anchor.download = `${getSafeFileName(contact)}_qr.png`;
  if (canvas) {
    anchor.href = canvas.toDataURL("image/png");
  } else {
    anchor.href = img.src;
  }
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

function refreshLivePreview() {
  const contact = readFormData();
  currentVcfContent = generateVcf(contact);
  renderQrFromVcf(currentVcfContent);
}

downloadVcfBtn.addEventListener("click", () => {
  const contact = readFormData();
  const vcfContent = currentVcfContent || generateVcf(contact);
  downloadVcf(vcfContent, contact);
  if (!currentVcfContent) {
    currentVcfContent = vcfContent;
    renderQrFromVcf(vcfContent);
  }
  updateOpenLinkButtons();
  setStatus("Kartvizit dosyası indirildi.");
});

downloadQrBtn.addEventListener("click", () => {
  const contact = readFormData();
  if (!currentVcfContent) {
    currentVcfContent = generateVcf(contact);
    renderQrFromVcf(currentVcfContent);
  }
  updateOpenLinkButtons();
  downloadQrAsPng(contact);
  setStatus("Kare kod görüntüsü indirildi.");
});

clearFormBtn.addEventListener("click", () => {
  form.reset();
  currentVcfContent = "";
  qrInner.innerHTML = "";
  setStatus("Form temizlendi.");
  updateOpenLinkButtons();
});

openLinkButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const href = button.dataset.href;
    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  });
});

form.addEventListener("input", () => {
  updateOpenLinkButtons();
  refreshLivePreview();
});

phoneInput.addEventListener("input", () => {
  phoneInput.value = formatPhoneInput(phoneInput.value);
});

updateOpenLinkButtons();
refreshLivePreview();
