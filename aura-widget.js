(function() {
  const styles = `
    :host {
      --accent: #8b5cf6; --ink: #211a35; --muted: #706981;
      --panel-border-color: #e9e1f6;
      --panel-border-width: 1px;
      --panel-radius: 24px;
      --panel-shadow: 0 24px 70px rgba(36, 16, 70, 0.22), 0 4px 16px rgba(36, 16, 70, 0.18);
      --launcher-border-color: transparent;
      --launcher-shadow: 0 8px 24px #6d28d950;
      --bubble-user-text-color: white;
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
      position: absolute; right: 24px; bottom: 24px; width: 72px; height: 72px; border: 1px solid var(--launcher-border-color); border-radius: 50%;
      background: transparent; padding: 0; display: grid; place-items: center;
      transition: transform .22s ease; isolation: isolate;
      box-shadow: var(--launcher-shadow);
    }
    .launcher:hover { transform: scale(1.07) }
    /* AI Pill: dark horizontal launcher with accent, title + subtitle */
    .launcher.ai-pill { display: flex; align-items: center; gap: 10px; width: auto; min-width: 130px; height: 48px; border-radius: 24px; background: #1a1a1a; border: none; padding: 0 12px; justify-content: flex-start; color: white; box-shadow: 0 8px 24px rgba(0,0,0,0.25); }
    .launcher.ai-pill .ai-pill { width: 24px; height: 24px; stroke: #fbbf24; stroke-width: 2.2; flex-shrink: 0; }
    .launcher.ai-pill .ai-pill-label { font-size: 12px; line-height: 1.1; white-space: nowrap; }
    .launcher.ai-pill .ai-pill-title { display: block; font-weight: 700; color: #fbbf24; }
    .launcher.ai-pill .ai-pill-sub { display: block; font-size: 10px; color: rgba(255,255,255,0.7); }
    .launcher.ai-pill:hover { transform: scale(1.03); background: #2a2a2a; }
    @media (max-width: 480px) { .launcher.ai-pill { min-width: 100px; height: 44px; } }

    /* Classic Chat: green circular speech-bubble button with optional welcome label */
    .launcher.classic { width: 72px; height: 72px; border-radius: 50%; background: var(--launcher-color); border: none; padding: 0; display: grid; place-items: center; color: white; box-shadow: var(--launcher-shadow); }
    .launcher.classic .launcher-art svg { width: 26px; height: 26px; stroke-width: 2.5; stroke: white; flex-shrink: 0; }
    .launcher.classic .classic-label { position: absolute; top: -24px; left: 50%; transform: translateX(-50%); font-size: 11px; background: #166534; color: white; padding: 3px 8px; border-radius: 10px; white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity .18s; }
    .launcher.classic:hover .classic-label { opacity: 1; }
    .launcher.classic:hover { transform: scale(1.05) }

    /* Robot launcher: face accent + accent badges */
    .launcher.robot { width: 72px; height: 72px; border-radius: 50%; border: 3px solid var(--launcher-color); background: white; padding: 0; color: var(--ink); }
    .launcher.robot .launcher-art svg { width: 24px; height: 24px; stroke-width: 2.2; stroke: currentColor; }
    .launcher.robot::before { content: ""; position: absolute; top: 6px; left: 6px; width: 12px; height: 12px; border-radius: 50%; background: #ff4d4f; box-shadow: 24px 0 0 #ff4d4f; }
    .launcher.robot::after { content: ""; position: absolute; bottom: 8px; left: 50%; width: 4px; height: 14px; transform: translateX(-50%); background: var(--launcher-color); border-radius: 2px; box-shadow: 8px 0 0 var(--launcher-color), -8px 0 0 var(--launcher-color); }
    /* Minimal launcher: circle dot + outline ring */
    .launcher.minimal { width: 72px; height: 72px; border-radius: 50%; border: 2px solid var(--launcher-color); background: transparent; padding: 0; color: var(--launcher-color); }
    .launcher.minimal .launcher-art svg { width: 20px; height: 20px; stroke-width: 2.5; stroke: currentColor; }
    @media (max-width: 480px) { .launcher.classic { width: 60px; height: 60px; } .launcher.robot { width: 60px; height: 60px; border-width: 2px; } .launcher.minimal { width: 60px; height: 60px; border-width: 2px; } }
    .launcher-art { display: inline-flex; align-items: center; justify-content: center; }
    .launcher-icon { display: none; color: white; position: absolute; inset: 0; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--launcher-color), var(--launcher-gradient-color)); border-radius: 50%; }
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
      border-radius: var(--panel-radius); background: var(--background-color);
      border: var(--panel-border-width) solid var(--panel-border-color);
      box-shadow: var(--panel-shadow);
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
    .initial-logo svg { width: 28px; height: 28px; }
    .name { font-size: 17px; line-height: 1.25; display: block; overflow-wrap: anywhere; color: var(--high-contrast-text-color); }
    .status { font-size: 12px; color: rgba(230, 217, 247, 0.99); display: flex; align-items: center; gap: 6px }
    .status i { width: 7px; height: 7px; border-radius: 50%; background: #5ee5a5; box-shadow: 0 0 7px #5ee5a5; }
    .actions button { border: 0; background: rgba(255, 255, 255, 0.085); color: white; border-radius: 10px; padding: 8px; display: grid; place-items: center }
    .actions button:hover { background: rgba(255, 255, 255, 0.3) }
    .body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; background: var(--background-gradient), var(--background-color); }
    .welcome { padding: 25px 22px 18px; text-align: center; background: var(--welcome-background-color); }
    .eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 0.17em; color: var(--secondary-text-color); margin-bottom: 8px; }
    h2 { font-size: 26px; line-height: 1.2; letter-spacing: -0.035em; margin: 0 0 12px; color: var(--high-contrast-text-color); }
    /* Remove the horizontal line above "YOUR AI ASSISTANT" */
    .eyebrow { margin-bottom: 8px; }
    h2 { margin: 0 0 12px; }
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
    .bubble { background: var(--bubble-background-color); border: 1px solid var(--border-color); border-radius: 15px 15px 15px 4px; padding: 10px 13px; white-space: pre-wrap; overflow-wrap: anywhere; }
    .user .bubble { background: var(--bubble-user-background-color); color: var(--bubble-user-text-color); border: 0; border-radius: 15px 15px 4px 15px; }
    .typing { padding: 0 20px 12px; color: var(--muted-text-color); font-size: 12px }
    .composer { display: flex; gap: 9px; align-items: center; padding: 8px 12px; background: var(--input-background-color); border-top: 1px solid var(--border-color); }
    textarea { resize: none; flex: 1; min-width: 0; min-height: 48px; border: 1px solid var(--border-color); border-radius: 20px; padding: 10px 14px; background: var(--input-background-color); color: var(--text-color); }
    textarea:focus { border-color: var(--accent); outline: none; }
    .send { width: 48px; height: 48px; border: 0; border-radius: 50%; background: var(--accent); color: white; display: grid; place-items: center }
    .send:disabled, .reset:disabled { opacity: 0.5; cursor: wait }
    .close { width: 44px; height: 44px; }
    .reset { width: 44px; height: 44px; }
    .footer { text-align: center; font-size: 10px; color: var(--muted-text-color); padding: 8px 0; background: var(--background-color); }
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
    messageUserTextColor: '#ffffff',
    messageSystemBg: '#ffffff',
    inputBg: '#faf8fd',
    logo: null,
    avatarStyle: 'black',
    webhookUrl: '',
    sessionId: null,
    panelBorderColor: '#e9e1f6',
    panelBorderWidth: '1px',
    panelRadius: '24px',
    panelShadow: '0 24px 70px rgba(36, 16, 70, 0.22), 0 4px 16px rgba(36, 16, 70, 0.18)',
    launcherBorderColor: 'transparent',
    launcherShadow: '0 8px 24px rgba(109, 40, 217, 0.3)',
    launcherDesign: 'orb'
  };
  const orb = `<span class="orb-art" aria-hidden="true"><span class="orb-core"></span></span>`;
  const silhouette = (color) => `<svg viewBox="0 0 24 24" fill="${color}" width="24" height="24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
  const designIcons = {
    classic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7a5 5 0 0 0-5 5v2h10V12a5 5 0 0 0-5-5z"/><path d="M19 21a2 2 0 0 1-2-2v-6a2 2 0 0 1-2-2H5a2 2 0 0 1-2 2v6a2 2 0 0 1-2 2v2a2 2 0 0 1 2 2h12a2 2 0 0 1 2-2z"/><path d="M12 17h4"/></svg>`,
    robot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><circle cx="9" cy="9.5" r="1"/><circle cx="15" cy="9.5" r="1"/><line x1="9.5" y1="2" x2="9.5" y2="6"/><line x1="14.5" y1="2" x2="14.5" y2="6"/></svg>`,
    minimal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/></svg>`,
    aiPill: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8l4 4m-4-4-4 4"/><rect x="3" y="13" width="18" height="6" rx="3"/></svg>`
  };
  const validLauncherDesigns = ['orb', 'ai-pill', 'classic', 'robot', 'minimal'];
  const normalizeLauncherDesign = (design) => validLauncherDesigns.includes(String(design || '').toLowerCase()) ? String(design).toLowerCase() : defaults.launcherDesign;
  const launcherArt = (design) => {
    switch (design) {
      case 'ai-pill': return `<span class="launcher-art ai-pill">${designIcons.aiPill}</span><span class="ai-pill-label"><span class="ai-pill-title">Aura</span><span class="ai-pill-sub">Ask anything</span></span>`;
      case 'classic': return `<span class="launcher-art classic">${designIcons.classic}</span><span class="classic-label">Welcome</span>`;
      case 'robot':   return `<span class="launcher-art">${designIcons.robot}</span>`;
      case 'minimal': return `<span class="launcher-art">${designIcons.minimal}</span>`;
      default:        return orb;
    }
  };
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
    const color = /^[0-9a-f]{6}$/i.test(String(config.primaryColor).replace(/^#/, '')) ? String(config.primaryColor).replace(/^#/, '') : defaults.primaryColor.replace('#', '');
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
      if (key === 'messageUserTextColor') host.style.setProperty('--bubble-user-text-color', value ?? defaults.messageUserTextColor);
      if (key === 'messageSystemBg') host.style.setProperty('--bubble-background-color', value ?? defaults.messageSystemBg);
      if (key === 'inputBg') host.style.setProperty('--input-background-color', value ?? defaults.inputBg);
      if (key === 'panelBorderColor') host.style.setProperty('--panel-border-color', value ?? defaults.panelBorderColor);
      if (key === 'panelBorderWidth') host.style.setProperty('--panel-border-width', typeof value === 'number' ? value + 'px' : value);
      if (key === 'panelRadius') host.style.setProperty('--panel-radius', typeof value === 'number' ? value + 'px' : value);
      if (key === 'panelShadow') host.style.setProperty('--panel-shadow', value ?? defaults.panelShadow);
      if (key === 'launcherBorderColor') host.style.setProperty('--launcher-border-color', value ?? defaults.launcherBorderColor);
      if (key === 'launcherShadow') host.style.setProperty('--launcher-shadow', value ?? defaults.launcherShadow);
      if (key === 'launcherDesign') config.launcherDesign = normalizeLauncherDesign(value);
    });
    host.style.setProperty('--accent-accessible', '#a78bfa');
    root.innerHTML = `<style>${styles}</style>
      <button class="launcher ${config.launcherDesign}" aria-label="Open chat" aria-expanded="false">${launcherArt(config.launcherDesign)}<span class="launcher-icon">${icon('close')}</span></button>
      <section class="panel" aria-label="Assistant chat" hidden>
        <header class="header"><div class="identity"><div class="logo-area"></div><div><strong class="name"></strong><div class="status"><i></i> Online</div></div></div>
        <div class="actions"><button class="reset" aria-label="New conversation" title="New conversation">${icon('reset')}</button><button class="close" aria-label="Close chat">${icon('close')}</button></div></header>
        <div class="body"><div class="welcome"><div class="logo-area-welcome"></div><div class="eyebrow">YOUR AI ASSISTANT</div><h2 class="greeting"></h2><p class="welcome-text"></p><div class="suggestions"></div></div>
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

    const logoArea = q('.logo-area'), logoAreaWelcome = q('.logo-area-welcome');
    const avatarColor = config.avatarStyle === 'white' ? '#FFFFFF' : '#1E293B';
    const renderLogo = (container) => {
      if (config.logo) {
        const img = document.createElement('img');
        img.src = config.logo;
        img.style.width = '100%'; img.style.height = '100%'; img.style.objectFit = 'cover';
        img.onerror = () => { if (config.logoInitial) container.innerHTML = `<div class="initial-logo">${config.logoInitial}</div>`; else container.innerHTML = silhouette(avatarColor); };
        container.append(img);
      } else if (config.logoInitial) { container.innerHTML = `<div class="initial-logo">${config.logoInitial}</div>`; }
      else { container.innerHTML = silhouette(avatarColor); }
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

    // AbortController for 30-second request timeout
    let abortController = new AbortController();
    const timeoutId = setTimeout(() => abortController.abort(), 30000);

    let reply;
    try {
      if (currentConfig.webhookUrl) {
        const res = await fetch(currentConfig.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, sessionId: currentConfig.sessionId }),
          signal: abortController.signal
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        reply = data.reply || data.output || (Array.isArray(data) && data[0]?.output) || 'Unexpected response format.';
      } else { await new Promise(resolve => setTimeout(resolve, 650)); reply = 'Webhook URL not configured.'; }
    } catch (e) {
      if (e.name !== 'AbortError') {
        reply = 'Sorry, connection error.';
      } else {
        reply = 'Sorry, the request timed out after 30 seconds. Please try again.';
      }
    } finally {
      // Clean up timeout timer and abort controller
      clearTimeout(timeoutId);
      abortController.abort();
      abortController = null;
      if (root === currentRoot) { messages.push({ role: 'assistant', text: reply }); busy = false; render(); }
    }
  }
  window.AuraWidget = { init, open, close, toggle, send, isOpen: () => opened };
})();
