let designs = [];
let activeDesignIdx = 0;
let activeBudget = 'medium';

async function fetchDesigns() {
    try {
        const response = await fetch('/api/designs');
        designs = await response.json();
        updateUI();
    } catch (error) {
        console.error('Error fetching designs:', error);
    }
}

function updateUI() {
    if (designs.length === 0) return;
    const design = designs[activeDesignIdx];
    const budget = design.budgets[activeBudget];

    document.getElementById('design-title').textContent = design.title;
    document.getElementById('design-description').value = design.description;
    document.getElementById('stat-fabric').value = design.fabric;
    document.getElementById('stat-audience').value = design.audience;
    document.getElementById('stat-cost').value = design.cost;
    document.getElementById('stat-season').value = design.season;
    document.getElementById('design-usp').value = design.usp;
    document.getElementById('design-image').src = design.image;
    
    document.getElementById('budget-label').textContent = budget.label;
    document.getElementById('budget-description').value = budget.desc;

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

async function saveDesign() {
    const saveBtn = document.getElementById('save-btn');
    const originalText = saveBtn.textContent;
    saveBtn.textContent = 'Saving...';
    saveBtn.disabled = true;

    try {
        const response = await fetch(`/api/designs/${activeDesignIdx}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(designs[activeDesignIdx])
        });
        const result = await response.json();
        if (result.success) {
            saveBtn.textContent = 'Saved!';
            setTimeout(() => {
                saveBtn.textContent = originalText;
                saveBtn.disabled = false;
            }, 2000);
        }
    } catch (error) {
        console.error('Error saving design:', error);
        saveBtn.textContent = 'Error!';
        saveBtn.disabled = false;
    }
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

document.getElementById('save-btn').addEventListener('click', saveDesign);

// Sync manual typing to local data array
const addSyncListener = (id, field, nestedField = null) => {
    document.getElementById(id).addEventListener('input', (e) => {
        if (nestedField) {
            designs[activeDesignIdx].budgets[activeBudget][nestedField] = e.target.value;
        } else {
            designs[activeDesignIdx][field] = e.target.value;
        }
    });
};

addSyncListener('design-description', 'description');
addSyncListener('stat-fabric', 'fabric');
addSyncListener('stat-audience', 'audience');
addSyncListener('stat-cost', 'cost');
addSyncListener('stat-season', 'season');
addSyncListener('design-usp', 'usp');
addSyncListener('budget-description', null, 'desc');

// Init
fetchDesigns();
