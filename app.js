const PHONE_WA = '918273248860';

const ROOMS = [
  {
    id: 'economy-double',
    category: 'double',
    badge: 'Best Budget',
    name: 'Economy Double Room',
    basePrice: 971,
    tax: 191,
    mrp: 1999,
    maxGuests: 2,
    size: '100 sq. ft.',
    bed: '1 Queen Bed',
    desc: 'Cozy and spotless double room with attached western bathroom, hot water geyser, and essential pilgrim comforts.',
    tags: ['Geyser / Hot Water', 'Western Toilet', 'Jetspray & Bidet', 'Closet', 'Free Wi-Fi'],
    photos: [
      'assets/rooms/photo_1.jpg',
      'assets/rooms/photo_6.jpg',
      'assets/rooms/photo_4.jpg'
    ]
  },
  {
    id: 'standard-double',
    category: 'double',
    badge: 'Most Booked',
    name: 'Standard Double Room',
    basePrice: 971,
    tax: 191,
    mrp: 1999,
    maxGuests: 3,
    size: '99 sq. ft.',
    bed: '1 King Bed',
    desc: 'Air-conditioned room featuring a plush king-size bed, mineral water, closet, and calm interiors near Mathura Junction.',
    tags: ['Air Conditioning', 'Attached Bath', 'Mineral Water', 'Closet', 'Free Cancellation'],
    photos: [
      'assets/rooms/photo_11.png',
      'assets/rooms/photo_3.jpg',
      'assets/rooms/photo_15.jpg'
    ]
  },
  {
    id: 'economy-triple',
    category: 'triple',
    badge: 'Value for 3 Guests',
    name: 'Economy Triple Room',
    basePrice: 971,
    tax: 191,
    mrp: 1999,
    maxGuests: 3,
    size: '100 sq. ft.',
    bed: '1 Double + 1 Single Bed',
    desc: 'Well-planned triple accommodation with separate double and single bedding, ideal for small families and trios.',
    tags: ['Free Cancellation', 'Attached Bath', 'Hot Water', 'Free Wi-Fi', 'Closet'],
    photos: [
      'assets/rooms/photo_9.jpg',
      'assets/rooms/photo_10.jpg',
      'assets/rooms/photo_4.jpg'
    ]
  },
  {
    id: 'budget-triple',
    category: 'triple',
    badge: 'Pilgrim Favourite',
    name: 'Budget Triple Room',
    basePrice: 971,
    tax: 191,
    mrp: 1999,
    maxGuests: 3,
    size: '100 sq. ft.',
    bed: '1 Double + 1 Single Bed',
    desc: 'Affordable triple room with clean towels, western bathroom, bidet, jetspray, and 24-hour front desk support.',
    tags: ['Western Toilet', 'Bidet & Jetspray', 'Fresh Towels', 'Closet', 'Daily Care'],
    photos: [
      'assets/rooms/photo_14.jpg',
      'assets/rooms/photo_5.jpg',
      'assets/rooms/photo_15.jpg'
    ]
  },
  {
    id: 'family-room',
    category: 'family',
    badge: 'Family Choice',
    name: 'Family Room',
    basePrice: 1068,
    tax: 210,
    mrp: 2199,
    maxGuests: 4,
    size: '120 sq. ft.',
    bed: '1 Double + 1 Single Bed',
    desc: 'Spacious family room accommodating up to 4 guests with spotless linens, modern bathroom fixtures, and quiet ambience.',
    tags: ['Up to 4 Guests', 'Western Toilet', 'Jetspray & Bidet', 'Towels', 'Free Wi-Fi'],
    photos: [
      'assets/rooms/photo_7.jpg',
      'assets/rooms/photo_2.jpg',
      'assets/rooms/photo_12.jpg'
    ]
  },
  {
    id: 'deluxe-family',
    category: 'family',
    badge: 'Premier Suite',
    name: 'Deluxe Family Room',
    basePrice: 1166,
    tax: 230,
    mrp: 2399,
    maxGuests: 4,
    size: '117 sq. ft.',
    bed: '1 King + 1 Single Bed',
    desc: 'Our finest air-conditioned family stay with a king bed plus single bed, mineral water, closet, and warm lighting.',
    tags: ['Air Conditioning', 'King + Single', 'Mineral Water', 'Closet', 'Free Cancellation'],
    photos: [
      'assets/rooms/photo_13.jpg',
      'assets/rooms/photo_5.jpg',
      'assets/rooms/photo_9.jpg'
    ]
  }
];

const GALLERY = [
  { src: 'assets/rooms/photo_11.png', cat: 'all', title: 'Standard Double Room', desc: 'Clean double bed with patterned runner and wooden wardrobe.' },
  { src: 'assets/rooms/photo_1.jpg', cat: 'all', title: 'Economy Double Room', desc: 'Air-conditioned room with cushioned headboard and wardrobe.' },
  { src: 'assets/rooms/photo_2.jpg', cat: 'all', title: 'Spacious Family Bed', desc: 'Wide bed with four pillows and sleek white wardrobe.' },
  { src: 'assets/rooms/photo_3.jpg', cat: 'all', title: 'Double Room View', desc: 'Spotless white linens with attached bathroom access.' },
  { src: 'assets/rooms/photo_5.jpg', cat: 'all', title: 'Smart TV & Bed Area', desc: 'Modern backlit TV console with cozy bedding.' },
  { src: 'assets/rooms/photo_6.jpg', cat: 'all', title: 'Wooden Console Corner', desc: 'Minimalist wooden mirror and TV panel inside guest room.' },
  { src: 'assets/rooms/photo_7.jpg', cat: 'all', title: 'Family Room Setup', desc: 'Marble-accent wall and warm ceiling lighting.' },
  { src: 'assets/rooms/photo_9.jpg', cat: 'all', title: 'Room 202', desc: 'Triple-ready bed with AC and attached western bathroom.' },
  { src: 'assets/rooms/photo_10.jpg', cat: 'all', title: 'Room 203', desc: 'Bright room with wardrobe and private bath door.' },
  { src: 'assets/rooms/photo_12.jpg', cat: 'all', title: 'Family Room Angle', desc: 'Extra-wide bed setup ideal for families visiting Mathura.' },
  { src: 'assets/rooms/photo_13.jpg', cat: 'all', title: 'Deluxe Family Room', desc: 'Backlit Smart TV panel and spacious king-size bedding.' },
  { src: 'assets/rooms/photo_14.jpg', cat: 'all', title: 'Room 205', desc: 'Air-conditioned room with wooden doors and clean floors.' },
  { src: 'assets/rooms/photo_4.jpg', cat: 'all', title: 'Attached Bathroom', desc: 'Clean western toilet, shower, basin, and hot water geyser.' },
  { src: 'assets/rooms/photo_15.jpg', cat: 'all', title: 'Modern Washroom', desc: 'Marble-finish tiles with jetspray, bidet, and fresh fixtures.' },
  { src: 'assets/rooms/photo_16.jpg', cat: 'all', title: 'Property Corridor', desc: 'Well-lit hallway connecting all guest floors.' },
  { src: 'assets/rooms/photo_18.jpg', cat: 'all', title: 'Balcony View', desc: 'Open balcony space overlooking the Dholi Pyau lane.' },
  { src: 'assets/rooms/photo_19.jpg', cat: 'all', title: 'Reception Desk', desc: '24-hour front desk ready to assist pilgrims and families.' },
  { src: 'assets/rooms/photo_20.jpg', cat: 'all', title: 'Hotel Entrance', desc: 'Welcoming glass entrance and check-in counter.' }
];

const carouselState = {};
let lightboxList = [];
let lightboxIdx = 0;

function formatINR(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

function renderRooms(filter = 'all') {
  const grid = document.getElementById('roomsGrid');
  if (!grid) return;
  const list = filter === 'all' ? ROOMS : ROOMS.filter(r => r.category === filter);

  grid.innerHTML = list.map(room => {
    if (carouselState[room.id] === undefined) carouselState[room.id] = 0;
    const idx = carouselState[room.id];
    const currentPhoto = room.photos[idx];
    return `
      <article class="room-card" data-room-id="${room.id}">
        <div class="room-carousel">
          <img src="${currentPhoto}" alt="${room.name}" data-room-zoom="${room.id}" loading="lazy" />
          <span class="room-badge">${room.badge}</span>
          <button class="carousel-btn prev" type="button" data-slide="-1" data-room="${room.id}" aria-label="Previous photo">&#8249;</button>
          <button class="carousel-btn next" type="button" data-slide="1" data-room="${room.id}" aria-label="Next photo">&#8250;</button>
          <span class="carousel-count">${idx + 1} / ${room.photos.length}</span>
        </div>
        <div class="room-body">
          <div class="room-head">
            <h3>${room.name}</h3>
            <div class="room-price-wrap">
              <span class="room-mrp">${formatINR(room.mrp)}</span>
              <span class="room-price">${formatINR(room.basePrice)}</span>
              <span class="room-tax">+${formatINR(room.tax)} tax / night</span>
            </div>
          </div>
          <div class="room-meta">
            <span>Max ${room.maxGuests} Guests</span>
            <span>·</span>
            <span>${room.bed}</span>
            <span>·</span>
            <span>${room.size}</span>
          </div>
          <p class="room-desc">${room.desc}</p>
          <div class="room-tags">
            ${room.tags.map(t => `<span class="room-tag">${t}</span>`).join('')}
          </div>
          <div class="room-footer">
            <a href="https://wa.me/${PHONE_WA}?text=${encodeURIComponent(`Radhe Radhe! I want to check availability for *${room.name}* (${formatINR(room.basePrice)}/night + tax) at Shri Radha Rani Kripa Dham, Mathura.`)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">WhatsApp</a>
            <button type="button" class="btn btn-primary btn-sm" data-select-room="${room.id}">Reserve Room</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderGallery(filter = 'all') {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  const list = filter === 'all' ? GALLERY : GALLERY.filter(g => g.cat === filter);
  grid.innerHTML = list.map((item, i) => `
    <div class="gallery-card" data-gidx="${i}" data-gfilter="${filter}">
      <img src="${item.src}" alt="${item.title}" loading="lazy" />
      <div class="gallery-card-cap">
        <strong>${item.title}</strong>
        <span>${item.desc}</span>
      </div>
    </div>
  `).join('');
}

function openLightbox(list, startIndex) {
  lightboxList = list;
  lightboxIdx = startIndex;
  updateLightbox();
  const lb = document.getElementById('lightbox');
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
}

function updateLightbox() {
  const item = lightboxList[lightboxIdx];
  if (!item) return;
  document.getElementById('lbImg').src = item.src;
  document.getElementById('lbCaption').textContent = `${item.title} — ${lightboxIdx + 1} / ${lightboxList.length}`;
}

function updateTariff() {
  const roomId = document.getElementById('bRoom').value;
  const roomsCount = parseInt(document.getElementById('bRoomsCount').value, 10) || 1;
  const ci = document.getElementById('bCheckin').value;
  const co = document.getElementById('bCheckout').value;
  let nights = 1;
  if (ci && co) {
    const diff = (new Date(co) - new Date(ci)) / (1000 * 60 * 60 * 24);
    if (diff >= 1) nights = Math.round(diff);
  }
  const room = ROOMS.find(r => r.id === roomId) || ROOMS[0];
  const baseTotal = room.basePrice * nights * roomsCount;
  const taxTotal = room.tax * nights * roomsCount;
  const grandTotal = baseTotal + taxTotal;

  document.getElementById('sumRoomName').textContent = room.name;
  document.getElementById('sumBase').textContent = formatINR(room.basePrice);
  document.getElementById('sumTax').textContent = formatINR(taxTotal);
  document.getElementById('sumTotal').textContent = `${formatINR(grandTotal)} (${nights}N × ${roomsCount}R)`;
}

function buildWhatsAppUrl() {
  const room = ROOMS.find(r => r.id === document.getElementById('bRoom').value) || ROOMS[0];
  const count = document.getElementById('bRoomsCount').value;
  const ci = document.getElementById('bCheckin').value || 'Not specified';
  const co = document.getElementById('bCheckout').value || 'Not specified';
  const adults = document.getElementById('bAdults').value || 2;
  const children = document.getElementById('bChildren').value || 0;
  const name = document.getElementById('bName').value.trim() || 'Guest';
  const phone = document.getElementById('bPhone').value.trim() || 'Not provided';
  const notes = document.getElementById('bNotes').value.trim();

  const msg = `Radhe Radhe! Booking Enquiry for *Shri Radha Rani Kripa Dham, Mathura*\n\n` +
    `• Name: ${name}\n` +
    `• Phone: ${phone}\n` +
    `• Room: ${room.name} (${count} room)\n` +
    `• Check-In: ${ci}\n` +
    `• Check-Out: ${co}\n` +
    `• Guests: ${adults} Adults, ${children} Children` +
    (notes ? `\n• Notes: ${notes}` : '');

  return `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(msg)}`;
}

// Init defaults
function initDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const fmt = d => d.toISOString().split('T')[0];

  ['qCheckin', 'bCheckin'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = fmt(today);
  });
  const co = document.getElementById('bCheckout');
  if (co) co.value = fmt(tomorrow);
}

document.addEventListener('DOMContentLoaded', () => {
  initDates();
  renderRooms('all');
  renderGallery('all');
  updateTariff();

  // Room filter tabs
  document.getElementById('roomFilters').addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    document.querySelectorAll('#roomFilters .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderRooms(btn.dataset.filter);
  });

  // Room carousel & Reserve button delegation
  document.getElementById('roomsGrid').addEventListener('click', e => {
    const slideBtn = e.target.closest('.carousel-btn');
    if (slideBtn) {
      const roomId = slideBtn.dataset.room;
      const dir = parseInt(slideBtn.dataset.slide, 10);
      const room = ROOMS.find(r => r.id === roomId);
      if (!room) return;
      carouselState[roomId] = (carouselState[roomId] + dir + room.photos.length) % room.photos.length;
      const card = slideBtn.closest('.room-card');
      card.querySelector('.room-carousel img').src = room.photos[carouselState[roomId]];
      card.querySelector('.carousel-count').textContent = `${carouselState[roomId] + 1} / ${room.photos.length}`;
      return;
    }

    const zoomImg = e.target.closest('[data-room-zoom]');
    if (zoomImg) {
      const room = ROOMS.find(r => r.id === zoomImg.dataset.roomZoom);
      if (!room) return;
      const list = room.photos.map(src => ({ src, title: room.name }));
      openLightbox(list, carouselState[room.id] || 0);
      return;
    }

    const reserveBtn = e.target.closest('[data-select-room]');
    if (reserveBtn) {
      document.getElementById('bRoom').value = reserveBtn.dataset.selectRoom;
      updateTariff();
      document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Gallery filter tabs
  document.getElementById('galleryFilters').addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    document.querySelectorAll('#galleryFilters .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.gfilter);
  });

  // Gallery lightbox open
  document.getElementById('galleryGrid').addEventListener('click', e => {
    const card = e.target.closest('.gallery-card');
    if (!card) return;
    const f = card.dataset.gfilter;
    const list = f === 'all' ? GALLERY : GALLERY.filter(g => g.cat === f);
    openLightbox(list.map(x => ({ src: x.src, title: x.title })), parseInt(card.dataset.gidx, 10));
  });

  // Lightbox controls
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => {
    lightboxIdx = (lightboxIdx - 1 + lightboxList.length) % lightboxList.length;
    updateLightbox();
  });
  document.getElementById('lbNext').addEventListener('click', () => {
    lightboxIdx = (lightboxIdx + 1) % lightboxList.length;
    updateLightbox();
  });
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') { lightboxIdx = (lightboxIdx - 1 + lightboxList.length) % lightboxList.length; updateLightbox(); }
    if (e.key === 'ArrowRight') { lightboxIdx = (lightboxIdx + 1) % lightboxList.length; updateLightbox(); }
  });

  // Quick availability bar -> booking form
  document.getElementById('quickAvailabilityForm').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('bRoom').value = document.getElementById('qRoom').value;
    document.getElementById('bCheckin').value = document.getElementById('qCheckin').value;
    document.getElementById('bAdults').value = document.getElementById('qGuests').value;
    updateTariff();
    document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
  });

  // Tariff live updates
  ['bRoom', 'bRoomsCount', 'bCheckin', 'bCheckout'].forEach(id => {
    document.getElementById(id).addEventListener('change', updateTariff);
  });

  // WhatsApp enquiry button
  document.getElementById('btnWhatsappEnquiry').addEventListener('click', () => {
    window.open(buildWhatsAppUrl(), '_blank', 'noopener');
  });

  // Form submit feedback
  document.getElementById('bookingForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('bName').value.trim();
    const room = ROOMS.find(r => r.id === document.getElementById('bRoom').value) || ROOMS[0];
    document.getElementById('bookingFeedback').textContent =
      `Radhe Radhe ${name}! Your enquiry for ${room.name} is ready. Click "Enquire via WhatsApp" for instant confirmation with our front desk (+91 82732 48860).`;
  });

  // FAQ accordion
  document.getElementById('faqList').addEventListener('click', e => {
    const q = e.target.closest('.faq-q');
    if (!q) return;
    const item = q.parentElement;
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('.faq-q span').textContent = '+';
    });
    if (!isActive) {
      item.classList.add('active');
      q.querySelector('span').textContent = '−';
    }
  });

  // Mobile drawer
  const drawer = document.getElementById('mobileDrawer');
  const openDrawer = () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); };
  const closeDrawer = () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); };
  document.getElementById('mobileMenuBtn').addEventListener('click', openDrawer);
  document.getElementById('drawerClose').addEventListener('click', closeDrawer);
  document.getElementById('drawerOverlay').addEventListener('click', closeDrawer);
  document.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', closeDrawer));
});
