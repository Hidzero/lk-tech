"use strict";
const config = window.LK_CONFIG || {};
const phone = String(config.whatsapp || "").replace(/\D/g, "");
const hasPhone = /^55\d{10,11}$/.test(phone);
const instagram = String(config.instagram || "").replace(/^@/, "").trim();
const nav = document.querySelector(".navigation");
const toggle = document.querySelector(".nav-toggle");
const contact = document.querySelector("#contact-dialog");
const privacy = document.querySelector("#privacy-dialog");
const form = document.querySelector("#contact-form");
const service = document.querySelector("#service");
const feedback = document.querySelector("#feedback");
const send = document.querySelector("#send-button");
let previousFocus;
function closeMenu() { toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Abrir menu"); nav.classList.remove("open"); }
toggle.addEventListener("click", () => { const open = toggle.getAttribute("aria-expanded") === "true"; if (open) closeMenu(); else { toggle.setAttribute("aria-expanded", "true"); toggle.setAttribute("aria-label", "Fechar menu"); nav.classList.add("open"); } });
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
function openDialog(dialog) { previousFocus = document.activeElement; dialog.showModal(); document.body.classList.add("modal-open"); }
document.querySelectorAll("[data-contact]").forEach(button => button.addEventListener("click", () => { feedback.hidden = true; if (button.dataset.service) service.value = button.dataset.service; else service.value = ""; openDialog(contact); }));
document.querySelector("#privacy-button").addEventListener("click", () => openDialog(privacy));
document.querySelectorAll("dialog").forEach(dialog => {
  dialog.querySelectorAll("[data-close]").forEach(btn => btn.addEventListener("click", () => dialog.close()));
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { document.body.classList.remove("modal-open"); previousFocus?.focus(); });
});
if (!hasPhone) { send.textContent = "Preparar mensagem"; feedback.textContent = "O número comercial ainda não está configurado."; }
if (hasPhone) {
  const display = document.querySelector("#contact-display");
  display.textContent = "+55 (" + phone.slice(2, 4) + ") " + phone.slice(4, -4) + "-" + phone.slice(-4);
  display.hidden = false;
}
if (/^[\w.]{1,30}$/.test(instagram)) { const link = document.querySelector("#instagram-link"); link.href = "https://www.instagram.com/" + instagram + "/"; link.hidden = false; }
document.querySelector("#year").textContent = new Date().getFullYear();
form.addEventListener("submit", async e => {
  e.preventDefault();
  const data = new FormData(form);
  const message = "Olá, LK Tech! Gostaria de solicitar um orçamento.\n\nNome: " + String(data.get("name")).trim() + "\nServiço: " + data.get("service") + "\nDetalhes: " + (String(data.get("description")).trim() || "A combinar.");
  if (hasPhone) { window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer"); feedback.textContent = "Sua mensagem foi preparada no WhatsApp. Confirme o envio no aplicativo."; feedback.hidden = false; }
  else { feedback.hidden = false; try { await navigator.clipboard.writeText(message); feedback.textContent = "Mensagem copiada. O WhatsApp da LK Tech ainda não foi configurado; nenhum pedido foi enviado."; } catch { feedback.textContent = "O WhatsApp ainda não foi configurado. Copie os dados preenchidos e contate a empresa pelos canais disponíveis."; } }
});
