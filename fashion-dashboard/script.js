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
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000", /* Placeholder */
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
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000", /* Placeholder */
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

let activeDesignIdx = 0;
let activeBudget = 'medium';

function updateUI() {
    const design = designs[activeDesignIdx];
    const budget = design.budgets[activeBudget];

    document.getElementById('design-title').textContent = design.title;
    document.getElementById('design-description').textContent = design.description;
    document.getElementById('stat-fabric').textContent = design.fabric;
    document.getElementById('stat-audience').textContent = design.audience;
    document.getElementById('stat-cost').textContent = design.cost;
    document.getElementById('stat-season').textContent = design.season;
    document.getElementById('design-usp').textContent = design.usp;
    document.getElementById('design-image').src = design.image;
    
    document.getElementById('budget-label').textContent = budget.label;
    document.getElementById('budget-description').textContent = budget.desc;

    // Update active nav
    document.querySelectorAll('.nav-item').forEach((item, idx) => {
        item.classList.toggle('active', idx === activeDesignIdx);
    });

    // Update active budget btn
    document.querySelectorAll('.budget-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.budget === activeBudget);
    });

    // Simple animation trigger
    const content = document.querySelector('.content');
    content.classList.remove('content-fade');
    void content.offsetWidth; // Trigger reflow
    content.classList.add('content-fade');
}

// Event Listeners
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        activeDesignIdx = parseInt(item.dataset.design);
        updateUI();
    });
});

document.querySelectorAll('.budget-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        activeBudget = btn.dataset.budget;
        updateUI();
    });
});

// Init
updateUI();
