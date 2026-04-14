// GROQ_API_KEY is loaded from env.js

const SYSTEM_PROMPT = `You are a customer support AI. For each customer message, respond ONLY with a valid JSON object (no markdown, no backticks, no extra text) with exactly these three fields:
{
  "category": one of ["Complaint","Refund/Return","Sales Inquiry","Delivery Question","Account/Technical Issue","General Query","Spam"],
  "sentiment": one of ["Positive","Neutral","Negative"],
  "reply": a short professional auto-reply (2-4 sentences, warm and concise, ready to send to the customer)
}`;

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function sentimentClass(s = '') {
  s = s.toLowerCase();
  if (s.includes('pos')) return 'tag-positive';
  if (s.includes('neg')) return 'tag-negative';
  return 'tag-neutral';
}

async function analyze() {
  const input = document.getElementById('msgInput');
  const btn   = document.getElementById('analyzeBtn');
  const area  = document.getElementById('resultsArea');
  const msg   = input.value.trim();
  if (!msg) { input.focus(); return; }

  btn.disabled = true;

  const loadingEl = document.createElement('div');
  loadingEl.className = 'loading-card';
  loadingEl.innerHTML = '<div class="spinner"></div><span class="loading-text">Analyzing message…</span>';
  area.insertBefore(loadingEl, area.firstChild);

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: 0.2,
        max_tokens: 512,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: msg }
        ]
      })
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err?.error?.message || `HTTP ${response.status}`);
    }

    const data   = await response.json();
    const raw    = data.choices?.[0]?.message?.content || '{}';
    const clean  = raw.replace(/```json|```/g, '').trim();
    const result = JSON.parse(clean);

    loadingEl.remove();

    const card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML = `
      <div class="msg-text">"${escHtml(msg)}"</div>
      <div class="tags-row">
        <span class="tag tag-category">${escHtml(result.category || '—')}</span>
        <span class="tag ${sentimentClass(result.sentiment)}">${escHtml(result.sentiment || '—')}</span>
      </div>
      <div class="reply-label">Auto-reply</div>
      <div class="reply-text">${escHtml(result.reply || '—')}</div>
    `;
    area.insertBefore(card, area.firstChild);
    input.value = '';
    input.focus();

  } catch (err) {
    loadingEl.remove();
    const errEl = document.createElement('div');
    errEl.className = 'error-card';
    errEl.textContent = 'Error: ' + (err.message || 'Something went wrong. Check your API key.');
    area.insertBefore(errEl, area.firstChild);
  }

  btn.disabled = false;
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('msgInput').addEventListener('keydown', e => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) analyze();
  });
});
