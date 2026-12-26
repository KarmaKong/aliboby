(() => {
  const get = id => document.getElementById('calc-' + id);
  const rows = get('rows');
  const out = get('out');
  const t = JSON.parse(get('labels').textContent);
  const fmt = new Intl.NumberFormat(document.documentElement.lang, {
    maximumSignificantDigits: 12
  }).format;
  const presets = {
    tiles: [20, 120, 80, 90, 1050],
    parts: [6, 120, 100, 160, 350]
  };

  function addRow(values = [1]) {
    const row = get('row').content.firstElementChild.cloneNode(true);
    row.querySelectorAll('input').forEach((input, i) => input.value = values[i] ?? '');
    row.querySelector('button').onclick = () => {
      row.remove();
      if (!rows.children.length) addRow();
      calculate();
    };
    rows.append(row);
    return row;
  }

  function parse(input, i) {
    const value = input.value.trim()
      .replace(/[۰-۹٠-٩]/g, digit => digit.charCodeAt(0) & 15)
      .replace(/[٫,]/, '.');
    const valid = (i === 0 ? /^\d+$/ : /^\d*(?:\.\d{1,3})?$/).test(value)
      && Number(value) > 0 && Number(value) <= 999999999;
    input.setAttribute('aria-invalid', !valid && value !== '');
    return valid ? Number(value) : 0;
  }

  function paragraph(text, style = '') {
    const p = document.createElement('p');
    p.className = style;
    p.textContent = text;
    out.append(p);
  }

  let summary;
  function calculate() {
    out.replaceChildren();
    get('actions').hidden = true;
    get('wa').removeAttribute('href');
    get('feedback').textContent = '';
    get('manual').hidden = true;
    summary = '';
    const lines = Array.from(rows.children, row => Array.from(row.querySelectorAll('input'), parse));
    if (lines.some(line => line.includes(0))) {
      paragraph(t.invalid);
      return;
    }

    let cbm = 0, kg = 0, minimum = 1;
    const details = [], capacities = [];
    // Ignore floating-point noise at exact vehicle boundaries.
    const units = ratio => Math.floor(ratio + 1e-10);
    lines.forEach(([qty, l, w, h, mass], index) => {
      const volume = l * w * h / 1e6;
      const capacity = units(Math.min(80 / volume, 22000 / mass));
      cbm += qty * volume;
      kg += qty * mass;
      minimum = Math.max(minimum, Math.ceil(qty / capacity));
      capacities.push(fmt(index + 1) + ': ' + fmt(capacity));
      details.push(qty + ' × (' + [l, w, h].join(' × ') + ' cm, ' + mass + ' kg)');
    });
    const volumeShare = cbm / 80, weightShare = kg / 22000;
    const load = Math.max(volumeShare, weightShare);
    minimum = Math.max(minimum, Math.ceil(load - 1e-10));
    const limit = Math.abs(volumeShare - weightShare) < 1e-10
      ? t.both : volumeShare > weightShare ? t.volume : t.weight;
    const total = fmt(cbm) + ' CBM · ' + fmt(kg) + ' kg';
    paragraph(total, 'calc-total');
    for (const [label, ratio] of [[t.cbm, volumeShare], [t.kg, weightShare]]) {
      const bar = document.createElement('progress');
      bar.value = Math.min(1, ratio);
      bar.setAttribute('aria-label', label);
      paragraph(label + ' · ' + fmt(Math.round(ratio * 1000) / 10) + '%');
      out.append(bar);
    }
    paragraph(limit, 'calc-limit');
    paragraph(t.capacity + ' — ' + capacities.join(' · '));
    if (!Number.isFinite(minimum)) {
      paragraph(t.oversize, 'calc-over');
    } else {
      paragraph(t.minimum + ': ' + fmt(minimum), minimum > 1 ? 'calc-over' : '');
      paragraph(load < 0.5 ? t.ltl : t.ftl, 'calc-choice');
    }
    summary = [...details, total, limit].join('\n');
    const url = new URL('https://wa.me/8613237401856');
    url.searchParams.set('text', t.request + '\n' + summary);
    get('wa').href = url.href;
    get('actions').hidden = false;
  }

  get('copy').onclick = async () => {
    const text = summary;
    try {
      await navigator.clipboard.writeText(text);
      if (summary === text) get('feedback').textContent = t.copied;
    } catch {
      if (summary !== text) return;
      get('feedback').textContent = t.manual;
      get('manual').hidden = false;
      get('manual').value = text;
      get('manual').select();
    }
  };
  document.querySelectorAll('[data-preset]').forEach(button => {
    button.onclick = () => {
      rows.replaceChildren();
      addRow(presets[button.dataset.preset]);
      calculate();
    };
  });
  get('add').onclick = () => {
    addRow().querySelector('input').focus();
    calculate();
  };
  rows.addEventListener('input', calculate);
  addRow();
  calculate();
})();
