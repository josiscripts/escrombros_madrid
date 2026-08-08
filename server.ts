import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Ensure persistent storage directory exists
const dataDir = path.join(process.cwd(), '.data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const prefsFile = path.join(dataDir, 'user_preferences.json');
const contactsFile = path.join(dataDir, 'contacts.json');
const quotesFile = path.join(dataDir, 'quotes.json');

// Helper DB readers & writers
function readJson(filePath: string, defaultData: any) {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data);
    }
  } catch (e) {
    console.error(`Error reading ${filePath}:`, e);
  }
  return defaultData;
}

function writeJson(filePath: string, data: any) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (e) {
    console.error(`Error writing ${filePath}:`, e);
  }
}

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// User Preferences API (Cookie settings & theme/language)
app.get('/api/preferences', (req, res) => {
  const prefs = readJson(prefsFile, {
    theme: 'light',
    language: 'es',
    cookies: {
      essential: true,
      analytics: false,
      marketing: false,
      decided: false
    },
    updatedAt: null
  });
  res.json(prefs);
});

app.post('/api/preferences', (req, res) => {
  const current = readJson(prefsFile, {});
  const updated = {
    ...current,
    ...req.body,
    updatedAt: new Date().toISOString()
  };
  writeJson(prefsFile, updated);
  res.json({ success: true, preferences: updated });
});

// Contact Form API
app.get('/api/contact', (req, res) => {
  const contacts = readJson(contactsFile, []);
  res.json(contacts);
});

app.post('/api/contact', (req, res) => {
  const { nombre, email, telefono, mensaje, distrito, tipoEscombro, aceptaPrivacidad, aceptaComercial } = req.body;

  if (!nombre || !email || !mensaje || !aceptaPrivacidad) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  const contacts = readJson(contactsFile, []);
  const newSubmission = {
    id: 'lead_' + Date.now(),
    nombre,
    email,
    telefono: telefono || '',
    distrito: distrito || 'Madrid Centro',
    tipoEscombro: tipoEscombro || 'General',
    mensaje,
    aceptaPrivacidad: Boolean(aceptaPrivacidad),
    aceptaComercial: Boolean(aceptaComercial),
    createdAt: new Date().toISOString()
  };

  contacts.push(newSubmission);
  writeJson(contactsFile, contacts);

  console.log('New Contact Lead Received:', newSubmission);

  res.json({
    success: true,
    message: 'Formulario recibido correctamente. Ramón te contactará en breve.',
    submissionId: newSubmission.id
  });
});

// Instant Quote Calculation API
app.post('/api/quotes', (req, res) => {
  const { volumeM3, floorLevel, hasElevator, wasteType, urgency } = req.body;

  const m3 = Number(volumeM3) || 1;
  let basePricePerM3 = 35; // base rate per m3 in EUR

  if (wasteType === 'metal') basePricePerM3 = 25; // scrap iron/metals discount
  if (wasteType === 'muebles') basePricePerM3 = 30;
  if (wasteType === 'pesado') basePricePerM3 = 40; // concrete/tiles

  let totalEstimate = m3 * basePricePerM3;

  // Floor difficulty factor if no elevator
  if (!hasElevator && floorLevel > 0) {
    totalEstimate += floorLevel * 15;
  }

  if (urgency === 'immediato') {
    totalEstimate *= 1.15; // 15% rush priority surcharge
  }

  const finalPrice = Math.max(50, Math.round(totalEstimate)); // minimum service 50 EUR

  const quotes = readJson(quotesFile, []);
  const quoteEntry = {
    id: 'quote_' + Date.now(),
    request: { volumeM3: m3, floorLevel, hasElevator, wasteType, urgency },
    estimatedEUR: finalPrice,
    createdAt: new Date().toISOString()
  };

  quotes.push(quoteEntry);
  writeJson(quotesFile, quotes);

  res.json({
    success: true,
    estimatedEUR: finalPrice,
    currency: 'EUR',
    disclaimer: 'Presupuesto estimado aproximado. Ramón confirma el precio final in situ o por foto sin compromiso.'
  });
});

// Vite Development or Production Server Static Middleware
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
