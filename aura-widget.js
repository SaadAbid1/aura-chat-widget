(function() {
  const styles = `
    :host {
      --accent: #8b5cf6; --ink: #211a35; --muted: #706981;
      position: fixed; inset: 0; z-index: 2147483000; pointer-events: none;
      font-family: Inter, "Segoe UI", Arial, sans-serif; color: var(--ink);
      color-scheme: light; line-height: 1.5; font-size: 14px;
    }
    *, *::before, *::after { box-sizing: border-box }
    [hidden] { display: none !important }
    button, textarea { font: inherit }
    button { cursor: pointer }
    button:focus-visible, textarea:focus-visible { outline: 3px solid var(--accent-accessible); outline-offset: 3px }
    button svg { width: 21px; height: 21px; display: block }
    .launcher, .panel { pointer-events: auto }
    .launcher {
      position: absolute; right: 24px; bottom: 24px; width: 72px; height: 72px; border: 0; border-radius: 50%;
      background: transparent; padding: 0; display: grid; place-items: center;
      transition: transform .22s ease; isolation: isolate;
    }
    .launcher:hover { transform: scale(1.07) }
    .launcher-icon { display: none; color: white; position: absolute; inset: 0; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--launcher-color), var(--launcher-gradient-color)); border-radius: 50%; box-shadow: 0 8px 24px rgba(109, 40, 217, 0.3) }
    :host([data-open]) .launcher-icon { display: flex }
    .orb-art { display: block; position: relative; width: 100%; height: 100%; border-radius: 50%; isolation: isolate;
      background: radial-gradient(circle at 29% 22%, #f5d9ff 0%, transparent 24%),
                  radial-gradient(circle at 72% 75%, #fca5e8 0%, transparent 34%),
                  conic-gradient(from 30deg, #6d28d9, #a855f7, #ec4899, #6366f1, #8b5cf6, #6d28d9);
      box-shadow: inset -6px -8px 15px rgba(76, 29, 149, 0.5), inset 3px 3px 9px rgba(255, 255, 255, 0.64), 0 8px 26px rgba(124, 58, 173, 0.4), 0 0 0 4px rgba(167, 139, 250, 0.15);
      overflow: hidden;
    }
    .orb-core { position: absolute; inset: 12%; border-radius: 50%; background: radial-gradient(ellipse at 34% 25%, rgba(255, 255, 255, 0.7), transparent 30%), conic-gradient(from 50deg, transparent, rgba(240, 171, 252, 0.9), transparent 35%, rgba(196, 181, 253, 0.99), transparent 75%); filter: blur(2px); animation: flow 8s linear infinite; }
    @keyframes flow { to { transform: rotate(360deg) } }
    .panel { position: absolute; right: 24px; bottom: 110px; width: 390px; max-width: calc(100vw - 32px);
      height: min(620px, calc(100dvh - 140px)); display: flex; flex-direction: column; overflow: hidden;
      border-radius: 24px; background: var(--background-color);
      border: 1px solid var(--border-color);
      box-shadow: 0 24px 70px rgba(36, 16, 70, 0.22), 0 4px 16px rgba(36, 16, 70, 0.18);
      animation: appear 0.22s ease-out;
    }
    @keyframes appear { from { opacity: 0; transform: translateY(10px) scale(0.98) } to { opacity: 1; transform: none } }
    .header { background: var(--header-color); background-image: linear-gradient(120deg, var(--header-gradient-color), var(--header-color)); color: white;
      padding: 18px 18px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0;
    }
    .identity, .actions { display: flex; align-items: center; gap: 8px }
    .identity { gap: 10px }
    .logo-area { width: 42px; height: 42px; flex: 0 0 auto; border-radius: 50%; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); display: flex; align-items: center; justify-content: center; overflow: hidden; background: var(--secondary-background-color); }
    .initial-logo { font-size: 19px; line-height: 1; width: 100%; height: 100%; border-radius: 50%; background: var(--launcher-color); color: white; display: flex; align-items: center; justify-content: center; font-weight: 500; text-align: center; }
    .name { font-size: 17px; line-height: 1.25; display: block; overflow-wrap: anywhere; color: var(--high-contrast-text-color); }
    .status { font-size: 12px; color: rgba(230, 217, 247, 0.99); display: flex; align-items: center; gap: 6px }
    .status i { width: 7px; height: 7px; border-radius: 50%; background: #5ee5a5; box-shadow: 0 0 7px #5ee5a5; }
    .actions button { border: 0; background: rgba(255, 255, 255, 0.085); color: white; border-radius: 10px; padding: 8px; display: grid; place-items: center }
    .actions button:hover { background: rgba(255, 255, 255, 0.3) }
    .body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; background: var(--background-gradient), var(--background-color); }
    .welcome { padding: 25px 22px 18px; text-align: center; background: var(--welcome-background-color); }
    .eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 0.17em; color: var(--secondary-text-color); }
    h2 { font-size: 26px; line-height: 1.2; letter-spacing: -0.035em; margin: 6px 0 8px; color: var(--high-contrast-text-color); }
    .welcome-text { margin: 0 auto 20px; color: var(--text-color); font-size: 14px; max-width: 290px }
    .suggestions { display: grid; gap: 8px; text-align: left }
    .suggestion { border: 1px solid var(--border-color); background: rgba(255, 255, 255, 0.843); color: var(--text-color); border-radius: 13px; padding: 11px 13px; text-align: left;
      display: flex; align-items: center; justify-content: space-between; gap: 8px; transition: background 0.15s, border-color 0.15s;
    }
    .suggestion::after { content: "↗"; color: var(--accent); font-size: 17px }
    .suggestion:hover { background: rgba(244, 237, 255, 0.6); border-color: var(--accent) }
    .messages { padding: 18px; display: flex; flex-direction: column; gap: 14px }
    .message { max-width: 90%; align-self: flex-start }
    .message.user { align-self: flex-end }
    .message-label { font-size: 11px; color: var(--muted-text-color); margin: 0 4px 4px; }
    .user .message-label { text-align: right }
    .bubble { background: white; border: 1px solid var(--border-color); border-radius: 15px 15px 15px 4px; padding: 10px 13px; white-space: pre-wrap; overflow-wrap: anywhere; background: var(--bubble-background-color); }
    .user .bubble { background: var(--accent); color: white; border: 0; border-radius: 15px 15px 4px 15px; background: var(--bubble-user-background-color); }
    .typing { padding: 0 20px 12px; color: var(--muted-text-color); font-size: 12px }
    .composer { display: flex; gap: 9px; align-items: flex-end; padding: 12px 16px 5px; background: white; border-top: 1px solid var(--border-color); background: var(--input-background-color); }
    textarea { resize: none; flex: 1; min-width: 0; min-height: 44px; max-height: 100px; border: 1px solid var(--border-color); border-radius: 13px; padding: 11px 12px; background: rgba(250, 248, 253, 0.96); color: var(--text-color); background: var(--input-background-color); }
    .send { width: 44px; height: 44px; border: 0; border-radius: 13px; background: var(--accent); color: white; display: grid; place-items: center }
    .send:disabled, .reset:disabled { opacity: 0.5; cursor: wait }
    .footer { text-align: center; background: white; font-size: 10px; color: var(--muted-text-color); padding: 4px 0 9px; background: var(--background-color); border-top: 1px solid var(--border-color); }
    @media (max-width: 480px) { .launcher { right: 16px; bottom: 16px; width: 60px; height: 60px; } .panel { right: 12px; bottom: 88px; width: calc(100vw - 24px); max-width: none; height: min(620px, calc(100dvh - 108px)); } .welcome { padding: 18px 16px 12px; } }
    @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
  `;

  let host, root, config, messages = [], busy = false, opened = false;
  const defaults = {
    businessName: 'Your Company',
    assistantName: 'Aura',
    primaryColor: '#8B5CF6',
    headerColor: '#211337',
    headerGradientColor: '#512a76',
    backgroundColor: '#ffffff',
    launcherColor: '#6d28d9',
    launcherGradientColor: '#8b5cf6',
    textColor: '#1E293B',
    secondaryTextColor: '#64748B',
    borderColor: '#CBD5E1',
    welcomeTextColor: '#7550a2',
    messageUserBg: '#8B5CF6',
    messageSystemBg: '#ffffff',
    inputBg: '#faf8fd',
    logo: null,
    webhookUrl: '',
    sessionId: null
  };
  const orb = `<span class="orb-art" aria-hidden="true"><span class="orb-core"></span></span>`;
  const icon = (name) => {
    const paths = {
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      send: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
      chat: '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.7-3.5A7.5 7.5 0 1 1 20 11.5Z"/>',
      reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5"/>'
    };
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  };

  function init(opts = {}) {
    if (host) host.remove();
    config = { ...defaults, ...opts };
    const storageKey = 'aura-client-session-' + (config.businessName || 'default').replace(/\s+/g, '-').toLowerCase();
    config.sessionId ||= localStorage.getItem(storageKey) || 'session-' + Math.random().toString(36).slice(2, 11);
    localStorage.setItem(storageKey, config.sessionId);
    messages = [];
    busy = false;
    opened = false;
    host = document.createElement('aura-widget');
    document.body.append(host);
    root = host.attachShadow({ mode: 'open' });
    const color = /^[0-9a-f]{6}$/i.test(String(config.primaryColor).replace(/^#/, '')) ? String(config.primaryColor).replace(/^#/, '') : defaults.primaryColor;
    host.style.setProperty('--accent', '#' + color);
    // Apply all CSS variables with fallbacks
    Object.entries(config).forEach(([key, value]) => {
      if (key === 'headerColor') host.style.setProperty('--header-color', value ?? defaults.headerColor);
      if (key === 'headerGradientColor') host.style.setProperty('--header-gradient-color', value ?? defaults.headerGradientColor);
      if (key === 'backgroundColor') host.style.setProperty('--background-color', value ?? defaults.backgroundColor);
      if (key === 'launcherColor') host.style.setProperty('--launcher-color', value ?? defaults.launcherColor);
      if (key === 'launcherGradientColor') host.style.setProperty('--launcher-gradient-color', value ?? defaults.launcherGradientColor);
      if (key === 'textColor') host.style.setProperty('--text-color', value ?? defaults.textColor);
      if (key === 'secondaryTextColor') host.style.setProperty('--secondary-text-color', value ?? defaults.secondaryTextColor);
      if (key === 'borderColor') host.style.setProperty('--border-color', value ?? defaults.borderColor);
      if (key === 'messageUserBg') host.style.setProperty('--bubble-user-background-color', value ?? defaults.messageUserBg);
      if (key === 'messageSystemBg') host.style.setProperty('--bubble-background-color', value ?? defaults.messageSystemBg);
      if (key === 'inputBg') host.style.setProperty('--input-background-color', value ?? defaults.inputBg);
    });
    host.style.setProperty('--accent-accessible', '#a78bfa');
    root.innerHTML = `<style>${styles}</style>
      <button class="launcher" aria-label="Open chat" aria-expanded="false">${orb}<span class="launcher-icon">${icon('close')}</span></button>
      <section class="panel" aria-label="Assistant chat" hidden>
        <header class="header"><div class="identity"><div class="logo-area"></div><div><strong class="name"></strong><div class="status"><i></i> Online</div></div></div>
        <div class="actions"><button class="reset" aria-label="New conversation" title="New conversation">${icon('reset')}</button><button class="close" aria-label="Close chat">${icon('close')}</button></div></header>
        <div class="body"><div class="welcome"><div class="hero-orb">${orb}</div><div class="eyebrow">YOUR AI ASSISTANT</div><h2 class="greeting"></h2><p class="welcome-text"></p><div class="suggestions"></div></div>
        <div class="messages" role="log" aria-live="polite" hidden></div><div class="typing" hidden>Thinking<span>…</span></div></div>
        <form class="composer"><textarea rows="1" placeholder="Ask a question…" aria-label="Your message"></textarea><button class="send" type="submit" aria-label="Send message">${icon('send')}</button></form>
        <div class="footer">Powered by <b>Aura</b></div>
      </section>`;
    const q = s => root.querySelector(s);
    q('.name').textContent = config.assistantName;
    q('.status').append(document.createTextNode(' · ' + config.businessName));
    q('.greeting').textContent = `Hello, I'm ${config.assistantName}`;
    q('.welcome-text').textContent = config.welcomeMessage;
    q('.footer b').textContent = config.assistantName;
    q('.launcher').onclick = toggle; q('.close').onclick = close;
    q('.reset').onclick = () => { if (busy) return; resetSession(); };
    q('.composer').onsubmit = e => { e.preventDefault(); send(q('textarea').value); };
    q('textarea').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(q('textarea').value); } });
    q('.suggestions').replaceChildren();
    for (const text of Array.isArray(config.suggestions) ? config.suggestions : []) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'suggestion'; b.textContent = text; b.onclick = () => send(text);
      q('.suggestions').append(b);
    }
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && opened) close(); });
    render(); open();
  }

  function resetSession() {
    const storageKey = 'aura-client-session-' + (config.businessName || 'default').replace(/\s+/g, '-').toLowerCase();
    config.sessionId = 'session-' + Math.random().toString(36).slice(2, 11);
    localStorage.setItem(storageKey, config.sessionId);
    messages = [];
    render();
  }

  function q(s) { return root.querySelector(s); }

  function open() {
    if (!root) return;
    opened = true;
    q('.panel').hidden = false;
    q('.launcher').setAttribute('aria-expanded', 'true');
    q('.launcher').setAttribute('aria-label', 'Close chat');
    host.setAttribute('data-open', '');
  }

  function close() {
    if (!root) return;
    opened = false;
    q('.panel').hidden = true;
    q('.launcher').setAttribute('aria-expanded', 'false');
    q('.launcher').setAttribute('aria-label', 'Open chat');
    host.removeAttribute('data-open');
    q('.launcher').focus();
  }

  function toggle() { opened ? close() : open(); }

  function render() {
    q('.welcome').hidden = messages.length > 0;
    q('.messages').hidden = messages.length === 0;
    q('.typing').hidden = !busy;
    q('.send').disabled = busy;
    q('.reset').disabled = busy;
    const list = q('.messages');
    list.replaceChildren();
    for (const m of messages) {
      const item = document.createElement('div');
      item.className = 'message ' + m.role;
      const label = document.createElement('div');
      label.className = 'message-label';
      label.textContent = m.role === 'user' ? 'You' : config.assistantName;
      const body = document.createElement('div');
      body.className = 'bubble';
      body.textContent = m.text;
      item.append(label, body);
      list.append(item);
    }
    const area = q('.body');
    area.scrollTop = area.scrollHeight;
  }

  async function send(value) {
    const text = String(value || '').trim();
    if (!text || busy) return;
    if (!opened) open();
    const currentRoot = root;
    const currentConfig = config;
    q('textarea').value = '';
    messages.push({ role: 'user', text });
    busy = true;
    render();
    let reply;
    try {
      if (currentConfig.webhookUrl) {
        const res = await fetch(currentConfig.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, sessionId: currentConfig.sessionId })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        // Support multiple response formats: data.reply, data.output, data[0].output
        if (typeof data.reply === 'string') {
          reply = data.reply;
        } else if (typeof data.output === 'string') {
          reply = data.output;
        } else if (Array.isArray(data) && data[0] && typeof data[0].output === 'string') {
          reply = data[0].output;
        } else {
          reply = 'Unexpected response format from server.';
          console.warn('Aura: Unexpected response structure:', data);
        }
      } else {
        await new Promise(resolve => setTimeout(resolve, 650));
        reply = 'Webhook URL not configured. Please set it in the widget initialization.';
      }
    } catch (e) {
      reply = 'Sorry, there was a connection error. Please try again.';
      console.error('Aura Error:', e);
    } finally {
      if (root === currentRoot) {
        messages.push({ role: 'assistant', text: reply });
        busy = false;
        render();
      }
    }
  }

  // Expose globally for browser access
  window.AuraWidget = { init, open, close, toggle, send, isOpen: () => opened };
})();
