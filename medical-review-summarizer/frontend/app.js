/* ── marked.js config ───────────────────────────────────────────── */
marked.setOptions({ breaks: true, gfm: true });

/* ── DOM refs ───────────────────────────────────────────────────── */
const form          = document.getElementById('mainForm');
const diseaseInput  = document.getElementById('disease');
const recInput      = document.getElementById('recommendations');
const fileInput     = document.getElementById('fileInput');
const dropzone      = document.getElementById('dropzone');
const fileLabel     = document.getElementById('fileLabel');
const generateBtn   = document.getElementById('generateBtn');
const btnLabel      = document.getElementById('btnLabel');
const statusBar     = document.getElementById('statusBar');
const statusMsg     = document.getElementById('statusMsg');
const errorCard     = document.getElementById('errorCard');
const errorMsg      = document.getElementById('errorMsg');
const reportCard    = document.getElementById('reportCard');
const reportBody    = document.getElementById('reportBody');

let rawMarkdown = '';

/* ── File handling ──────────────────────────────────────────────── */
const ALLOWED_EXT = ['.pdf', '.txt', '.docx'];

dropzone.addEventListener('click', () => fileInput.click());
dropzone.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') fileInput.click();
});

dropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropzone.classList.add('drag-over');
});
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropzone.classList.remove('drag-over');
  const f = e.dataTransfer.files[0];
  if (f) applyFile(f);
});

fileInput.addEventListener('change', () => {
  if (fileInput.files[0]) applyFile(fileInput.files[0]);
});

function applyFile(file) {
  const ext = '.' + file.name.split('.').pop().toLowerCase();
  if (!ALLOWED_EXT.includes(ext)) {
    showError(`File type "${ext}" is not supported. Please upload a PDF, TXT, or DOCX file.`);
    return;
  }
  // Reassign to the real input
  const dt = new DataTransfer();
  dt.items.add(file);
  fileInput.files = dt.files;

  fileLabel.textContent = `✓ ${file.name}  (${fmtSize(file.size)})`;
  dropzone.classList.add('has-file');
}

function fmtSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1048576).toFixed(1) + ' MB';
}

/* ── Form submit ────────────────────────────────────────────────── */
form.addEventListener('submit', (e) => {
  e.preventDefault();
  runAnalysis();
});

async function runAnalysis() {
  const disease = diseaseInput.value.trim();
  const rec     = recInput.value.trim();
  const file    = fileInput.files[0];

  /* Basic validation */
  if (!disease) {
    diseaseInput.focus();
    diseaseInput.style.outline = '3px solid #ef4444';
    setTimeout(() => (diseaseInput.style.outline = ''), 2500);
    return;
  }
  if (!rec && !file) {
    showError('Please type your recommendations or upload a document before generating the report.');
    return;
  }

  /* Reset UI */
  dismissError();
  reportCard.classList.add('hidden');
  rawMarkdown = '';
  reportBody.innerHTML = '';
  setLoading(true, 'Starting analysis…');
  statusBar.classList.remove('hidden');
  statusBar.scrollIntoView({ behavior: 'smooth', block: 'center' });

  /* Build multipart payload */
  const fd = new FormData();
  fd.append('disease', disease);
  fd.append('recommendations', rec);
  if (file) fd.append('file', file);

  try {
    const resp = await fetch('/api/analyze', { method: 'POST', body: fd });

    if (!resp.ok) {
      const body = await resp.json().catch(() => ({ detail: `HTTP ${resp.status}` }));
      throw new Error(body.detail || `Server error ${resp.status}`);
    }

    /* Show report card early so the user sees streaming content */
    reportCard.classList.remove('hidden');
    reportBody.innerHTML = '<span class="cursor"></span>';

    const reader  = resp.body.getReader();
    const decoder = new TextDecoder();
    let   buffer  = '';

    outer: while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      /* SSE events are separated by \n\n */
      const parts = buffer.split('\n\n');
      buffer = parts.pop() ?? '';

      for (const part of parts) {
        const line = part.trim();
        if (!line.startsWith('data: ')) continue;

        let data;
        try { data = JSON.parse(line.slice(6)); }
        catch { continue; }

        if (data.type === 'text') {
          rawMarkdown += data.content;
          renderReport(rawMarkdown, false);

        } else if (data.type === 'status') {
          statusMsg.textContent = data.message;

        } else if (data.type === 'error') {
          throw new Error(data.message);

        } else if (data.type === 'done') {
          break outer;
        }
      }
    }

    /* Final render — remove cursor */
    renderReport(rawMarkdown, true);
    statusBar.classList.add('hidden');
    reportCard.scrollIntoView({ behavior: 'smooth', block: 'start' });

  } catch (err) {
    showError(err.message || 'An unexpected error occurred. Please try again.');
    statusBar.classList.add('hidden');
    reportCard.classList.add('hidden');
  } finally {
    setLoading(false);
  }
}

/* ── Report rendering ───────────────────────────────────────────── */
function renderReport(md, final) {
  const html = marked.parse(md);
  reportBody.innerHTML = html + (final ? '' : '<span class="cursor"></span>');
}

/* ── UI helpers ─────────────────────────────────────────────────── */
function setLoading(on, msg = '') {
  generateBtn.disabled = on;
  btnLabel.textContent = on ? 'Generating…' : 'Generate My Report';
  if (msg) statusMsg.textContent = msg;
}

function showError(msg) {
  errorMsg.textContent = msg;
  errorCard.classList.remove('hidden');
  errorCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function dismissError() {
  errorCard.classList.add('hidden');
}

/* ── Toolbar actions ────────────────────────────────────────────── */
function copyReport() {
  const text = rawMarkdown || reportBody.innerText;
  navigator.clipboard.writeText(text).then(() => {
    const btn = event.currentTarget;
    const orig = btn.textContent;
    btn.textContent = '✓ Copied!';
    setTimeout(() => (btn.textContent = orig), 2000);
  }).catch(() => {
    /* Fallback for older browsers */
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  });
}

function downloadReport() {
  const disease  = diseaseInput.value.trim() || 'report';
  const text     = rawMarkdown || reportBody.innerText;
  const safeName = disease.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  const blob     = new Blob([text], { type: 'text/markdown; charset=utf-8' });
  const a        = Object.assign(document.createElement('a'), {
    href:     URL.createObjectURL(blob),
    download: `medical-report-${safeName}.md`,
  });
  a.click();
  URL.revokeObjectURL(a.href);
}

function printReport() {
  window.print();
}
