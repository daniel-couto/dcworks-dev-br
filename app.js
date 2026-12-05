const form = document.querySelector('#rename-demo');
const input = document.querySelector('#filename');
const profile = document.querySelector('#profile');
const result = document.querySelector('#filename-result');
function updatePreview() {
  const filename = input.value.trim();
  if (!filename) { result.textContent = 'Digite um nome para ver a prévia.'; return; }
  if (profile.value === 'spaces') { result.textContent = filename.replace(/\s+/gu, ' '); return; }
  const dot = filename.lastIndexOf('.');
  const hasExtension = dot > 0 && dot < filename.length - 1;
  const stem = hasExtension ? filename.slice(0, dot) : filename;
  const extension = hasExtension ? filename.slice(dot).toLowerCase() : '';
  const separator = profile.value === 'underscore' ? '_' : '-';
  const normalized = stem.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/gu, separator).replace(/^[-_]+|[-_]+$/gu, '');
  result.textContent = normalized ? normalized + extension : 'Este exemplo não gerou um nome válido. Experimente outro nome.';
}
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('input', updatePreview);
form.addEventListener('change', updatePreview);
updatePreview();
