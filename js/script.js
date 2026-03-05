/* -------------------------------------------------
   Core JavaScript for Beauty Parlour site
   - Price list rendering & filtering
   - Booking form handling (WhatsApp ONLY)
---------------------------------------------------*/

// ---------- Data: Services (price list) ----------
const services = [
    { id: 1, name: "Hair Cut", category: "Hair", price: 500 },
    { id: 2, name: "Hair Coloring", category: "Hair", price: 1000 },
    { id: 3, name: "Deep Tissue Massage", category: "Body", price: 1500 },
    { id: 4, name: "Facial", category: "Skin", price: 1200 },
    { id: 5, name: "Threading", category: "eye brows", price: 50 },
    { id: 6, name: "Head message", category: "head", price: 700 },
    { id: 7, name: "Hydra facial", category: "Skin", price: 2000 },
    { id: 8, name: "Bridal Makeup", category: "Makeup", price: 10000 }
];

// ---------- Rendering price list ----------
function renderPriceList(filterText = "", filterCat = "") {
    const container = document.getElementById('price-list');
    if (!container) return;
    container.innerHTML = "";

    const filtered = services.filter(s => {
        const matchesText = s.name.toLowerCase().includes(filterText.toLowerCase());
        const matchesCat = filterCat ? s.category === filterCat : true;
        return matchesText && matchesCat;
    });

    filtered.forEach(s => {
        const card = document.createElement('div');
        card.className = "glass service-card";
        card.innerHTML = `
      <h3>${s.name}</h3>
      <p style="color: var(--color-muted); font-size: 0.9rem;">Category: ${s.category}</p>
      <p style="font-weight: bold; margin-top: 5px; color: var(--color-primary);">Price: ₹${s.price}</p>
      <div style="display: flex; gap: 8px; margin-top: 10px;">
        <button data-id="${s.id}" class="select-service" style="flex: 1; padding: 0.5rem;">Book Slot</button>
        <button data-id="${s.id}" class="quick-chat" style="flex: 1; padding: 0.5rem; background: #25D366; color: white; border: none;">Quick Chat</button>
      </div>
    `;
        container.appendChild(card);
    });
}

// Populate service dropdown in booking form
function populateServiceDropdown() {
    const select = document.getElementById('service-select');
    if (!select) return;
    select.innerHTML = ""; // Clear existing
    services.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.name;
        opt.textContent = `${s.name} – ₹${s.price}`;
        select.appendChild(opt);
    });
}

// ---------- Filtering UI ----------
function initFilters() {
    const search = document.getElementById('search-input');
    const cat = document.getElementById('category-select');
    if (!search || !cat) return;

    // Real-time filtering
    search.addEventListener('input', () => renderPriceList(search.value, cat.value));
    cat.addEventListener('change', () => renderPriceList(search.value, cat.value));
}

// ---------- Booking Form (Direct to WhatsApp) ----------
function initBookingForm() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    const PARLOUR_PHONE_NUMBER = "6384775117";

    // Handle button clicks on service cards
    document.addEventListener('click', e => {
        // Option 1: Book Slot (Scroll to form)
        if (e.target.classList.contains('select-service')) {
            const id = Number(e.target.dataset.id);
            const service = services.find(s => s.id === id);
            if (service) {
                const select = document.getElementById('service-select');
                select.value = service.name;
                document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
            }
        }

        // Option 2: Quick Chat (Direct WhatsApp)
        if (e.target.classList.contains('quick-chat')) {
            const id = Number(e.target.dataset.id);
            const service = services.find(s => s.id === id);
            if (service) {
                const message = `*Quick Inquiry*\n\nI want to know more about *${service.name}* (₹${service.price}).`;
                const waLink = `https://wa.me/${PARLOUR_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
                window.open(waLink, '_blank');
            }
        }
    });

    // Handle form submission
    form.addEventListener('submit', e => {
        e.preventDefault();
        const data = new FormData(form);
        const name = data.get('name');
        const phone = data.get('phone');
        const service = data.get('service');
        const date = data.get('date');
        const time = data.get('time');

        const friendlyDate = new Date(date).toLocaleDateString();

        // Format the WhatsApp message (Simplified)
        const message = `*✨ New Booking ✨*\n\n` +
            `*Name:* ${name}\n` +
            `*Service:* ${service}\n` +
            `*Schedule:* ${friendlyDate} at ${time}\n` +
            `*Contact:* ${phone}\n\n` +
            `_Please confirm my slot._`;

        const waLink = `https://wa.me/${PARLOUR_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
        window.open(waLink, '_blank');
        form.reset();
    });
}

// ---------- Init everything on page load ----------
document.addEventListener('DOMContentLoaded', () => {
    renderPriceList();
    populateServiceDropdown();
    initFilters();
    initBookingForm();
});
