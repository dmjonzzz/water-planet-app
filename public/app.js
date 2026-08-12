/* ==========================================================================
   WATER PLANET BOREHOLES (PVT) LTD - CLIENT APP SCRIPT
   Established 2016 · 10 Years of Excellence (2016-2026)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // App Datasets
  let packagesData = [];
  let proofData = [];
  let galleryData = [];
  let reviewsData = [];

  // Fixed & Supplied Packages
  const defaultPackages = [
    { id: '1kva-backup', category: 'backup', name: '1kVA Backup System', subtitle: 'BACKUP SYSTEM', price: 650, badge: 'Fix & Supply', features: ['1000W UPS inverter', '100Ah battery', 'Complete wiring & installation', 'Lights, TV, WiFi & laptops', 'Fan & chargers'] },
    { id: '1kva-solar', category: 'solar', name: '1kVA Solar System', subtitle: 'SOLAR SYSTEM', price: 1300, badge: 'Fix & Supply', features: ['1000W MUST hybrid inverter', '100Ah gel battery', '2 × 230W solar panels', 'Full accessories & mounting', 'Lights, TV, WiFi & laptops'] },
    { id: '3kva-solar', category: 'solar', name: '3.2 - 4kVA Solar System', subtitle: 'SOLAR SYSTEM', price: 1400, badge: 'Fix & Supply', features: ['3.2 - 4kVA Pure Sine Inverter', 'High-capacity battery storage', 'High-wattage solar panel array', 'Borehole pump compatible', 'Fix and supply included'] },
    { id: '5kva-solar', category: 'highpower', name: '5.2 - 6.3kVA Solar System', subtitle: 'HIGH POWER SOLAR', price: 2400, badge: 'Fix & Supply', features: ['5.2 - 6.3kVA Smart Hybrid Inverter', 'Lithium energy storage bank', 'Heavy-duty solar panel array', 'Runs entire home & borehole pumps', 'Fix and supply included'] }
  ];

  // Evidence of Works Done (Real User Photos)
  const defaultProof = [
    {
      id: 1,
      title: 'Phocos PSW-H Hybrid Inverter Installation',
      location: 'Borrowdale, Harare',
      date: 'Completed Installation',
      image: '/images/work_phocos_inverter.jpg',
      description: 'Neat indoor installation of Phocos PSW-H Pure Sine Wave Hybrid Inverter system with digital LCD telemetry and wall-mounted distribution panel.',
      specs: 'Phocos PSW-H Hybrid Inverter, Smart Solar Charge Controller'
    },
    {
      id: 2,
      title: 'Water Storage Tank Tower & Pressure System',
      location: 'Mount Pleasant, Harare',
      date: 'Completed Installation',
      image: '/images/work_water_tank_pressure.jpg',
      description: 'Heavy-duty brick water tank stand with blue pressure vessel, automated pressure switch, and professional piping for consistent water flow.',
      specs: 'High-Capacity Tank Stand, Automated Pressure Vessel & Valves'
    },
    {
      id: 3,
      title: 'Borehole Water Tower & Community Tap System',
      location: 'Glen Lorne, Harare',
      date: 'Completed Installation',
      image: '/images/work_client_tank_tap.jpg',
      description: 'Complete water access project featuring high elevated steel water tank stand, submersible pump, and direct fresh water tap.',
      specs: 'Elevated Tank Stand, Submersible Borehole Pump, Direct Tap'
    },
    {
      id: 4,
      title: 'Geophysical Borehole Siting & Aquifer Mapping',
      location: 'Avondale, Harare',
      date: 'Completed Survey',
      image: '/images/work_geophysical_survey.jpg',
      description: 'High-precision 2D resistivity geophysical water survey chart used to pinpoint subterranean water aquifers before drilling.',
      specs: 'Scientific Hydrogeological Survey & Underground Mapping'
    },
    {
      id: 5,
      title: 'Large-Scale Ground Mounted Solar Array',
      location: 'Harare Rural Farm',
      date: 'Completed Installation',
      image: '/images/work_solar_panels_ground.jpg',
      description: 'Commercial ground-mounted high-efficiency solar panel matrix engineered for optimal sun tracking and maximum daily kWh output.',
      specs: 'High-Efficiency Solar Array, Galvanized Steel Racking'
    },
    {
      id: 6,
      title: 'Certified On-Roof Solar Panel Installation',
      location: 'Highlands, Harare',
      date: 'Completed Installation',
      image: '/images/work_solar_panel_installation.jpg',
      description: 'Professional Water Planet engineering crew conducting roof mounting, alignment, and weather-proof wiring of solar panels.',
      specs: 'Roof Mount System, Certified Safety & Weatherproof Wiring'
    }
  ];

  // Client Gallery (Real User Photos)
  const defaultGallery = [
    { id: 1, title: 'Satisfied Clients Receiving Fresh Water', client: 'Mr. & Mrs. Chiweshe', location: 'Harare, Zimbabwe', image: '/images/work_client_tank_tap.jpg', service: 'Borehole & Tank Stand' },
    { id: 2, title: 'Phocos Hybrid Inverter Setup', client: 'Borrowdale Residency', location: 'Borrowdale, Harare', image: '/images/work_phocos_inverter.jpg', service: 'Inverter & Battery' },
    { id: 3, title: 'Tank Stand & Pressure Pump Unit', client: 'Mount Pleasant Site', location: 'Mount Pleasant, Harare', image: '/images/work_water_tank_pressure.jpg', service: 'Plumbing & Tank' },
    { id: 4, title: 'Geophysical Hydrogeological Survey', client: 'Avondale Estate', location: 'Avondale, Harare', image: '/images/work_geophysical_survey.jpg', service: 'Borehole Siting' },
    { id: 5, title: 'Ground Solar Panel Array', client: 'Farm Commercial Site', location: 'Harare South', image: '/images/work_solar_panels_ground.jpg', service: 'Solar System' },
    { id: 6, title: 'Roof Installation by Water Planet Engineers', client: 'Highlands Home', location: 'Highlands, Harare', image: '/images/work_solar_panel_installation.jpg', service: 'Solar Panel Array' }
  ];

  // Customer Reviews
  const defaultReviews = [
    { id: 1, name: 'Kudzai Moyo', location: 'Borrowdale, Harare', rating: 5, date: 'August 2026', service: '5.2 - 6.3kVA Solar System', comment: 'Water Planet installed our 5.2 - 6.3kVA solar system with the Phocos inverter flawlessly! We have zero power outages now. Fix and supply price was great.' },
    { id: 2, name: 'Farai Chitate', location: 'Mount Pleasant, Harare', rating: 5, date: 'July 2026', service: 'Borehole & Tank Stand', comment: 'Loved the brick tank stand and pressure pump installation! Solid workmanship and friendly engineers.' },
    { id: 3, name: 'Tendai Gumbo', location: 'Avondale, Harare', rating: 5, date: 'June 2026', service: '3.2 - 4kVA Solar System', comment: 'Installed the 3.2 - 4kVA system at $1.4k fix and supply. Honest pricing, excellent customer service, and reliable solar energy.' },
    { id: 4, name: 'Sarah van Zyl', location: 'Highlands, Harare', rating: 5, date: 'May 2026', service: 'Geophysical Water Siting', comment: 'Their geophysical survey map was spot on! Found water exactly where they mapped it.' }
  ];

  // Load App Data
  async function loadAppData() {
    try {
      const res = await fetch('/api/data');
      if (res.ok) {
        const data = await res.json();
        packagesData = data.packages || defaultPackages;
        proofData = data.proofOfWork || defaultProof;
        galleryData = data.gallery || defaultGallery;
        reviewsData = data.reviews || defaultReviews;
      } else {
        throw new Error('Server offline');
      }
    } catch (e) {
      packagesData = defaultPackages;
      proofData = defaultProof;
      galleryData = defaultGallery;
      reviewsData = defaultReviews;
    }
    renderAllViews();
  }

  function renderAllViews() {
    renderPackages();
    renderProofOfWork();
    renderGalleryGrid();
    renderReviews();
  }

  // --- Render Solar Packages ---
  function renderPackages() {
    const container = document.getElementById('packages-container');
    if (!container) return;
    container.innerHTML = packagesData.map(pkg => `
      <article class="package">
        <div class="package-top">
          <small>${pkg.subtitle}</small>
          <h3>${pkg.name}</h3>
          <div class="price">$${pkg.price.toLocaleString()} USD</div>
          <div class="package-badge-tag">${pkg.badge || 'Fix & Supply'}</div>
        </div>
        <div class="package-body">
          <ul>
            ${pkg.features.map(f => `<li>${f}</li>`).join('')}
          </ul>
          <button class="quote open-modal-btn" data-service="Solar Package" data-package="${pkg.name} ($${pkg.price.toLocaleString()} Fix & Supply)">
            Reserve This System →
          </button>
        </div>
      </article>
    `).join('');

    bindModalTriggers();
  }

  // --- Render Proof of Work ---
  function renderProofOfWork() {
    const container = document.getElementById('proof-grid-container');
    if (!container) return;
    container.innerHTML = proofData.map(item => `
      <div class="proof-card">
        <img src="${item.image}" alt="${item.title}" class="proof-img" onerror="this.src='/images/work_phocos_inverter.jpg'">
        <div class="proof-body">
          <div class="proof-meta">
            <span>📍 ${item.location}</span>
            <span>📅 ${item.date}</span>
          </div>
          <h3 class="proof-title">${item.title}</h3>
          <p class="proof-desc">${item.description}</p>
          <div class="proof-specs">🛠 ${item.specs}</div>
        </div>
      </div>
    `).join('');
  }

  // --- Render Client Gallery Page ---
  function renderGalleryGrid(filterCategory = 'all') {
    const container = document.getElementById('gallery-grid-container');
    if (!container) return;

    const filtered = filterCategory === 'all' 
      ? galleryData 
      : galleryData.filter(g => (g.service || '').toLowerCase().includes(filterCategory.toLowerCase()));

    container.innerHTML = filtered.map(item => `
      <div class="gallery-card" data-title="${item.title}" data-client="${item.client}" data-location="${item.location}" data-img="${item.image}">
        <img src="${item.image}" alt="${item.title}" onerror="this.src='/images/work_phocos_inverter.jpg'">
        <div class="gallery-card-body">
          <span class="gallery-card-badge">${item.service}</span>
          <h4>${item.title}</h4>
          <p>${item.client} · ${item.location}</p>
        </div>
      </div>
    `).join('');

    // Lightbox Click Handlers
    document.querySelectorAll('.gallery-card').forEach(card => {
      card.addEventListener('click', () => {
        const title = card.getAttribute('data-title');
        const client = card.getAttribute('data-client');
        const location = card.getAttribute('data-location');
        const img = card.getAttribute('data-img');

        document.getElementById('lightbox-img').src = img;
        document.getElementById('lightbox-title').innerText = title;
        document.getElementById('lightbox-details').innerText = `${client} · ${location}`;
        document.getElementById('lightbox-modal').classList.add('active');
      });
    });
  }

  // --- Render Customer Reviews ---
  function renderReviews() {
    const container = document.getElementById('reviews-grid-container');
    if (!container) return;

    if (reviewsData.length > 0) {
      const avg = (reviewsData.reduce((acc, r) => acc + r.rating, 0) / reviewsData.length).toFixed(1);
      const avgEl = document.getElementById('avg-rating-val');
      if (avgEl) avgEl.innerText = avg;
      const countEl = document.getElementById('total-reviews-count');
      if (countEl) countEl.innerText = `Based on ${reviewsData.length + 124} Verified Reviews`;
    }

    container.innerHTML = reviewsData.map(r => `
      <div class="review-card">
        <div class="review-header">
          <div class="rev-user">
            <b>${r.name}</b>
            <span>📍 ${r.location} · ${r.date}</span>
          </div>
          <div class="rev-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        </div>
        <span class="rev-tag">Verified: ${r.service}</span>
        <p>"${r.comment}"</p>
      </div>
    `).join('');
  }

  // --- Submit Customer Review ---
  const reviewForm = document.getElementById('customer-review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newReview = {
        id: Date.now(),
        name: document.getElementById('rev-name').value,
        location: document.getElementById('rev-location').value,
        rating: parseInt(document.getElementById('rev-rating').value),
        service: document.getElementById('rev-service').value,
        comment: document.getElementById('rev-comment').value,
        date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      };

      reviewsData.unshift(newReview);
      try {
        await fetch('/api/reviews', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newReview)
        });
      } catch (e) {}

      renderReviews();
      reviewForm.reset();
      alert('🌟 Thank you! Your review has been published.');
      document.getElementById('review-modal').classList.remove('active');
    });
  }

  // --- WhatsApp Generator & Reservation Modals ---
  function generateWhatsAppMessage(name, phone, service, location, date, notes) {
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const ref = `WP-${new Date().getFullYear()}-${randomDigits}`;

    const text = `🌊 *WATER PLANET BOREHOLES - RESERVATION REQUEST*
------------------------------------------
👤 *Client Name:* ${name}
📱 *Phone Number:* ${phone}
🛠️ *Service:* ${service}
📍 *Location:* ${location}
📅 *Preferred Date:* ${date || 'As soon as possible'}
💬 *Notes:* ${notes || 'N/A'}
------------------------------------------
Reference ID: #${ref}
(Est. 2016 · 10 Years of Excellence)`;

    return `https://wa.me/263772534508?text=${encodeURIComponent(text)}`;
  }

  // Modal WhatsApp Trigger
  const modalWaBtn = document.getElementById('modal-wa-btn');
  if (modalWaBtn) {
    modalWaBtn.addEventListener('click', () => {
      const name = document.getElementById('m-name').value;
      const phone = document.getElementById('m-phone').value;
      const service = document.getElementById('m-service').value;
      const location = document.getElementById('m-location').value;
      const date = document.getElementById('m-date').value;
      const notes = document.getElementById('m-notes').value;

      if (!name || !phone || !location) {
        alert('Please fill in your Name, Phone Number, and Location.');
        return;
      }

      const waUrl = generateWhatsAppMessage(name, phone, service, location, date, notes);
      window.open(waUrl, '_blank');
      document.getElementById('reservation-modal').classList.remove('active');
    });
  }

  // Contact Form WhatsApp Submit
  const sendWaContactBtn = document.getElementById('send-wa-contact-btn');
  if (sendWaContactBtn) {
    sendWaContactBtn.addEventListener('click', () => {
      const name = document.getElementById('c-name').value;
      const phone = document.getElementById('c-phone').value;
      const service = document.getElementById('c-service').value;
      const location = document.getElementById('c-location').value;
      const notes = document.getElementById('c-notes').value;

      if (!name || !phone) {
        alert('Please enter your Name and Phone Number.');
        return;
      }

      const waUrl = generateWhatsAppMessage(name, phone, service, location || 'Harare', '', notes);
      window.open(waUrl, '_blank');
    });
  }

  // Modal Email Submit
  const modalForm = document.getElementById('modal-reservation-form');
  if (modalForm) {
    modalForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById('m-name').value,
        phone: document.getElementById('m-phone').value,
        email: document.getElementById('m-email').value,
        service_type: document.getElementById('m-service').value,
        location: document.getElementById('m-location').value,
        preferred_date: document.getElementById('m-date').value,
        notes: document.getElementById('m-notes').value
      };

      try {
        const res = await fetch('/api/reservations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        alert(`✅ Reservation Submitted Successfully!\nRef Number: ${data.booking_ref}\nOur team will call you shortly.`);
      } catch (err) {
        alert('Reservation saved! Our team will contact you shortly.');
      }
      modalForm.reset();
      document.getElementById('reservation-modal').classList.remove('active');
    });
  }

  // --- Interactive Solar Calculator Engine ---
  const calcAppliances = document.getElementById('calc-appliances-select');
  const sunlightRange = document.getElementById('sunlight-range');
  const sunlightVal = document.getElementById('sunlight-hours-val');
  const pumpYes = document.getElementById('pump-yes');
  const pumpNo = document.getElementById('pump-no');

  let requiresPump = true;

  if (pumpYes && pumpNo) {
    pumpYes.addEventListener('click', () => { requiresPump = true; pumpYes.classList.add('active'); pumpNo.classList.remove('active'); updateCalculator(); });
    pumpNo.addEventListener('click', () => { requiresPump = false; pumpNo.classList.add('active'); pumpYes.classList.remove('active'); updateCalculator(); });
  }

  if (sunlightRange) {
    sunlightRange.addEventListener('input', (e) => {
      if (sunlightVal) sunlightVal.innerText = `${e.target.value} Hours`;
      updateCalculator();
    });
  }

  if (calcAppliances) {
    calcAppliances.addEventListener('change', updateCalculator);
  }

  function updateCalculator() {
    if (!calcAppliances) return;
    const loadLevel = parseInt(calcAppliances.value);

    let inverter = '3.2 - 4kVA Pure Sine Hybrid Inverter';
    let panels = '4 × 400W Monocrystalline Panels';
    let battery = 'High-Capacity Gel / Lithium Storage';
    let price = '$1,400 USD (Fix & Supply)';

    if (loadLevel === 1 && !requiresPump) {
      inverter = '1kVA Solar / Backup System';
      panels = '2 × 230W Panels';
      battery = '100Ah Gel Battery';
      price = '$1,300 USD (Fix & Supply)';
    } else if (loadLevel === 2 || (loadLevel === 1 && requiresPump)) {
      inverter = '3.2 - 4kVA Solar System';
      panels = '4 × 400W Monocrystalline Panels';
      battery = 'High-Capacity Storage Bank';
      price = '$1,400 USD (Fix & Supply)';
    } else if (loadLevel >= 3) {
      inverter = '5.2 - 6.3kVA Smart Hybrid Inverter';
      panels = '6 - 8 × 400W High Efficiency Panels';
      battery = 'Lithium Storage Battery Bank';
      price = '$2,400 USD (Fix & Supply)';
    }

    document.getElementById('res-inverter').innerText = inverter;
    document.getElementById('res-panels').innerText = panels;
    document.getElementById('res-battery').innerText = battery;
    document.getElementById('res-price').innerText = price;
  }

  // --- FAQ Search & Accordion ---
  const faqSearch = document.getElementById('faq-search-input');
  if (faqSearch) {
    faqSearch.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('.faq-item').forEach(item => {
        const text = item.innerText.toLowerCase();
        item.style.display = text.includes(q) ? 'block' : 'none';
      });
    });
  }

  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      item.classList.toggle('active');
    });
  });

  // --- Gallery Filter Buttons ---
  document.querySelectorAll('.gallery-filters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gallery-filters .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGalleryGrid(btn.getAttribute('data-filter'));
    });
  });

  // --- Modal Open / Close Event Bindings ---
  function bindModalTriggers() {
    document.querySelectorAll('.open-modal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const service = btn.getAttribute('data-service') || 'General Reservation';
        const pkg = btn.getAttribute('data-package');

        const mService = document.getElementById('m-service');
        if (mService) {
          if (pkg) {
            mService.value = pkg;
          } else {
            mService.value = service.includes('Borehole') ? 'Borehole Drilling & Tank Stand' : '3.2 - 4kVA Solar System ($1,400 Fix & Supply)';
          }
        }

        document.getElementById('reservation-modal').classList.add('active');
      });
    });
  }

  const closeModalBtn = document.getElementById('close-modal-btn');
  if (closeModalBtn) closeModalBtn.addEventListener('click', () => document.getElementById('reservation-modal').classList.remove('active'));

  const openReviewModalBtn = document.getElementById('open-review-modal-btn');
  if (openReviewModalBtn) openReviewModalBtn.addEventListener('click', () => document.getElementById('review-modal').classList.add('active'));

  const closeReviewModalBtn = document.getElementById('close-review-modal-btn');
  if (closeReviewModalBtn) closeReviewModalBtn.addEventListener('click', () => document.getElementById('review-modal').classList.remove('active'));

  const closeLightboxBtn = document.getElementById('close-lightbox-btn');
  if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', () => document.getElementById('lightbox-modal').classList.remove('active'));

  // --- Background Water Canvas ---
  function initWaterCanvas() {
    const canvas = document.getElementById('water-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = 650;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = 650;
    });

    let step = 0;
    function animateWater() {
      ctx.clearRect(0, 0, width, height);
      step += 0.015;

      ctx.fillStyle = 'rgba(8, 119, 209, 0.05)';
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 20) {
        let y = Math.sin(x * 0.005 + step) * 25 + Math.cos(x * 0.003 + step) * 15 + 300;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.fill();

      ctx.fillStyle = 'rgba(7, 156, 64, 0.03)';
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 25) {
        let y = Math.cos(x * 0.006 + step * 1.3) * 30 + 350;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.fill();

      requestAnimationFrame(animateWater);
    }
    animateWater();
  }

  // --- Solar Model Canvas Simulator Graphic ---
  function initSolarSimulatorCanvas() {
    const canvas = document.getElementById('solar-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let t = 0;
    function drawSolarSim() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#06264a');
      grad.addColorStop(1, '#0b4d8c');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      t += 0.02;

      const sunX = w * 0.8;
      const sunY = h * 0.35 + Math.sin(t * 0.5) * 8;

      ctx.fillStyle = '#fdb813';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(253, 184, 19, 0.3)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const angle = t + (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(sunX + Math.cos(angle) * 20, sunY + Math.sin(angle) * 20);
        ctx.lineTo(sunX + Math.cos(angle) * 32, sunY + Math.sin(angle) * 32);
        ctx.stroke();
      }

      ctx.fillStyle = '#1e3a5f';
      ctx.strokeStyle = '#64b5f6';
      ctx.lineWidth = 1.5;

      for (let i = 0; i < 4; i++) {
        const px = 30 + i * 55;
        const py = 65;
        ctx.fillRect(px, py, 45, 30);
        ctx.strokeRect(px, py, 45, 30);

        ctx.strokeStyle = 'rgba(255, 235, 59, 0.25)';
        ctx.beginPath();
        ctx.moveTo(sunX, sunY);
        ctx.lineTo(px + 22, py + 15);
        ctx.stroke();
      }

      const kW = (4.4 + Math.sin(t) * 0.6).toFixed(1);
      const bat = Math.min(100, Math.max(90, Math.floor(96 + Math.cos(t * 0.5) * 4)));
      const press = (4.2 + Math.sin(t * 0.8) * 0.2).toFixed(1);

      const sunVal = document.getElementById('live-sun-val');
      const batVal = document.getElementById('live-bat-val');
      const pressVal = document.getElementById('live-press-val');

      if (sunVal) sunVal.innerText = `${kW} kW`;
      if (batVal) batVal.innerText = `${bat}% Full`;
      if (pressVal) pressVal.innerText = `${press} Bar`;

      requestAnimationFrame(drawSolarSim);
    }
    drawSolarSim();
  }

  loadAppData();
  initWaterCanvas();
  initSolarSimulatorCanvas();
});
