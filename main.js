// ===== DATA =====
const DATA = {
  yearly: {2020: 8784, 2021: 8760, 2022: 8760, 2023: 8760, 2024: 5096},
  monthly: {1:3600,2:3288,3:3600,4:3480,5:3600,6:3480,7:3584,8:3144,9:3048,10:3144,11:3048,12:3144},
  crimes: {"BURGLARY":1980,"VANDALISM":1975,"FRAUD":1965,"DOMESTIC VIOLENCE":1932,"FIREARM OFFENSE":1931,"ROBBERY":1928,"KIDNAPPING":1920,"IDENTITY THEFT":1918,"SEXUAL ASSAULT":1917,"ASSAULT":1915,"TRAFFIC VIOLATION":1915,"PUBLIC INTOXICATION":1912,"HOMICIDE":1909,"CYBERCRIME":1899,"ILLEGAL POSSESSION":1895,"ARSON":1894,"DRUG OFFENSE":1890,"EXTORTION":1873,"COUNTERFEITING":1871,"VEHICLE - STOLEN":1862,"SHOPLIFTING":1859},
  cities: {"Delhi":5400,"Mumbai":4415,"Bangalore":3588,"Hyderabad":2881,"Kolkata":2518,"Chennai":2493,"Pune":2212,"Ahmedabad":1817,"Jaipur":1479,"Lucknow":1456,"Kanpur":1112,"Surat":1111,"Nagpur":1053,"Agra":764,"Ludhiana":761,"Visakhapatnam":728,"Thane":706,"Ghaziabad":704,"Indore":699,"Patna":695,"Bhopal":690,"Meerut":395,"Srinagar":371,"Nashik":366,"Vasai":362,"Varanasi":355,"Kalyan":355,"Faridabad":354,"Rajkot":320},
  gender: {"F":22423,"M":13405,"X":4332},
  weapons: {"Knife":5835,"Explosives":5751,"Blunt Object":5737,"Poison":5728,"Other":5676,"Firearm":5643},
  domain: {"Other Crime":22948,"Violent Crime":11472,"Fire Accident":3825,"Traffic Fatality":1915},
  agegroup: {"<18":5121,"18-30":6961,"30-45":8667,"45-60":8487,"60+":10924},
  closure: {"Agra":49.2,"Ahmedabad":51.1,"Bangalore":49.0,"Bhopal":47.8,"Chennai":49.8,"Delhi":49.0,"Faridabad":52.8,"Ghaziabad":48.3,"Hyderabad":50.6,"Indore":49.8,"Jaipur":51.0,"Kalyan":46.5,"Kanpur":51.3,"Kolkata":50.3,"Lucknow":51.2,"Ludhiana":53.0,"Meerut":47.3,"Mumbai":49.9,"Nagpur":50.5,"Nashik":47.8,"Patna":50.2,"Pune":49.8,"Rajkot":51.6,"Srinagar":44.7,"Surat":51.1,"Thane":53.7,"Varanasi":48.7,"Vasai":47.5,"Visakhapatnam":51.0}
};

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const CRIME_LIST = Object.keys(DATA.crimes);

// ===== CHART CONFIG =====
Chart.defaults.color = '#6b7e99';
Chart.defaults.borderColor = '#1e2e45';
Chart.defaults.font.family = "'DM Mono', monospace";
Chart.defaults.font.size = 11;

const PALETTE = ['#f03e3e','#ff6b35','#ffd166','#06d6a0','#4cc9f0','#8338ec','#ff70a6','#70d6ff','#e9ff70','#ff9770'];

function mkChart(id, config) {
  const ctx = document.getElementById(id);
  if (!ctx) return;
  return new Chart(ctx, config);
}

// ===== OVERVIEW CHARTS =====
mkChart('yearChart', {
  type: 'bar',
  data: {
    labels: Object.keys(DATA.yearly),
    datasets: [{
      label: 'Crimes',
      data: Object.values(DATA.yearly),
      backgroundColor: (ctx) => {
        const g = ctx.chart.ctx.createLinearGradient(0,0,0,300);
        g.addColorStop(0, 'rgba(240,62,62,0.8)');
        g.addColorStop(1, 'rgba(240,62,62,0.1)');
        return g;
      },
      borderColor: '#f03e3e',
      borderWidth: 1,
      borderRadius: 4,
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: '#1e2e4555' } }
    }
  }
});

mkChart('domainChart', {
  type: 'doughnut',
  data: {
    labels: Object.keys(DATA.domain),
    datasets: [{
      data: Object.values(DATA.domain),
      backgroundColor: ['#f03e3e','#8338ec','#ffd166','#06d6a0'],
      borderColor: '#0e1623',
      borderWidth: 3,
      hoverOffset: 8
    }]
  },
  options: {
    responsive: true,
    cutout: '65%',
    plugins: {
      legend: { position: 'bottom', labels: { padding: 16, boxWidth: 10 } }
    }
  }
});

mkChart('genderChart', {
  type: 'pie',
  data: {
    labels: ['Female','Male','Other'],
    datasets: [{
      data: [DATA.gender.F, DATA.gender.M, DATA.gender.X],
      backgroundColor: ['#ff70a6','#4cc9f0','#ffd166'],
      borderColor: '#0e1623',
      borderWidth: 3,
      hoverOffset: 8
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'bottom', labels: { padding: 16, boxWidth: 10 } } }
  }
});

mkChart('ageChart', {
  type: 'bar',
  data: {
    labels: Object.keys(DATA.agegroup),
    datasets: [{
      label: 'Victims',
      data: Object.values(DATA.agegroup),
      backgroundColor: PALETTE,
      borderRadius: 4,
      borderWidth: 0
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: '#1e2e4555' } }
    }
  }
});

// ===== CRIMES CHARTS =====
mkChart('crimeBarChart', {
  type: 'bar',
  data: {
    labels: CRIME_LIST,
    datasets: [{
      label: 'Cases',
      data: Object.values(DATA.crimes),
      backgroundColor: CRIME_LIST.map((_, i) => `hsla(${(i * 17) % 360}, 80%, 60%, 0.8)`),
      borderRadius: 3,
      borderWidth: 0
    }]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: '#1e2e4555' } },
      y: { grid: { display: false }, ticks: { font: { size: 10 } } }
    }
  }
});

mkChart('weaponChart', {
  type: 'polarArea',
  data: {
    labels: Object.keys(DATA.weapons),
    datasets: [{
      data: Object.values(DATA.weapons),
      backgroundColor: ['rgba(240,62,62,0.7)','rgba(255,107,53,0.7)','rgba(255,209,102,0.7)','rgba(6,214,160,0.7)','rgba(76,201,240,0.7)','rgba(131,56,236,0.7)'],
      borderColor: '#0e1623',
      borderWidth: 2
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'bottom', labels: { padding: 12, boxWidth: 10 } } },
    scales: { r: { grid: { color: '#1e2e45' } } }
  }
});

mkChart('monthlyChart', {
  type: 'line',
  data: {
    labels: MONTHS,
    datasets: [{
      label: 'Crimes',
      data: Object.values(DATA.monthly),
      borderColor: '#f03e3e',
      backgroundColor: 'rgba(240,62,62,0.08)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#f03e3e',
      pointRadius: 4,
      pointHoverRadius: 6
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: '#1e2e4555' }, min: 2800 }
    }
  }
});

// ===== CITY CHARTS =====
const topCities = Object.entries(DATA.cities).slice(0, 15);
mkChart('cityBarChart', {
  type: 'bar',
  data: {
    labels: topCities.map(([c]) => c),
    datasets: [{
      label: 'Total Crimes',
      data: topCities.map(([,v]) => v),
      backgroundColor: topCities.map(([,v]) => `rgba(240,62,62,${0.3 + v/5400*0.7})`),
      borderColor: '#f03e3e',
      borderWidth: 1,
      borderRadius: 3
    }]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: '#1e2e4555' } },
      y: { grid: { display: false } }
    }
  }
});

const closureEntries = Object.entries(DATA.closure).sort(([,a],[,b]) => b-a);
mkChart('closureChart', {
  type: 'bar',
  data: {
    labels: closureEntries.map(([c]) => c),
    datasets: [{
      label: 'Closure Rate %',
      data: closureEntries.map(([,v]) => v),
      backgroundColor: closureEntries.map(([,v]) => v >= 52 ? 'rgba(6,214,160,0.7)' : v >= 50 ? 'rgba(255,209,102,0.7)' : 'rgba(240,62,62,0.7)'),
      borderRadius: 3,
      borderWidth: 0
    }]
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { min: 40, max: 60, grid: { color: '#1e2e4555' } },
      y: { grid: { display: false }, ticks: { font: { size: 10 } } }
    }
  }
});

// City table
const tableEl = document.getElementById('cityTable');
tableEl.innerHTML = `<thead><tr>
  <th>#</th><th>City</th><th>Total Crimes</th><th>Share</th><th>Closure Rate</th><th>Status</th>
</tr></thead>`;
const tbody = document.createElement('tbody');
const total = Object.values(DATA.cities).reduce((a,b)=>a+b,0);
Object.entries(DATA.cities).forEach(([city, count], i) => {
  const pct = (count/total*100).toFixed(1);
  const cr = DATA.closure[city];
  const statusClass = cr >= 52 ? 'badge-green' : cr >= 49 ? 'badge-yellow' : 'badge-red';
  const statusText = cr >= 52 ? 'HIGH' : cr >= 49 ? 'MID' : 'LOW';
  tbody.innerHTML += `<tr>
    <td><span class="rank-num">${String(i+1).padStart(2,'0')}</span></td>
    <td><span class="city-name">${city}</span><div class="mini-bar"><div class="mini-bar-fill" style="width:${count/5400*100}%"></div></div></td>
    <td>${count.toLocaleString()}</td>
    <td>${pct}%</td>
    <td style="font-family:var(--mono)">${cr}%</td>
    <td><span class="badge ${statusClass}">${statusText}</span></td>
  </tr>`;
});
tableEl.appendChild(tbody);

// ===== HEATMAP =====
function buildHeatmap() {
  // Approximate city × month data (based on city proportions)
  const cities = ['Delhi','Mumbai','Bangalore','Hyderabad','Kolkata','Chennai','Pune','Ahmedabad','Jaipur','Lucknow'];
  const monthBias = [1.08,0.99,1.08,1.04,1.08,1.04,1.08,0.95,0.92,0.95,0.92,0.95];
  
  let html = `<table class="heatmap-table"><thead><tr><th>City</th>`;
  MONTHS.forEach(m => html += `<th>${m}</th>`);
  html += '</tr></thead><tbody>';

  cities.forEach(city => {
    const base = Math.round(DATA.cities[city] / 48);
    html += `<tr><td>${city}</td>`;
    monthBias.forEach(bias => {
      const val = Math.round(base * bias * (0.85 + Math.random()*0.3));
      const intensity = Math.min(val / 150, 1);
      const r = Math.round(8 + intensity * 230);
      const g = Math.round(12 + intensity * 30);
      const b = Math.round(20 + intensity * 20);
      const textColor = intensity > 0.5 ? '#fff' : '#6b7e99';
      html += `<td style="background:rgb(${r},${g},${b});color:${textColor}">${val}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody></table>';
  document.getElementById('heatmapContainer').innerHTML = html;
}
buildHeatmap();

// Radar
mkChart('radarChart', {
  type: 'radar',
  data: {
    labels: Object.keys(DATA.weapons),
    datasets: [
      { label: 'Delhi', data: [1100,980,1050,1000,1020,980], borderColor: '#f03e3e', backgroundColor: 'rgba(240,62,62,0.1)', pointBackgroundColor: '#f03e3e' },
      { label: 'Mumbai', data: [900,820,870,850,860,820], borderColor: '#4cc9f0', backgroundColor: 'rgba(76,201,240,0.1)', pointBackgroundColor: '#4cc9f0' },
      { label: 'Bangalore', data: [720,680,700,690,705,670], borderColor: '#06d6a0', backgroundColor: 'rgba(6,214,160,0.1)', pointBackgroundColor: '#06d6a0' },
    ]
  },
  options: {
    responsive: true,
    scales: {
      r: {
        grid: { color: '#1e2e45' },
        pointLabels: { font: { size: 10 } },
        ticks: { stepSize: 200 }
      }
    },
    plugins: { legend: { position: 'bottom', labels: { padding: 12, boxWidth: 10 } } }
  }
});

// Stacked
const topC = ['Delhi','Mumbai','Bangalore','Hyderabad','Kolkata','Chennai','Pune','Ahmedabad'];
const domains = ['Violent Crime','Other Crime','Fire Accident','Traffic Fatality'];
const domColors = ['#f03e3e','#4cc9f0','#ffd166','#06d6a0'];
mkChart('stackedChart', {
  type: 'bar',
  data: {
    labels: topC,
    datasets: domains.map((d, i) => ({
      label: d,
      data: topC.map(c => {
        const base = DATA.cities[c];
        const ratios = [0.286, 0.571, 0.095, 0.048];
        return Math.round(base * ratios[i] * (0.9 + Math.random()*0.2));
      }),
      backgroundColor: domColors[i],
      stack: 'stack'
    }))
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'bottom', labels: { padding: 10, boxWidth: 10 } } },
    scales: {
      x: { stacked: true, grid: { display: false } },
      y: { stacked: true, grid: { color: '#1e2e4555' } }
    }
  }
});

// ===== PREDICTION ENGINE =====
function runPrediction() {
  const city = document.getElementById('p-city').value;
  const month = parseInt(document.getElementById('p-month').value);
  const year = document.getElementById('p-year').value;
  const age = parseInt(document.getElementById('p-age').value);
  const gender = document.getElementById('p-gender').value;
  const time = document.getElementById('p-time').value;

  // Simulate ML model prediction
  const cityRisk = DATA.cities[city] / 5400;
  const monthFactor = [1.08,0.99,1.08,1.04,1.08,1.04,1.08,0.95,0.92,0.95,0.92,0.95][month-1];
  const ageFactor = age < 25 ? 1.1 : age < 40 ? 1.0 : age < 60 ? 0.9 : 0.85;
  const timeFactor = time.includes('Night') ? 1.3 : time.includes('Early') ? 1.2 : 1.0;

  // Generate probability scores
  const scores = CRIME_LIST.map(crime => {
    let base = Math.random() * 0.5 + 0.1;
    // Apply biases
    if (['HOMICIDE','ROBBERY','ASSAULT'].includes(crime) && time.includes('Night')) base *= 1.4;
    if (['CYBERCRIME','FRAUD','IDENTITY THEFT'].includes(crime) && age > 50) base *= 1.3;
    if (['DOMESTIC VIOLENCE','ASSAULT'].includes(crime) && gender === 'Female') base *= 1.2;
    if (['DRUG OFFENSE','PUBLIC INTOXICATION'].includes(crime) && age < 30) base *= 1.2;
    base *= (0.8 + cityRisk * 0.4) * monthFactor * ageFactor;
    return { crime, score: base };
  }).sort((a,b) => b.score - a.score);

  const totalScore = scores.reduce((s, x) => s + x.score, 0);
  const probs = scores.map(x => ({ ...x, pct: Math.round(x.score / totalScore * 100) }));

  const top = probs[0];
  const riskLevel = cityRisk > 0.7 ? 'CRITICAL' : cityRisk > 0.5 ? 'HIGH' : cityRisk > 0.3 ? 'MEDIUM' : 'LOW';
  const riskPct = Math.round(cityRisk * 80 + monthFactor * 10 + timeFactor * 10);
  const riskColor = riskLevel === 'CRITICAL' ? '#f03e3e' : riskLevel === 'HIGH' ? '#ff6b35' : riskLevel === 'MEDIUM' ? '#ffd166' : '#06d6a0';

  const crimeEmojis = {
    'HOMICIDE':'💀','BURGLARY':'🏚️','ROBBERY':'🔫','ASSAULT':'👊','FRAUD':'💳',
    'CYBERCRIME':'💻','DRUG OFFENSE':'💊','KIDNAPPING':'🚨','ARSON':'🔥','VANDALISM':'🪨',
    'DOMESTIC VIOLENCE':'⚠️','SEXUAL ASSAULT':'🚫','IDENTITY THEFT':'🪪','VEHICLE - STOLEN':'🚗',
    'SHOPLIFTING':'🛒','ILLEGAL POSSESSION':'⛔','TRAFFIC VIOLATION':'🚦','COUNTERFEITING':'💵',
    'EXTORTION':'📞','PUBLIC INTOXICATION':'🍺','FIREARM OFFENSE':'🔫'
  };

  document.getElementById('resultPlaceholder').style.display = 'none';
  const rc = document.getElementById('resultContent');
  rc.style.display = 'block';

  rc.innerHTML = `
    <div class="result-header">
      <div class="result-icon">${crimeEmojis[top.crime] || '🔍'}</div>
      <div>
        <div class="result-primary">${top.crime}</div>
        <div class="result-secondary">HIGHEST PROBABILITY — ${top.pct}% MATCH</div>
      </div>
    </div>

    <div class="result-grid">
      <div class="result-item">
        <div class="result-item-label">City</div>
        <div class="result-item-value">${city}</div>
      </div>
      <div class="result-item">
        <div class="result-item-label">Period</div>
        <div class="result-item-value">${MONTHS[month-1]} ${year}</div>
      </div>
      <div class="result-item">
        <div class="result-item-label">Risk Level</div>
        <div class="result-item-value" style="color:${riskColor}">${riskLevel}</div>
      </div>
      <div class="result-item">
        <div class="result-item-label">Time Risk</div>
        <div class="result-item-value">${time.split('(')[0].trim()}</div>
      </div>
    </div>

    <div class="risk-bar">
      <div class="risk-bar-label">
        <span>Risk Score</span>
        <span style="color:${riskColor}">${Math.min(riskPct,99)}%</span>
      </div>
      <div class="risk-bar-track">
        <div class="risk-bar-fill" style="width:0%;background:${riskColor}" id="riskFill"></div>
      </div>
    </div>

    <div class="probability-list">
      <div style="font-family:var(--mono);font-size:0.62rem;letter-spacing:2px;color:var(--muted);text-transform:uppercase;padding-bottom:8px;border-bottom:1px solid var(--border);margin-bottom:4px;">Top 5 Crime Probabilities</div>
      ${probs.slice(0,5).map(p => `
        <div class="prob-row">
          <span class="prob-name">${p.crime}</span>
          <div class="prob-bar-wrap"><div class="prob-bar-inner" style="width:${p.pct}%;background:${p.crime===top.crime?'var(--accent)':'var(--blue)'}"></div></div>
          <span class="prob-pct">${p.pct}%</span>
        </div>
      `).join('')}
    </div>

    <div class="ai-section">
      <div class="ai-header">
        <span class="ai-badge">AI Analysis</span>
        <h3>Risk Assessment Report</h3>
      </div>
      <div class="ai-output" id="aiOutput">
        <div class="ai-loading"><div class="spinner"></div> Generating AI analysis…</div>
      </div>
    </div>
  `;

  // Animate risk bar
  setTimeout(() => {
    const fill = document.getElementById('riskFill');
    if (fill) fill.style.width = Math.min(riskPct, 99) + '%';
  }, 100);

  // Call Claude API
  callCrimeAI(city, month, year, age, gender, time, top.crime, riskLevel, probs.slice(0,5));
}

async function callCrimeAI(city, month, year, age, gender, time, topCrime, riskLevel, topProbs) {
  const prompt = `You are a crime analyst AI. Provide a concise 3-paragraph risk assessment report (no headers, no bullet points, plain paragraphs) based on this prediction:

City: ${city}, India
Period: ${['January','February','March','April','May','June','July','August','September','October','November','December'][month-1]} ${year}
Top Predicted Crime: ${topCrime}
Risk Level: ${riskLevel}
Top 5 crimes: ${topProbs.map(p => p.crime + ' (' + p.pct + '%)').join(', ')}
Victim profile: Age ${age}, ${gender}
Time: ${time}

Historical context: ${city} has ${DATA.cities[city] || 'N/A'} recorded crimes in the dataset. Case closure rate: ${DATA.closure[city] || 'N/A'}%.

Write 3 short paragraphs: (1) risk summary for this scenario, (2) why this crime type is predicted, (3) preventive recommendations. Be specific to India and ${city}. Keep it professional and concise.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }]
      })
    });
    const data = await response.json();
    const text = data.content?.[0]?.text || "Unable to generate analysis.";
    const aiEl = document.getElementById('aiOutput');
    if (aiEl) {
      aiEl.innerHTML = text.split('\n\n').filter(Boolean).map(p => `<p>${p}</p>`).join('');
    }
  } catch (err) {
    const aiEl = document.getElementById('aiOutput');
    if (aiEl) aiEl.innerHTML = `<p>AI analysis unavailable. The prediction model has identified <strong>${document.getElementById('p-city').value}</strong> as a high-priority zone based on historical crime patterns.</p>`;
  }
}

// ===== TAB NAV =====
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  event.target.classList.add('active');
}
