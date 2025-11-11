document.getElementById('year').textContent = new Date().getFullYear();

const input = document.getElementById('imgInput');
const preview = document.getElementById('previewBox');
const resultPanel = document.getElementById('resultPanel');

const PEST_DB = {
  'Aphid': {
    pesticide: 'Imidacloprid 17.8% SL',
    moa: 'Neonicotinoid — nicotinic acetylcholine receptor agonist',
    dilution: '0.3 ml per litre of water (check label)',
    notes: 'Rotate MoA to delay resistance; avoid during flowering (protect pollinators).',
    icon: '🐛'
  },
  'Caterpillar': {
    pesticide: 'Emamectin Benzoate 5% SG',
    moa: 'Avermectin derivative — chloride channel activation',
    dilution: '0.4 g per litre (check crop label)',
    notes: 'Target early instars; ensure good coverage on leaf undersides.',
    icon: '🦋'
  },
  'Mealybug': {
    pesticide: 'Buprofezin 25% SC',
    moa: 'Chitin synthesis inhibitor (IGR)',
    dilution: '1 ml per litre (verify crop-specific label)',
    notes: 'Use adjuvant/spreader; remove ant colonies that protect mealybugs.',
    icon: '🪳'
  },
  'Whitefly': {
    pesticide: 'Spirotetramat 22.9% w/v (OD)',
    moa: 'Tetramic acid derivative — lipid biosynthesis inhibitor',
    dilution: '0.6 ml per litre (check label)',
    notes: 'Systemic action; combine with yellow sticky traps for monitoring.',
    icon: '🦟'
  },
  'Leaf Miner': {
    pesticide: 'Abamectin 1.9% EC',
    moa: 'Chloride channel activation (avermectin)',
    dilution: '0.5 ml per litre (check label)',
    notes: 'Spray at first sign of mines; avoid overuse to prevent resistance.',
    icon: '🕳️'
  }
};

input.addEventListener('change', function(){
  const file = this.files?.[0];
  if(!file){ preview.textContent = 'No image selected'; return; }
  const url = URL.createObjectURL(file);
  preview.innerHTML = `<img src='${url}' alt='preview' />`;
  resultPanel.innerHTML = `<div class="empty muted">Ready. Click “Run Detection”.</div>`;
});

function resetDemo(){
  input.value = '';
  preview.textContent = 'No image selected';
  resultPanel.innerHTML = `<div class="empty muted">Results will appear here after detection.</div>`;
}

function simulateDetection(){
  const pests = Object.keys(PEST_DB);
  const label = pests[Math.floor(Math.random()*pests.length)];
  const confidence = (80 + Math.random()*19).toFixed(1);
  return { label, confidence };
}

function detectImage(){
  const file = input.files?.[0];
  if(!file){
    alert('Please upload an image first.');
    return;
  }

  resultPanel.innerHTML = `<div class="empty muted">Analyzing image…</div>`;
  setTimeout(()=>{
    const det = simulateDetection();
    const kb = PEST_DB[det.label];
    renderResult(det, kb);
  }, 1000);
}

function renderResult(det, kb){
  const html = `
    <div class="result">
      <div style="font-size:46px; display:flex; align-items:center; justify-content:center">${kb.icon}</div>
      <div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap">
          <h3 style="margin:0">Pest detected: ${det.label}</h3>
          <span class="badge ok">Confidence ${det.confidence}%</span>
        </div>
        <div class="kv" style="margin-top:8px">
          <div class="k">Pesticide</div><div class="v">${kb.pesticide}</div>
          <div class="k">Mode of Action</div><div class="v">${kb.moa}</div>
          <div class="k">Suggested Dilution</div><div class="v">${kb.dilution}</div>
          <div class="k">Notes</div><div class="v">${kb.notes}</div>
        </div>
        <div style="margin-top:10px" class="muted">
          ⚠️ Always read and follow the product label and local regulations. Use PPE. Consider IPM and rotate modes of action.
        </div>
      </div>
    </div>
  `;
  resultPanel.innerHTML = html;
}
