const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const OWNER_EMAIL = process.env.OWNER_EMAIL || 'waterplanet06@gmail.com';

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

function readDbFile(filename, defaultData = []) {
  const filePath = path.join(dataDir, filename);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), 'utf8');
    return defaultData;
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (e) {
    return defaultData;
  }
}

function writeDbFile(filename, data) {
  const filePath = path.join(dataDir, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// Updated Standard Packages (Fixed & Supplied)
const standardPackages = [
  { id: '1kva-backup', category: 'backup', name: '1kVA Backup System', subtitle: 'BACKUP SYSTEM', price: 650, badge: 'Fix & Supply', features: ['1000W UPS inverter', '100Ah battery', 'Complete wiring & installation', 'Lights, TV, WiFi & laptops', 'Fan & chargers'] },
  { id: '1kva-solar', category: 'solar', name: '1kVA Solar System', subtitle: 'SOLAR SYSTEM', price: 1300, badge: 'Fix & Supply', features: ['1000W MUST hybrid inverter', '100Ah gel battery', '2 × 230W solar panels', 'Full accessories & mounting', 'Lights, TV, WiFi & laptops'] },
  { id: '3kva-solar', category: 'solar', name: '3.2 - 4kVA Solar System', subtitle: 'SOLAR SYSTEM', price: 1400, badge: 'Fix & Supply', features: ['3.2 - 4kVA Pure Sine Inverter', 'High-capacity battery storage', 'High-wattage solar panel array', 'Borehole pump compatible', 'Fix and supply included'] },
  { id: '5kva-solar', category: 'highpower', name: '5.2 - 6.3kVA Solar System', subtitle: 'HIGH POWER SOLAR', price: 2400, badge: 'Fix & Supply', features: ['5.2 - 6.3kVA Smart Hybrid Inverter', 'Lithium energy storage bank', 'Heavy-duty solar panel array', 'Runs entire home & borehole pumps', 'Fix and supply included'] }
];

// Evidence of Works Done (Using Real User Photos)
const evidenceOfWork = [
  {
    id: 1,
    title: 'Phocos PSW-H Hybrid Inverter Installation',
    location: 'Borrowdale, Harare',
    date: 'Completed Installation',
    image: '/images/work_phocos_inverter.jpg',
    description: 'Neat indoor installation of Phocos PSW-H Pure Sine Wave Hybrid Inverter system with digital LCD power telemetry and distribution panel.',
    specs: 'Phocos PSW-H Hybrid Inverter, Smart Solar Charge Controller'
  },
  {
    id: 2,
    title: 'Water Storage Tank Tower & Pressure System',
    location: 'Mount Pleasant, Harare',
    date: 'Completed Installation',
    image: '/images/work_water_tank_pressure.jpg',
    description: 'Heavy-duty brick water tank stand with blue pressure vessel, automated pressure switch, and professional piping for consistent water flow.',
    specs: 'High-Capacity Tank Stand, Automated Pressure Tank & Valves'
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

// Client Gallery (Using Real User Photos)
const clientGallery = [
  { id: 1, title: 'Satisfied Clients Receiving Fresh Water', client: 'Mr. & Mrs. Chiweshe', location: 'Harare, Zimbabwe', image: '/images/work_client_tank_tap.jpg', service: 'Borehole & Tank Stand' },
  { id: 2, title: 'Phocos Hybrid Inverter Setup', client: 'Borrowdale Residency', location: 'Borrowdale, Harare', image: '/images/work_phocos_inverter.jpg', service: 'Inverter & Battery' },
  { id: 3, title: 'Tank Stand & Pressure Pump Unit', client: 'Mount Pleasant Site', location: 'Mount Pleasant, Harare', image: '/images/work_water_tank_pressure.jpg', service: 'Plumbing & Tank' },
  { id: 4, title: 'Geophysical Hydrogeological Survey', client: 'Avondale Estate', location: 'Avondale, Harare', image: '/images/work_geophysical_survey.jpg', service: 'Borehole Siting' },
  { id: 5, title: 'Ground Solar Panel Array', client: 'Farm Commercial Site', location: 'Harare South', image: '/images/work_solar_panels_ground.jpg', service: 'Solar System' },
  { id: 6, title: 'Roof Installation by Water Planet Engineers', client: 'Highlands Home', location: 'Highlands, Harare', image: '/images/work_solar_panel_installation.jpg', service: 'Solar Panel Array' }
];

// Customer Reviews
const customerReviews = [
  { id: 1, name: 'Kudzai Moyo', location: 'Borrowdale, Harare', rating: 5, date: 'August 2026', service: '5.2 - 6.3kVA Solar System', comment: 'Water Planet installed our 5.2 - 6.3kVA solar system with the Phocos inverter flawlessly! We have zero power outages now. Fix and supply price was great.' },
  { id: 2, name: 'Farai Chitate', location: 'Mount Pleasant, Harare', rating: 5, date: 'July 2026', service: 'Borehole & Tank Stand', comment: 'Loved the brick tank stand and pressure pump installation! Solid workmanship and friendly engineers.' },
  { id: 3, name: 'Tendai Gumbo', location: 'Avondale, Harare', rating: 5, date: 'June 2026', service: '3.2 - 4kVA Solar System', comment: 'Installed the 3.2 - 4kVA system at $1.4k fix and supply. Honest pricing, excellent customer service, and reliable solar energy.' },
  { id: 4, name: 'Sarah van Zyl', location: 'Highlands, Harare', rating: 5, date: 'May 2026', service: 'Geophysical Water Siting', comment: 'Their geophysical survey map was spot on! Found water exactly where they mapped it.' }
];

// Always save clean default datasets
writeDbFile('packages.json', standardPackages);
writeDbFile('proof_of_work.json', evidenceOfWork);
writeDbFile('gallery.json', clientGallery);
writeDbFile('reviews.json', customerReviews);
writeDbFile('reservations.json', readDbFile('reservations.json', []));

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const createTransporter = () => {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_PORT === '465',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return null;
};

async function sendReservationNotification(reservation) {
  const transporter = createTransporter();
  const ownerHtml = `
    <div style="font-family: Arial, sans-serif; background: #f4f8fb; padding: 25px; color: #10233d;">
      <div style="max-width: 600px; margin: auto; background: white; border-radius: 16px; padding: 30px; border-top: 5px solid #0877d1;">
        <h2 style="color: #063b78;">🌊 New Reservation Request</h2>
        <p><strong>Booking Ref:</strong> ${reservation.booking_ref}</p>
        <p><strong>Client Name:</strong> ${reservation.name}</p>
        <p><strong>Phone:</strong> ${reservation.phone}</p>
        <p><strong>Service Requested:</strong> ${reservation.service_type}</p>
        <p><strong>Location:</strong> ${reservation.location}</p>
        <p><strong>Notes:</strong> ${reservation.notes}</p>
      </div>
    </div>
  `;

  if (transporter) {
    try {
      await transporter.sendMail({
        from: `"Water Planet Web Portal" <noreply@waterplanet.co.zw>`,
        to: OWNER_EMAIL,
        subject: `New Reservation [${reservation.booking_ref}] - ${reservation.name}`,
        html: ownerHtml,
      });
    } catch (err) {
      console.error('[Email Error]', err.message);
    }
  }
}

// --- API ENDPOINTS ---

// GET All App Data
app.get('/api/data', (req, res) => {
  res.json({
    success: true,
    packages: readDbFile('packages.json', standardPackages),
    proofOfWork: readDbFile('proof_of_work.json', evidenceOfWork),
    gallery: readDbFile('gallery.json', clientGallery),
    reviews: readDbFile('reviews.json', customerReviews),
  });
});

// Submit Customer Review
app.post('/api/reviews', (req, res) => {
  const { name, location, rating, service, comment } = req.body;
  if (!name || !comment || !rating) {
    return res.status(400).json({ success: false, error: 'Name, rating, and review comment are required.' });
  }
  const reviews = readDbFile('reviews.json', customerReviews);
  const newReview = {
    id: Date.now(),
    name,
    location: location || 'Harare, Zimbabwe',
    rating: parseInt(rating) || 5,
    date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    service: service || 'Water Planet Service',
    comment
  };
  reviews.unshift(newReview);
  writeDbFile('reviews.json', reviews);
  res.status(201).json({ success: true, message: 'Review submitted successfully!', review: newReview });
});

// Submit Reservation Request
app.post('/api/reservations', (req, res) => {
  const { name, phone, email, service_type, package_name, preferred_date, location, notes } = req.body;

  if (!name || !phone || !service_type) {
    return res.status(400).json({ success: false, error: 'Name, phone number, and service type are required.' });
  }

  const dbData = readDbFile('reservations.json', []);
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const booking_ref = `WP-${new Date().getFullYear()}-${randomDigits}`;

  const newReservation = {
    id: Date.now(),
    booking_ref,
    name,
    phone,
    email: email || '',
    service_type,
    package_name: package_name || '',
    preferred_date: preferred_date || '',
    location: location || '',
    notes: notes || '',
    status: 'Pending',
    created_at: new Date().toISOString()
  };

  dbData.unshift(newReservation);
  writeDbFile('reservations.json', dbData);
  sendReservationNotification(newReservation);

  res.status(201).json({
    success: true,
    message: 'Reservation submitted successfully!',
    booking_ref,
    reservation: newReservation
  });
});

// Serve Single Page Application & Fallbacks
app.get('*', (req, res) => {
  const reqPath = req.path;
  if (reqPath === '/gallery' || reqPath === '/gallery.html') {
    return res.sendFile(path.join(__dirname, 'public', 'gallery.html'));
  }
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`🚀 Water Planet Boreholes App running at http://localhost:${PORT}`);
  console.log(`=================================================`);
});
