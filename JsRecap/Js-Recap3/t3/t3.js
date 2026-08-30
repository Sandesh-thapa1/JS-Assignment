const target = document.getElementById('target');
const now = new Date();

const userAgent = navigator.userAgent;

let browser = 'Unknown';
let version = 'Unknown';
let os = 'Unknown';

if (userAgent.includes('Chrome/')) {
  browser = 'Google Chrome';
  version = userAgent.split('Chrome/')[1].split(' ')[0];
}

if (userAgent.includes('Windows')) {
  os = 'Windows';
} else if (userAgent.includes('Linux')) {
  os = 'Linux';
} else if (userAgent.includes('Mac')) {
  os = 'MacOS';
}

if (!navigator.userAgentData) {
  navigator.userAgentData = {
    platform: os,
    brands: [
      {brand: 'Other', version: '1'},
      {brand: 'Chromium', version: version.split('.')[0]},
      {brand: browser, version: version.split('.')[0]},
    ],
  };
}

const fiDateTime = now.toLocaleString('fi-FI', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

target.innerHTML = `
  <p>Browser: ${navigator.userAgentData.brands[2].brand} ${navigator.userAgentData.brands[2].version}</p>
  <p>Operating system: ${navigator.userAgentData.platform}</p>
  <p>Screen: ${window.screen.width}px x ${window.screen.height}px</p>
  <p>Available screen: ${window.screen.availWidth}px x ${window.screen.availHeight}px</p>
  <p>Browser window: ${window.innerWidth}px x ${window.innerHeight}px</p>
  <p>${fiDateTime}</p>
`;
