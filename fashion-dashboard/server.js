const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const designs = [
    {
        title: "Neo-Khadi Urban Navigator",
        description: "An oversized, utility-focused ensemble. Features a boxy 'Safari Kurta' jacket with asymmetrical pockets and multi-strap detailing.",
        fabric: "Khadi-Denim Blend",
        audience: "Gen Z, 18-32",
        cost: "Medium",
        season: "All-Season",
        usp: "Transforms traditional handloom into a futuristic techwear aesthetic.",
        image: "img1.png",
        budgets: {
            low: {
                label: "Low Budget",
                desc: "Power-loom cotton with printed Ikat patterns. Simplified pocket structures to reduce CMT costs."
            },
            medium: {
                label: "Medium Budget",
                desc: "Genuine handloom Khadi-cotton. Laser-cut utility pockets. Reinforced stitching and designer hardware."
            },
            high: {
                label: "High Budget",
                desc: "Organic Indigo-dyed Khadi-Silk blend. Custom-branded metal hardware. Hand-embroidered 'tech' motifs."
            }
        }
    },
    {
        title: "Metallic Petal Wrap",
        description: "A pre-draped 'Saree-Trench' hybrid. A midi-length dress with a structural corset bodice that flows into a pleated saree-style drape.",
        fabric: "Metallic Tissue Silk",
        audience: "Professionals, 25-40",
        cost: "High",
        season: "Festive/Wedding",
        usp: "The '60-second Saree'—elegance of a saree with the ease of a zipper-close dress.",
        image: "img2.png",
        budgets: {
            low: {
                label: "Low Budget",
                desc: "Lurex-blended polyester. Printed metallic effect. Standard smocked back for fit flexibility."
            },
            medium: {
                label: "Medium Budget",
                desc: "Viscose-Silk blend. Molded internal cups for the bodice. Machine-pleated drapes."
            },
            high: {
                label: "High Budget",
                desc: "Pure Mulberry Silk with metallic threads. Hand-boned corset. Custom Zardozi embroidery."
            }
        }
    },
    {
        title: "Zen-Chikan Blazer",
        description: "Deconstructed Korean-style boxy blazer with wide-leg 'Dhoti-Trousers'. Minimalist tonal Chikankari on lapels.",
        fabric: "Linen-Tencel",
        audience: "Corporate Leaders",
        cost: "Medium",
        season: "Summer/Spring",
        usp: "Elevates heavy traditional embroidery into a subtle 'Quiet Luxury' detail.",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000",
        budgets: {
            low: {
                label: "Low Budget",
                desc: "Cotton-poly blend blazer. Machine-embroidered Chikan-style lace patches on cuffs."
            },
            medium: {
                label: "Medium Budget",
                desc: "Pure Linen. Hand-guided machine embroidery. Half-elasticated waistband."
            },
            high: {
                label: "High Budget",
                desc: "Premium Italian Linen-Silk. Authentic hand-done Chikankari from Lucknow."
            }
        }
    },
    {
        title: "Cyber-Bandhani Bolero",
        description: "Sheer, cropped bolero jacket with ultra-long sleeves. Merges Cyber-Punk with rural Indian tie-dye.",
        fabric: "Power-Mesh",
        audience: "Gen Z, Festival Goers",
        cost: "Low",
        season: "Music Festival",
        usp: "Digital Bandhani prints mixed with mesh panels for a viral 'Tech-Ethnic' look.",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000",
        budgets: {
            low: {
                label: "Low Budget",
                desc: "Digital printed mesh. Standard overlock seams. Polyester-nylon blend."
            },
            medium: {
                label: "Medium Budget",
                desc: "Tie-dyed mesh. Flatlock comfort seams. Reflective piping for visibility."
            },
            high: {
                label: "High Budget",
                desc: "Hand-clamped Bandhani on silk-mesh. Integrated LED-fiber optic piping."
            }
        }
    }
];

app.get('/api/designs', (req, res) => {
    res.json(designs);
});

app.put('/api/designs/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (id >= 0 && id < designs.length) {
        designs[id] = { ...designs[id], ...req.body };
        res.json({ success: true, message: 'Design updated successfully', design: designs[id] });
    } else {
        res.status(404).json({ success: false, message: 'Design not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
