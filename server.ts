import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();
  app.use(express.json());

  // In-memory / file store for enquiries
  const enquiriesFile = path.resolve(__dirname, 'enquiries.json');
  
  let enquiries: any[] = [];
  if (fs.existsSync(enquiriesFile)) {
    try {
      enquiries = JSON.parse(fs.readFileSync(enquiriesFile, 'utf-8'));
    } catch {
      enquiries = [];
    }
  }

  // API Enquiries POST
  app.post('/api/enquiries', (req, res) => {
    const newEnquiry = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: req.body.createdAt || new Date().toISOString()
    };
    enquiries.unshift(newEnquiry);
    try {
      fs.writeFileSync(enquiriesFile, JSON.stringify(enquiries, null, 2));
    } catch (err) {
      console.error('Failed to save enquiry to file:', err);
    }
    res.status(201).json({ success: true, enquiry: newEnquiry });
  });

  // API Enquiries GET
  app.get('/api/enquiries', (req, res) => {
    res.json(enquiries);
  });

  return app;
}

if (process.env.NODE_ENV !== 'test') {
  const app = createApp();
  const PORT = process.env.PORT || 3000;
  
  // If Vite middleware is needed in dev
  import('vite').then(async ({ createServer }) => {
    if (process.env.NODE_ENV !== 'production') {
      const vite = await createServer({
        server: { middlewareMode: true }
      });
      app.use(vite.middlewares);
    } else {
      app.use(express.static(path.resolve(__dirname, 'dist')));
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  });
}
