// widget-builder.js
const fields = {
  businessName: document.getElementById('businessName'),
  assistantName: document.getElementById('assistantName'),
  logoInitial: document.getElementById('logoInitial'),
  welcomeMessage: document.getElementById('welcomeMessage'),
  webhookUrl: document.getElementById('webhookUrl'),
  primaryColor: document.getElementById('primaryColor'),
  headerColor: document.getElementById('headerColor'),
  headerGradientColor: document.getElementById('headerGradientColor'),
  backgroundColor: document.getElementById('backgroundColor'),
  launcherColor: document.getElementById('launcherColor'),
  launcherGradientColor: document.getElementById('launcherGradientColor'),
  textColor: document.getElementById('textColor'),
  borderColor: document.getElementById('borderColor'),
  messageUserBg: document.getElementById('messageUserBg'),
  messageUserTextColor: document.getElementById('messageUserTextColor'),
  panelBorderColor: document.getElementById('panelBorderColor'),
  panelBorderWidth: document.getElementById('panelBorderWidth'),
  panelRadius: document.getElementById('panelRadius'),
  panelShadow: document.getElementById('panelShadow'),
  launcherBorderColor: document.getElementById('launcherBorderColor'),
  launcherShadow: document.getElementById('launcherShadow'),
  launcherDesign: document.getElementsByName('launcherDesign')
};

const colorVals = {
  primaryColor: document.getElementById('primaryColorVal'),
  headerColor: document.getElementById('headerColorVal'),
  headerGradientColor: document.getElementById('headerGradientColorVal'),
  backgroundColor: document.getElementById('backgroundColorVal'),
  launcherColor: document.getElementById('launcherColorVal'),
  launcherGradientColor: document.getElementById('launcherGradientColorVal'),
  textColor: document.getElementById('textColorVal'),
  borderColor: document.getElementById('borderColorVal'),
  messageUserBg: document.getElementById('messageUserBgVal'),
  messageUserTextColor: document.getElementById('messageUserTextColorVal'),
  panelBorderColor: document.getElementById('panelBorderColorVal'),
  launcherBorderColor: document.getElementById('launcherBorderColorVal')
};

const snippetOutput = document.getElementById('snippetOutput');
const copyBtn = document.getElementById('copyBtn');
const colorPickers = document.querySelectorAll('.color-picker-wrapper');
const avatarRadios = document.getElementsByName('avatarStyle');

function getConfig() {
  let avatarStyle = 'black';
  for (const r of avatarRadios) if (r.checked) avatarStyle = r.value;

  return {
    businessName: fields.businessName.value,
    assistantName: fields.assistantName.value,
    logoInitial: fields.logoInitial.value,
    avatarStyle: avatarStyle,
    welcomeMessage: fields.welcomeMessage.value,
    webhookUrl: fields.webhookUrl.value,
    primaryColor: fields.primaryColor.value,
    headerColor: fields.headerColor.value,
    headerGradientColor: fields.headerGradientColor.value,
    backgroundColor: fields.backgroundColor.value,
    launcherColor: fields.launcherColor.value,
    launcherGradientColor: fields.launcherGradientColor.value,
    textColor: fields.textColor.value,
    borderColor: fields.borderColor.value,
    messageUserBg: fields.messageUserBg.value,
    messageUserTextColor: fields.messageUserTextColor.value,
    panelBorderColor: fields.panelBorderColor.value,
    panelBorderWidth: fields.panelBorderWidth.value,
    panelRadius: fields.panelRadius.value,
    panelShadow: fields.panelShadow.value,
    launcherBorderColor: fields.launcherBorderColor.value,
    launcherShadow: fields.launcherShadow.value,
    launcherDesign: selectedLauncherDesign()
  };
}

function selectedLauncherDesign() {
  for (const r of fields.launcherDesign) if (r.checked) return r.value;
  return 'orb';
}

function escapeHtmlForScript(value) {
  // Escape backslash first, then forward slash with backslash to prevent
  // </script> from closing the tag, then single quotes for JS strings
  return String(value).replace(/\\/g, '\\\\').replace(/'/g, '\\\'').replace(/<\/script>/g, '<\\/script>');
}

function updateSnippet(cfg) {
  const scriptUrl = window.location.hostname.includes('localhost') && window.location.port === '8080'
    ? 'http://localhost:8080/aura-widget.js'
    : 'https://saadabid1.github.io/aura-chat-widget/aura-widget.js';

  const safe = (key) => escapeHtmlForScript(cfg[key]);

  const snippet = `<!-- Aura Widget Hosted Script -->
<script src="${scriptUrl}"><\/script>

<!-- Aura Widget Initialization -->
<script>
  AuraWidget.init({
    webhookUrl: '${safe('webhookUrl')}',
    businessName: '${safe('businessName')}',
    assistantName: '${safe('assistantName')}',
    logoInitial: '${safe('logoInitial')}',
    avatarStyle: '${safe('avatarStyle')}',
    welcomeMessage: '${safe('welcomeMessage')}',
    primaryColor: '${safe('primaryColor')}',
    headerColor: '${safe('headerColor')}',
    headerGradientColor: '${safe('headerGradientColor')}',
    backgroundColor: '${safe('backgroundColor')}',
    launcherColor: '${safe('launcherColor')}',
    launcherGradientColor: '${safe('launcherGradientColor')}',
    textColor: '${safe('textColor')}',
    borderColor: '${safe('borderColor')}',
    messageUserBg: '${safe('messageUserBg')}',
    messageUserTextColor: '${safe('messageUserTextColor')}',
    panelBorderColor: '${safe('panelBorderColor')}',
    panelBorderWidth: '${safe('panelBorderWidth')}',
    panelRadius: '${safe('panelRadius')}',
    panelShadow: '${safe('panelShadow')}',
    launcherBorderColor: '${safe('launcherBorderColor')}',
    launcherShadow: '${safe('launcherShadow')}',
    launcherDesign: '${safe('launcherDesign')}'
  });
<\/script>`;

  snippetOutput.textContent = snippet;
}

function updateColorLabels(cfg) {
  Object.keys(colorVals).forEach(key => {
    if (colorVals[key] && cfg[key]) {
      colorVals[key].textContent = cfg[key].toUpperCase();
    }
  });
}

function updateBrandIcon(cfg) {
  const iconContainer = document.getElementById('preview-avatar-icon');
  if (!iconContainer) return;
  const avatarColor = cfg.avatarStyle === 'white' ? '#FFFFFF' : '#1E293B';
  const silhouette = `<svg viewBox="0 0 24 24" fill="${avatarColor}" width="24" height="24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
  if (cfg.logoInitial && cfg.logoInitial.trim() !== '') {
    iconContainer.textContent = cfg.logoInitial.trim().substring(0, 2);
  } else {
    iconContainer.innerHTML = silhouette;
  }
}

function refreshWidget() {
  const cfg = getConfig();
  updateSnippet(cfg);
  updateColorLabels(cfg);
  updateBrandIcon(cfg);
  if (window.AuraWidget && typeof window.AuraWidget.init === 'function') {
    window.AuraWidget.init(cfg);
  }
}

// Attach real-time input listeners
Object.values(fields).forEach(el => {
  if (el && typeof el.addEventListener === 'function') {
    el.addEventListener('input', refreshWidget);
    el.addEventListener('change', refreshWidget);
  }
});

document.getElementsByName('avatarStyle').forEach(r => r.addEventListener('change', refreshWidget));
fields.launcherDesign.forEach(r => r.addEventListener('change', refreshWidget));

// Color picker wrapper focus management
document.querySelectorAll('.color-picker-wrapper').forEach(wrapper => {
  const colorInput = wrapper.querySelector('input[type="color"]');
  if (colorInput) {
    wrapper.addEventListener('click', () => colorInput.click());
    colorInput.addEventListener('focusin', () => wrapper.classList.add('focused'));
    colorInput.addEventListener('focusout', () => wrapper.classList.remove('focused'));
  }
});

document.getElementById('copyBtn').addEventListener('click', () => {
  navigator.clipboard.writeText(document.getElementById('snippetOutput').textContent).then(() => {
    document.getElementById('copyBtn').classList.add('copied');
    const copyText = document.getElementById('copyBtn').querySelector('span');
    copyText.textContent = 'Copied!';
    setTimeout(() => {
      document.getElementById('copyBtn').classList.remove('copied');
      copyText.textContent = 'Copy Embed Code';
    }, 2000);
  });
});

// Initial load
setTimeout(refreshWidget, 100);
