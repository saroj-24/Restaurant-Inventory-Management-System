import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import inventoryRoutes from './routes/inventory';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI =
    process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant_inventory';

app.use(cors());
app.use(express.json());

const imagesPath = path.join(__dirname, 'assets/images');
console.log('Serving images from:', imagesPath);
app.use('/images', express.static(imagesPath));
app.use('/api/inventory', inventoryRoutes);

app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log('MongoDB Connected');
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
            console.log(`Inventory API: http://localhost:${PORT}/api/inventory`);
            console.log(`Images:        http://localhost:${PORT}/images/inventory/tomato.png`);
            console.log(`Reorder Plan:  http://localhost:${PORT}/api/inventory/reorder-plan`);
        });
    })
    .catch((err) => {
        console.error('MongoDB connection failed:', err);
        process.exit(1);
    });

export default app;
