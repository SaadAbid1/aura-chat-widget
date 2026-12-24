(function() {
  const styles = \`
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
    button:focus-visible, textarea:focus-visible { outline: 3px solid #a78bfa; outline-offset: 3px }
    button svg { width: 21px; height: 21px; display: block }
    .launcher, .panel { pointer-events: auto }
    .launcher {
      position: absolute; right: 24px; bottom: 24px; width: 72px; height: 72px; border: 0; border-radius: 50%;
      background: transparent; padding: 0; display: grid; place-items: center;
      transition: transform .22s ease; isolation: isolate;
    }
    .launcher:hover { transform: scale(1.07) }
    .orb-art { display: block; position: relative; width: 100%; height: 100%; border-radius: 50%; isolation: isolate;
      background: radial-gradient(circle at 29% 22%, #f5d9ff 0%, transparent 24%),
                  radial-gradient(circle at 72% 75%, #fca5e8 0%, transparent 34%),
                  conic-gradient(from 30deg, #6d28d9, #a855f7, #ec4899, #6366f1, #8b5cf6, #6d28d9);
      box-shadow: inset -6px -8px 15px #4c1d9580, inset 3px 3px 9px #ffffffa0, 0 8px 26px #7c3aed66, 0 0 0 4px #a78bfa25;
      overflow: hidden;
    }
    .orb-core { position: absolute; inset: 12%; border-radius: 50%; background:
      radial-gradient(ellipse at 34% 25%, #ffffffb0 0%, transparent 30%),
      conic-gradient(from 50deg, transparent, #f0abfc90, transparent 35%, #c4b5fd99, transparent 75%);
      filter: blur(2px); animation: flow 8s linear infinite;
    }
    @keyframes flow { to { transform: rotate(360deg) } }
    .launcher-icon { display: none; color: white; position: absolute; inset: 0; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--accent), #6d28d9); border-radius: 50%; box-shadow: 0 8px 24px #6d28d950 }
    :host([data-open]) .launcher-icon { display: flex }
    .panel { position: absolute; right: 24px; bottom: 110px; width: 390px; max-width: calc(100vw - 32px);
      height: min(620px, calc(100dvh - 140px)); display: flex; flex-direction: column; overflow: hidden;
      border-radius: 24px; background: #fff; border: 1px solid #e9e1f6;
      box-shadow: 0 24px 70px #24104638, 0 4px 16px #24104618; animation: appear .22s ease-out;
    }
    @keyframes appear { from { opacity: 0; transform: translateY(10px) scale(.98) } to { opacity: 1; transform: none } }
    .header { background: linear-gradient(120deg, #211337, #362052 65%, #512a76); color: white;
      padding: 18px 18px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0 }
    .identity, .actions { display: flex; align-items: center; gap: 8px }
    .identity { gap: 10px }
    .logo-area { width: 42px; height: 42px; flex: 0 0 auto; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.1); display: flex; align-items: center; justify-content: center; overflow: hidden }
    .logo-area img { max-width: 100%; max-height: 100%; width: auto; height: auto; border-radius: 50%; object-fit: cover }
    .logo-area .initial-logo { font-size: 19px; line-height: 1; width: 100%; height: 100%; border-radius: 50%; background: var(--accent); color: white; display: flex; align-items: center; justify-content: center; font-weight: 500; text-align: center }
    .logo-area-welcome { width: 78px; height: 78px; margin: 0 auto 19px; border-radius: 50%; box-shadow: 0 4px 12px rgba(0,0,0,0.12); display: flex; align-items: center; justify-content: center; overflow: hidden }
    .logo-area-welcome img { max-width: 100%; max-height: 100%; width: auto; height: auto; border-radius: 50%; object-fit: cover }
    .logo-area-welcome .initial-logo { font-size: 32px; line-height: 1; width: 100%; height: 100%; border-radius: 50%; background: var(--accent); color: white; display: flex; align-items: center; justify-content: center; font-weight: 600; text-align: center }
    .name { font-size: 17px; line-height: 1.25; display: block; overflow-wrap: anywhere }
    .status { font-size: 12px; color: #e6d9f7; display: flex; align-items: center; gap: 6px }
    .status i { width: 7px; height: 7px; border-radius: 50%; background: #5ee5a5; box-shadow: 0 0 7px #5ee5a5 }
    .actions { gap: 4px }
    .actions button { border: 0; background: #ffffff14; color: white; border-radius: 10px; padding: 8px; display: grid; place-items: center }
    .actions button:hover { background: #ffffff30 }
    .body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; background: radial-gradient(ellipse at 50% 0%, #f1e8ff 0%, transparent 58%), #fcfbff; }
    .welcome { padding: 25px 22px 18px; text-align: center }
    .eyebrow { font-size: 10px; font-weight: 700; letter-spacing: .17em; color: #7550a2 }
    h2 { font-size: 26px; line-height: 1.2; letter-spacing: -.035em; margin: 6px 0 8px; color: var(--ink) }
    .welcome-text { margin: 0 auto 20px; color: var(--muted); font-size: 14px; max-width: 290px }
    .suggestions { display: grid; gap: 8px; text-align: left }
    .suggestion { border: 1px solid #e7def2; background: #ffffffdc; color: var(--ink); border-radius: 13px; padding: 11px 13px; text-align: left;
      display: flex; align-items: center; justify-content: space-between; gap: 8px; transition: background .15s, border-color .15s }
    .suggestion::after { content: "↗"; color: var(--accent); font-size: 17px }
    .suggestion:hover { background: #f4edff; border-color: var(--accent) }
    .messages { padding: 18px; display: flex; flex-direction: column; gap: 14px }
    .message { max-width: 90%; align-self: flex-start }
    .message.user { align-self: flex-end }
    .message-label { font-size: 11px; color: var(--muted); margin: 0 4px 4px }
    .user .message-label { text-align: right }
    .bubble { background: white; border: 1px solid #e8e0f2; border-radius: 15px 15px 15px 4px; padding: 10px 13px; white-space: pre-wrap; overflow-wrap: anywhere }
    .user .bubble { background: var(--accent); color: white; border: 0; border-radius: 15px 15px 4px 15px }
    .typing { padding: 0 20px 12px; color: var(--muted); font-size: 12px }
    .composer { display: flex; gap: 9px; align-items: flex-end; padding: 12px 16px 5px; background: white; border-top: 1px solid #eee8f5 }
    textarea { resize: none; flex: 1; min-width: 0; min-height: 44px; max-height: 100px; border: 1px solid #e4dcec; border-radius: 13px; padding: 11px 12px; background: #faf8fd; color: var(--ink) }
    .send { width: 44px; height: 44px; border: 0; border-radius: 13px; background: var(--accent); color: white; display: grid; place-items: center }
    .send:disabled, .reset:disabled { opacity: .5; cursor: wait }
    .footer { text-align: center; background: white; font-size: 10px; color: #847a92; padding: 4px 0 9px }
    @media(max-width:480px){.launcher{right:16px;bottom:16px;width:60px;height:60px}.panel{right:12px;bottom:88px;width:calc(100vw - 24px);max-width:none;height:min(620px,calc(100dvh - 108px))}.welcome{padding:18px 16px 12px}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
  \`;

  let host, root, config, messages = [], busy = false, opened = false;
  const defaults = {
    businessName: 'Your Company', assistantName: 'Aura', primaryColor: '8B5CF6',
    welcomeMessage: "Hi! I'm Aura, your AI assistant. Ask me anything!",
    suggestions: ['What can you help me with?', 'Tell me about your services', 'How do I get started?'],
    logo: null, logoInitial: null, webhookUrl: '', sessionId: null
  };
  const orb = \`<span class="orb-art" aria-hidden="true"><span class="orb-core"></span></span>\`;
  const icon = (name) => {
    const paths = {
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      send: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
      chat: '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.7-3.5A7.5 7.5 0 1 1 20 11.5Z"/>',
      reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5"/>'
    };
    return \`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\${paths[name]}</svg>\`;
  };

  function init(opts = {}) {
    if (host) host.remove();
    config = { ...defaults, ...opts };
    const storageKey = 'aura-client-session-' + (config.businessName || 'default').replace(/\s+/g, '-').toLowerCase();
    config.sessionId ||= localStorage.getItem(storageKey) || 'session-' + Math.random().toString(36).slice(2, 11);
    localStorage.setItem(storageKey, config.sessionId);
    messages = []; busy = false; opened = false;
    host = document.createElement('aura-widget');
    document.body.append(host);
    root = host.attachShadow({ mode: 'open' });
    const color = /^[0-9a-f]{6}$/i.test(String(config.primaryColor).replace(/^#/, '')) ? String(config.primaryColor).replace(/^#/, '') : '8B5CF6';
    host.style.setProperty('--accent', '#' + color);
    root.innerHTML = \`<style>\${styles}</style>
      <button class="launcher" aria-label="Open chat" aria-expanded="false">\${orb}<span class="launcher-icon">\${icon('close')}</span></button>
      <section class="panel" aria-label="Assistant chat" hidden>
        <header class="header"><div class="identity"><div class="logo-area"></div><div><strong class="name"></strong><div class="status"><i></i> Online</div></div></div>
        <div class="actions"><button class="reset" aria-label="New conversation" title="New conversation">\${icon('reset')}</button><button class="close" aria-label="Close chat">\${icon('close')} </button></div></header>
        <div class="body"><div class="welcome"><div class="logo-area-welcome"></div><div class="eyebrow">YOUR AI ASSISTANT</div><h2 class="greeting"></h2><p class="welcome-text"></p><div class="suggestions"></div></div>
        <div class="messages" role="log" aria-live="polite" hidden></div><div class="typing" hidden>Thinking<span>…</span></div></div>
        <form class="composer"><textarea rows="1" placeholder="Ask a question…" aria-label="Your message"></textarea><button class="send" type="submit" aria-label="Send message">\${icon('send')}</button></form>
        <div class="footer">Powered by <b>Aura</b></div>
      </section>\`;
    const q = s => root.querySelector(s);
    q('.name').textContent = config.assistantName;
    q('.status').append(document.createTextNode(' · ' + config.businessName));
    q('.greeting').textContent = \`Hello, I'm \${config.assistantName}\`;
    q('.welcome-text').textContent = config.welcomeMessage;
    q('.footer b').textContent = config.assistantName;
    q('.launcher').onclick = toggle; q('.close').onclick = close;
    q('.reset').onclick = () => { if (busy) return; resetSession(); };
    q('.composer').onsubmit = e => { e.preventDefault(); send(q('textarea').value); };
    q('textarea').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(q('textarea').value); } });
    
    const logoArea = q('.logo-area'), logoAreaWelcome = q('.logo-area-welcome');
    const renderLogo = (container) => {
      if (config.logo) {
        const img = document.createElement('img');
        img.src = config.logo;
        img.onerror = () => { if (config.logoInitial) container.innerHTML = \`<div class="initial-logo">\${config.logoInitial}</div>\`; else container.innerHTML = orb; };
        container.append(img);
      } else if (config.logoInitial) { container.innerHTML = \`<div class="initial-logo">\${config.logoInitial}</div>\`; }
      else { container.innerHTML = orb; }
    };
    renderLogo(logoArea); renderLogo(logoAreaWelcome);
    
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
    messages = []; render();
  }

  function q(s) { return root.querySelector(s); }
  function open() { if (!root) return; opened = true; q('.panel').hidden = false; q('.launcher').setAttribute('aria-expanded', 'true'); q('.launcher').setAttribute('aria-label', 'Close chat'); host.setAttribute('data-open', ''); }
  function close() { if (!root) return; opened = false; q('.panel').hidden = true; q('.launcher').setAttribute('aria-expanded', 'false'); q('.launcher').setAttribute('aria-label', 'Open chat'); host.removeAttribute('data-open'); q('.launcher').focus(); }
  function toggle() { opened ? close() : open(); }
  function render() {
    q('.welcome').hidden = messages.length > 0; q('.messages').hidden = messages.length === 0; q('.typing').hidden = !busy; q('.send').disabled = busy; q('.reset').disabled = busy;
    const list = q('.messages'); list.replaceChildren();
    for (const m of messages) {
      const item = document.createElement('div'); item.className = 'message ' + m.role;
      const label = document.createElement('div'); label.className = 'message-label'; label.textContent = m.role === 'user' ? 'You' : config.assistantName;
      const body = document.createElement('div'); body.className = 'bubble'; body.textContent = m.text;
      item.append(label, body); list.append(item);
    }
    const area = q('.body'); area.scrollTop = area.scrollHeight;
  }
  async function send(value) {
    const text = String(value || '').trim(); if (!text || busy) return; if (!opened) open();
    const currentRoot = root, currentConfig = config; q('textarea').value = ''; messages.push({ role: 'user', text }); busy = true; render();
    let reply;
    try {
      if (currentConfig.webhookUrl) {
        const res = await fetch(currentConfig.webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text, sessionId: currentConfig.sessionId }) });
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const data = await res.json();
        reply = data.reply || data.output || (Array.isArray(data) && data[0]?.output) || 'Unexpected response format.';
      } else { await new Promise(resolve => setTimeout(resolve, 650)); reply = 'Webhook URL not configured.'; }
    } catch (e) { reply = 'Sorry, connection error.'; console.error('Aura Error:', e); } finally { if (root === currentRoot) { messages.push({ role: 'assistant', text: reply }); busy = false; render(); } }
  }
  window.AuraWidget = { init, open, close, toggle, send, isOpen: () => opened };
})();
