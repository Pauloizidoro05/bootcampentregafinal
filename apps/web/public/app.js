const API = (window.__API_URL__ || (window.location.hostname==='localhost' ? 'http://localhost:3000' : (location.origin.replace(location.port,'').replace(/:\/\/$/,'')+':3000')));
async function ping() {
  try {
    const res = await fetch(API + '/api/hello');
    const j = await res.json();
    document.getElementById('apiOk').textContent = j.msg || 'ok';
    document.getElementById('apiResult').textContent = JSON.stringify(j, null, 2);
  } catch (e) {
    document.getElementById('apiOk').textContent = 'erro';
    document.getElementById('apiResult').textContent = String(e);
  }
}
document.getElementById('fetchBtn').addEventListener('click', ping);
window.addEventListener('load', ping);
