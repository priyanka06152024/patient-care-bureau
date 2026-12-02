import { useEffect } from "react";
import parse from "html-react-parser";

export default function MarkupPage({ markup }) {
  useEffect(() => {
    document.title = "Patient Care Bureau | Care that feels like home";
    window.lucide?.createIcons?.();

    const menu = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");
    const toggleMenu = () => {
      nav?.classList.toggle("open");
      menu?.classList.toggle("open");
      menu?.setAttribute("aria-expanded", nav?.classList.contains("open") ? "true" : "false");
    };
    menu?.addEventListener("click", toggleMenu);

    const slides = [...document.querySelectorAll(".hero-slide")];
    const dots = [...document.querySelectorAll(".slide-dots .dot")];
    let current = 0;
    let timer;
    const showSlide = (n) => {
      if (!slides.length) return;
      current = (n + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
      dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
    };
    const restart = () => {
      window.clearInterval(timer);
      if (slides.length > 1) timer = window.setInterval(() => showSlide(current + 1), 6000);
    };
    const next = () => { showSlide(current + 1); restart(); };
    const prev = () => { showSlide(current - 1); restart(); };
    document.querySelector(".slide-next")?.addEventListener("click", next);
    document.querySelector(".slide-prev")?.addEventListener("click", prev);
    const dotHandlers = dots.map((dot, i) => {
      const handler = () => { showSlide(i); restart(); };
      dot.addEventListener("click", handler);
      return [dot, handler];
    });
    restart();

    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }), { threshold: 0.12 });
      document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    }

    const form = document.querySelector("#contactForm");
    const submitForm = (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const fields = [["Name", data.get("name")], ["Phone", data.get("phone")], ["Service", data.get("service")], ["Message", data.get("message")]];
      const message = "Hello Patient Care Bureau,\n" + fields.map(([key, value]) => `${key}: ${value || ""}`).join("\n");
      window.open(`https://wa.me/918459810728?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    };
    form?.addEventListener("submit", submitForm);

    const cart = document.querySelector("#enquiryCart");
    const fab = document.querySelector("#cartFab");
    const selected = [];
    const count = () => {
      const total = selected.length;
      const cartCount = document.querySelector("#cartCount");
      const fabCount = document.querySelector("#fabCount");
      if (cartCount) cartCount.textContent = total;
      if (fabCount) fabCount.textContent = total;
    };
    const renderCart = () => {
      const box = document.querySelector("#cartItems");
      if (!box) return;
      box.replaceChildren();
      if (!selected.length) {
        const empty = document.createElement("p");
        empty.className = "cart-empty";
        empty.textContent = "Your selected services will appear here.";
        box.append(empty);
      } else {
        selected.forEach((service, index) => {
          const row = document.createElement("div");
          row.className = "cart-item";
          const label = document.createElement("span");
          label.textContent = service;
          const remove = document.createElement("button");
          remove.type = "button";
          remove.setAttribute("aria-label", `Remove ${service}`);
          remove.textContent = "×";
          remove.addEventListener("click", () => {
            selected.splice(index, 1);
            renderCart();
            count();
          });
          row.append(label, remove);
          box.append(row);
        });
      }
      count();
    };
    const addHandlers = [...document.querySelectorAll(".add-service")].map((button) => {
      const handler = () => {
        const service = button.dataset.service;
        if (service && !selected.includes(service)) selected.push(service);
        renderCart();
        cart?.classList.add("open");
      };
      button.addEventListener("click", handler);
      return [button, handler];
    });
    const toggleCart = () => cart?.classList.toggle("open");
    const closeCart = () => cart?.classList.remove("open");
    const sendEnquiry = () => {
      if (!selected.length) { closeCart(); return; }
      const message = "Hello Patient Care Bureau, I would like to enquire about:\n• " + selected.join("\n• ");
      window.open(`https://wa.me/918459810728?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    };
    fab?.addEventListener("click", toggleCart);
    document.querySelector("#cartClose")?.addEventListener("click", closeCart);
    document.querySelector("#sendEnquiry")?.addEventListener("click", sendEnquiry);

    return () => {
      menu?.removeEventListener("click", toggleMenu);
      document.querySelector(".slide-next")?.removeEventListener("click", next);
      document.querySelector(".slide-prev")?.removeEventListener("click", prev);
      dotHandlers.forEach(([dot, handler]) => dot.removeEventListener("click", handler));
      window.clearInterval(timer);
      observer?.disconnect();
      form?.removeEventListener("submit", submitForm);
      addHandlers.forEach(([button, handler]) => button.removeEventListener("click", handler));
      fab?.removeEventListener("click", toggleCart);
      document.querySelector("#cartClose")?.removeEventListener("click", closeCart);
      document.querySelector("#sendEnquiry")?.removeEventListener("click", sendEnquiry);
    };
  }, [markup]);

  return <main className="min-h-screen bg-white">{parse(markup)}</main>;
}
