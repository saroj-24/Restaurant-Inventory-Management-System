import fs from 'fs';
import path from 'path';
import https from 'https';

const IMAGES: Record<string, string> = {
    'tomato':        'https://images.unsplash.com/photo-1546470427-e26264be0b07?w=200&q=80&fit=crop',
    'milk':          'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&q=80&fit=crop',
    'flour':         'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200&q=80&fit=crop',
    'chicken':       'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=200&q=80&fit=crop',
    'rice':          'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&q=80&fit=crop',
    'onion':         'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=200&q=80&fit=crop',
    'butter':        'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=200&q=80&fit=crop',
    'pasta':         'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=200&q=80&fit=crop',
    'eggs':          'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=200&q=80&fit=crop',
    'salt':          'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=200&q=80&fit=crop',
    'olive-oil':     'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&q=80&fit=crop',
    'garlic':        'https://images.unsplash.com/photo-1591189863430-ab87e120f312?w=200&q=80&fit=crop',
    'cheese':        'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=200&q=80&fit=crop',
    'lettuce':       'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=200&q=80&fit=crop',
    'soy-sauce':     'https://images.unsplash.com/photo-1612532275214-e4ca76d0e4d1?w=200&q=80&fit=crop',
    'potato':        'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=200&q=80&fit=crop',
    'pepper':        'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=200&q=80&fit=crop',
    'sugar':         'https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80&fit=crop',
    'wine':          'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=200&q=80&fit=crop',
    'breadcrumbs':   'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80&fit=crop',
    'honey':         'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=200&q=80&fit=crop',
    'lemon':         'https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=200&q=80&fit=crop',
    'yogurt':        'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=80&fit=crop',
    'cilantro':      'https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=200&q=80&fit=crop',
    'tomato-sauce':  'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=200&q=80&fit=crop',
    'vinegar':       'https://images.unsplash.com/photo-1585837575652-267c041d77d4?w=200&q=80&fit=crop',
    'baking-powder': 'https://images.unsplash.com/photo-1614255912059-3aa9e58c7439?w=200&q=80&fit=crop',
    'mushrooms':     'https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=200&q=80&fit=crop',
    'orange-juice':  'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=200&q=80&fit=crop',
    'heavy-cream':   'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&q=80&fit=crop',
    'beef-mince':    'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=200&q=80&fit=crop',
    'basmati-rice':  'https://images.unsplash.com/photo-1536304993881-ff86e0c9c4e1?w=200&q=80&fit=crop',
    'chili-flakes':  'https://images.unsplash.com/photo-1583119022894-919a68a3d0e3?w=200&q=80&fit=crop',
    'coconut-milk':  'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200&q=80&fit=crop',
    'spinach':       'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&q=80&fit=crop',
    'parmesan':      'https://images.unsplash.com/photo-1559561853-08451507cbe7?w=200&q=80&fit=crop',
    'cornstarch':    'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200&q=80&fit=crop',
    'sesame-oil':    'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&q=80&fit=crop',
    'basil':         'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=200&q=80&fit=crop',
};

const OUTPUT_DIR = path.join(__dirname, '../assets/images/inventory');

const download = (url: string, dest: string): Promise<void> =>
    new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, res => {
            if (res.statusCode === 301 || res.statusCode === 302) {
                file.close();
                fs.unlinkSync(dest);
                download(res.headers.location!, dest).then(resolve).catch(reject);
                return;
            }
            res.pipe(file);
            file.on('finish', () => { file.close(); resolve(); });
        }).on('error', err => {
            fs.unlinkSync(dest);
            reject(err);
        });
    });

async function run(): Promise<void> {
    if (!fs.existsSync(OUTPUT_DIR)) {
        fs.mkdirSync(OUTPUT_DIR, { recursive: true });
        console.log('Created directory:', OUTPUT_DIR);
    }

    for (const [name, url] of Object.entries(IMAGES)) {
        const dest = path.join(OUTPUT_DIR, `${name}.png`);
        if (fs.existsSync(dest)) {
            console.log(`Skipped  ${name}.png (already exists)`);
            continue;
        }
        try {
            await download(url, dest);
            console.log(`Downloaded ${name}.png`);
        } catch (err) {
            console.error(`Failed   ${name}.png:`, err);
        }
    }

    console.log('\nDone!');
}

run();