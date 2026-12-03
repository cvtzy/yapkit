// YapKit by cvtzy. See NOTICE and LICENSE.
(() => {
  if (location.protocol !== 'https:' || !['yapin.gg','www.yapin.gg'].includes(location.hostname) || document.querySelector('yapkit-ui')) return;
  const PANEL_CSS = ":host{all:initial;--accent:#f098d7;color-scheme:dark;font:14px/1.5 system-ui,sans-serif;color:#f3edf4}\n*{box-sizing:border-box}[hidden]{display:none!important}\nbutton,input,select{font:inherit;color:inherit}button,select,input[type=checkbox],input[type=color],input[type=range]{cursor:pointer}\nbutton,input:not([type=checkbox],[type=color],[type=range]),select{background:#302832;border:1px solid #56465a;border-radius:9px;padding:.48rem .65rem;min-height:36px}\nbutton:hover,summary:hover,button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}\n:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.launcher{position:fixed;right:16px;bottom:16px;z-index:2147483646;color:#ffeffa;border:1px solid var(--accent);box-shadow:0 6px 24px #0008;font-weight:750}\n:host([data-side=left]) .launcher{left:16px;right:auto}\ndialog{background:#211b24;border:1px solid #614963;border-radius:18px;color:#f7f0f7;width:min(770px,calc(100vw - 20px));max-height:min(800px,calc(100dvh - 20px));padding:0;box-shadow:0 22px 100px #000b}\ndialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:#100b17ba}\nheader,footer{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:13px 20px}\nh1,h2,p{margin:0}h1{font-size:26px;color:var(--accent)}h2{font-size:16px;margin:1rem 0 .5rem}\nnav,.filters,.actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\nnav{padding:0 20px 10px;border-bottom:1px solid #4a384e}\nmain{overflow:auto;padding:14px 20px}\n.filters input[type=search]{flex:1;min-width:120px}.filters label{white-space:nowrap}\ndetails{margin-top:10px;border:1px solid #513e54;border-radius:11px;overflow:hidden}\nsummary{padding:8px 12px;background:#302632;cursor:pointer;font-weight:650}\n.plugin{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 12px;border-top:1px solid #443347;cursor:pointer}\nsmall{display:block;color:#d1c2d3}input[type=checkbox],input[type=range]{accent-color:var(--accent)}\n.fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.fields label{display:grid;gap:4px}.fields input,.fields select{width:100%;min-width:0}\ninput[type=color]{width:100%;height:36px;border:1px solid #56465a;border-radius:8px;background:#302832}\n.actions{margin-top:.8rem}.preview{display:flex;min-height:110px;align-items:end;border:1px solid #513e54;border-radius:12px;background-size:cover;background-position:center;padding:12px;margin-top:12px;overflow:hidden}\n.preview span{background:#211b24db;padding:5px 9px;border-radius:7px}\nfooter{border-top:1px solid #4a384e;color:#dbc8dd;font-size:12px}footer a{color:var(--accent)}\n.status{min-height:1.5rem;margin:0 20px 6px;color:#f5c9ed}\n@media(max-width:500px){header,footer,nav,main{padding-inline:10px}.filters input[type=search]{flex-basis:100%}}\n\n:host([data-theme=glass]) dialog {\n  background:linear-gradient(155deg,#304361e8,#171f38eb);\n  border-color:#ceebff66;\n  backdrop-filter:blur(22px) saturate(1.35);\n  box-shadow:inset 0 1px #ffffff44,0 22px 100px #050a21aa;\n}\n:host([data-theme=glass]) :is(summary,button,select,.launcher) {\n  background:linear-gradient(155deg,#ffffff20,#ffffff0b),#263650;\n  border-color:#ceebff46;\n}\n\n:host{--yk-duration:220ms;--yk-offset:0px;--notch-edge:clamp(8px,2vw,24px);--yk-ease:cubic-bezier(.23,.82,.28,1)}\n:host([data-motion=spring]){--yk-ease:cubic-bezier(.18,1.28,.36,1)}\n.launcher{\n  right:var(--notch-edge);bottom:calc(env(safe-area-inset-bottom,0px) + var(--yk-offset));\n  display:flex;align-items:center;gap:7px;min-height:40px;padding:6px 11px;\n  border-radius:19px 19px 6px 6px;background:linear-gradient(145deg,#32283e,#16121d);\n  transition:padding var(--yk-duration) var(--yk-ease),gap var(--yk-duration) var(--yk-ease),background-color var(--yk-duration),transform var(--yk-duration) var(--yk-ease)\n}\n:host([data-side=left]) .launcher{left:var(--notch-edge);right:auto}\n.notch-mark{color:var(--accent);font-size:17px;line-height:1}\n.notch-label{max-width:65px;overflow:hidden;white-space:nowrap;transition:max-width var(--yk-duration) var(--yk-ease),opacity var(--yk-duration)}\n.notch-chevron{line-height:1;color:var(--accent);transition:transform var(--yk-duration)}\n:host([data-notch=icon]) .launcher:not(:hover,:focus-visible,[aria-expanded=true]){gap:0}\n:host([data-notch=icon]) .launcher:not(:hover,:focus-visible,[aria-expanded=true]) :is(.notch-label,.notch-chevron){max-width:0;overflow:hidden;opacity:0}\n.launcher:is(:hover,:focus-visible){transform:translateY(-3px);padding-inline:15px}\n.launcher[aria-expanded=true] .notch-chevron{transform:rotate(180deg)}\ndialog{position:fixed;inset:auto var(--notch-edge) calc(env(safe-area-inset-bottom,0px) + var(--yk-offset) + 48px) auto;margin:0;max-height:min(800px,calc(100dvh - var(--yk-offset) - 64px));transform-origin:bottom right}\n:host([data-side=left]) dialog{inset-inline:auto;left:var(--notch-edge);transform-origin:bottom left}\n@keyframes yk-panel-enter{from{opacity:0;transform:translateY(9px) scale(.975)}to{opacity:1;transform:none}}\ndialog[open]{animation:yk-panel-enter var(--yk-duration) var(--yk-ease)}\nmain section:not([hidden]){animation:yk-panel-enter var(--yk-duration) ease-out}\n#developer>label{display:block;margin-top:12px}\n#custom-source{width:100%;border-radius:8px;background:#19151c;border:1px solid #56465a;color:#f3edf4;padding:10px;resize:vertical;font:13px ui-monospace,monospace}\n.developer-help{padding:9px 12px}\n#credits a{color:var(--accent)}\n@media(prefers-reduced-motion:reduce){\n  .launcher,.notch-label,.notch-chevron{transition:none}\n  dialog[open],main section:not([hidden]){animation:none}\n  .launcher:is(:hover,:focus-visible){transform:none}\n}\n\n.center-notch{position:fixed;z-index:2147483646;top:env(safe-area-inset-top,0px);left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 22px)}\n.center-trigger{display:flex;align-items:center;justify-content:center;gap:10px;margin:auto;padding:7px 15px;min-width:min(184px,50vw);min-height:45px;border-radius:0 0 18px 18px;background:#1c1625;box-shadow:0 6px 28px #0008;transition:padding var(--yk-duration) var(--yk-ease)}\n.center-trigger:is(:hover,:focus-visible,[aria-expanded=true]){padding-inline:23px}\n.center-trigger>span:first-child{color:var(--accent)}\n.center-trigger time{font-variant-numeric:tabular-nums;color:#e5d5ec}\n#center-tools{position:absolute;top:calc(100% + 7px);left:50%;transform:translateX(-50%);width:min(350px,calc(100vw - 22px));max-height:min(70dvh,460px);overflow:auto;padding:12px;background:#211b2af5;border:1px solid #a98eb261;border-radius:17px;box-shadow:0 12px 44px #0009;transform-origin:top center;animation:yk-tools-in var(--yk-duration) var(--yk-ease)}\n@keyframes yk-tools-in{from{opacity:0;transform:translate(-50%,-8px) scale(.95)}}\n#center-tools nav{padding:0 0 8px}#center-tools nav button{flex:1;padding-inline:4px}\n#center-tools form,#center-tools label{display:grid;gap:5px}\n#center-tools form{margin-block:8px}\n#center-tools textarea{width:100%;background:#302832;color:inherit;border:1px solid #56465a;border-radius:8px;padding:8px;resize:vertical;font:inherit}\n#center-tools [role=status]{white-space:pre-wrap;overflow-wrap:anywhere}\n@media(max-width:500px){.center-trigger{gap:5px;padding-inline:8px}.center-trigger>span:nth-child(2){display:none}}\n@media(prefers-reduced-motion:reduce){.center-trigger{transition:none}#center-tools{animation:none}}\n\n.yk-chat-actions{display:flex;align-items:end;gap:6px;margin-block:6px}.yk-chat-actions label{flex:1;min-width:0}.yk-chat-actions :is(select,input){width:100%;min-width:0}\n#yk-transcript{max-height:230px;overflow:auto;overscroll-behavior:contain}\n#yk-transcript p{margin:5px 0;padding:7px 9px;border-radius:8px;background:#302538;white-space:pre-wrap;overflow-wrap:anywhere}\n#yk-transcript strong{display:block;color:var(--accent)}\n";
  const LEGACY_THEMES = {"AnticBlue.css":"/* #2e3440, #242933, #4c566a, #88c0d0 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #2e3440 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #242933 !important;\n  border-right: 1px solid #4c566a !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #d8dee9 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #88c0d0 !important;\n}\n\n.channel-item.active {\n  background-color: #3b4252 !important;\n  border-left: 3px solid #88c0d0 !important;\n}\n\n.msg:hover {\n  background-color: rgba(76, 86, 106, 0.3) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(136, 192, 208, 0.15) !important;\n  border-left: 2px solid #88c0d0;\n}\n\n.composer-box {\n  background-color: #3b4252 !important;\n  border: 1px solid #4c566a !important;\n}\n.composer-box textarea {\n  color: #d8dee9 !important;\n}\n.composer-box:focus-within {\n  border-color: #88c0d0 !important;\n  box-shadow: 0 0 10px rgba(136, 192, 208, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #2e3440; }\n::-webkit-scrollbar-thumb { background: #4c566a; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #88c0d0; }","Stuff.css":"/* #151b29, #1e283d, #55cdfc, #f7a8b8 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background: linear-gradient(135deg, #151b29 0%, #1e283d 50%, #1a2234 100%) !important;\n}\n.topbar, nav.rail, aside.sidebar, .side-panel {\n  background: rgba(21, 27, 41, 0.75) !important;\n  backdrop-filter: blur(12px) !important;\n  -webkit-backdrop-filter: blur(12px) !important;\n  border-right: 1px solid rgba(85, 205, 252, 0.15) !important;\n}\n.user-bar {\n  background: rgba(21, 27, 41, 0.9) !important;\n  border-right: 1px solid rgba(85, 205, 252, 0.15) !important;\n  overflow: visible !important;\n}\n.sidebar-head {\n  background: transparent !important;\n  border-bottom: 1px solid rgba(247, 168, 184, 0.15) !important;\n}\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #f0f4f8 !important;\n}\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #f7a8b8 !important;\n  transition: all 0.25s ease !important;\n}\na:hover, .mention:hover {\n  color: #55cdfc !important;\n  text-shadow: 0 0 8px rgba(85, 205, 252, 0.6) !important;\n}\n.channel-item.active {\n  background: linear-gradient(90deg, rgba(247, 168, 184, 0.2), rgba(85, 205, 252, 0.05)) !important;\n  border-left: 3px solid #f7a8b8 !important;\n  border-radius: 0 10px 10px 0 !important;\n}\n.rail-item {\n  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) !important;\n  border-radius: 14px !important;\n}\n.rail-item:hover {\n  transform: scale(1.1) !important;\n}\n.rail-item.active {\n  background: linear-gradient(135deg, rgba(85, 205, 252, 0.4), rgba(247, 168, 184, 0.4)) !important;\n  box-shadow: 0 0 12px rgba(85, 205, 252, 0.3) !important;\n}\n.msg {\n  border-radius: 10px !important;\n  margin: 4px 8px !important;\n  padding: 4px 8px !important;\n  transition: background 0.2s ease !important;\n}\n.msg:hover {\n  background: rgba(85, 205, 252, 0.04) !important;\n}\n.msg.mentioned {\n  background: linear-gradient(90deg, rgba(247, 168, 184, 0.18), transparent) !important;\n  border-left: 3px solid #f7a8b8 !important;\n}\n.composer-box {\n  background: rgba(29, 39, 58, 0.7) !important;\n  backdrop-filter: blur(8px) !important;\n  border: 1px solid rgba(85, 205, 252, 0.25) !important;\n  border-radius: 16px !important;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25) !important;\n  transition: all 0.25s ease !important;\n}\n.composer-box:focus-within {\n  border-color: #f7a8b8 !important;\n  box-shadow: 0 0 16px rgba(247, 168, 184, 0.3) !important;\n}\n.composer-box textarea {\n  color: #f0f4f8 !important;\n}\n.reaction {\n  background: rgba(255, 255, 255, 0.06) !important;\n  border: 1px solid rgba(85, 205, 252, 0.2) !important;\n  border-radius: 12px !important;\n}\n.reaction.mine {\n  background: rgba(247, 168, 184, 0.25) !important;\n  border-color: #f7a8b8 !important;\n}\n.profile-card, .popout, [role=\"dialog\"], [role=\"menu\"] {\n  background-color: #1a2234 !important;\n  border: 1px solid rgba(85, 205, 252, 0.2) !important;\n  border-radius: 12px !important;\n  z-index: 10000 !important;\n  overflow: visible !important;\n}\n","adhd_muted.css":"/* #2a2a32, #343440, #444450, #b8b8c8 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #2a2a32 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #343440 !important;\n  border-right: 1px solid #444450 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #b8b8c8 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #8a8aa8 !important;\n}\n\n.channel-item.active {\n  background-color: #444450 !important;\n  border-left: 3px solid #8a8aa8 !important;\n}\n\n.msg:hover {\n  background-color: rgba(52, 52, 64, 0.35) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(138, 138, 168, 0.1) !important;\n  border-left: 2px solid #8a8aa8 !important;\n}\n\n.composer-box {\n  background-color: #343440 !important;\n  border: 1px solid #444450 !important;\n}\n\n.composer-box textarea {\n  color: #b8b8c8 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #8a8aa8 !important;\n  box-shadow: 0 0 10px rgba(138, 138, 168, 0.1) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #2a2a32; }\n::-webkit-scrollbar-thumb { background: #444450; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #8a8aa8; }\n","amoled.css":"/* #000000, #0a0a0a, #1a1a1a, #3b82f6 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #000000 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #000000 !important;\n  border-right: 1px solid #1a1a1a !important;\n}\n\n.main-head {\n  border-bottom: 1px solid #1a1a1a !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #ffffff !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #3b82f6 !important;\n}\n\n.channel-item.active {\n  background-color: #1a1a1a !important;\n  border-left: 3px solid #3b82f6 !important;\n}\n\n.msg:hover {\n  background-color: #0a0a0a !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(59, 130, 246, 0.1) !important;\n  border-left: 2px solid #3b82f6;\n}\n\n.composer-box {\n  background-color: #0a0a0a !important;\n  border: 1px solid #1a1a1a !important;\n}\n.composer-box textarea {\n  color: #ffffff !important;\n}\n.composer-box:focus-within {\n  border-color: #3b82f6 !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #000000; }\n::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #3b82f6; }","bamboo.css":"/* #142114, #1e3124, #2a4a3e, #c8e6c9 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #142114 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1e3124 !important;\n  border-right: 1px solid #2a4a3e !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #c8e6c9 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #4caf50 !important;\n}\n\n.channel-item.active {\n  background-color: #2a4a3e !important;\n  border-left: 3px solid #4caf50 !important;\n}\n\n.msg:hover {\n  background-color: rgba(42, 74, 62, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(76, 175, 80, 0.15) !important;\n  border-left: 2px solid #81c784 !important;\n}\n\n.composer-box {\n  background-color: #1e3124 !important;\n  border: 1px solid #2a4a3e !important;\n}\n\n.composer-box textarea {\n  color: #c8e6c9 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #4caf50 !important;\n  box-shadow: 0 0 10px rgba(76, 175, 80, 0.15) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #142114; }\n::-webkit-scrollbar-thumb { background: #2a4a3e; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #4caf50; }\n","candy_pastel.css":"/* #f8e1f4, #ffe5ec, #b583ff, #ff9ff3 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #f8e1f4 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #ffe5ec !important;\n  border-right: 1px solid #ff9ff3 !important;\n}\n\n.main-head {\n  border-bottom: 1px solid #ff9ff3 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #5a3d5a !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #b583ff !important;\n  font-weight: 600 !important;\n}\n\n.channel-item.active {\n  background-color: #ff9ff3 !important;\n  color: #5a3d5a !important;\n  border-left: 3px solid #b583ff !important;\n  border-radius: 12px !important;\n}\n\n.channel-item.active * {\n  color: #5a3d5a !important;\n}\n\n.rail-item {\n  border-radius: 12px !important;\n  border: 1px solid transparent !important;\n}\n\n.rail-item.active {\n  background-color: #b583ff !important;\n  border: 1px solid #ff9ff3 !important;\n}\n\n.msg {\n  border-radius: 14px !important;\n  border-left: 4px solid transparent !important;\n}\n\n.msg:hover {\n  background-color: #ffe5ec !important;\n  border-left: 4px solid #ff9ff3 !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(181, 131, 255, 0.15) !important;\n  border-left: 4px solid #b583ff !important;\n}\n\n.composer-box {\n  background-color: #ffe5ec !important;\n  border: 1px solid #ff9ff3 !important;\n  border-radius: 16px !important;\n}\n\n.composer-box textarea {\n  color: #5a3d5a !important;\n}\n\n.composer-box:focus-within {\n  border-color: #b583ff !important;\n  box-shadow: 0 0 12px rgba(181, 131, 255, 0.25) !important;\n}\n\n::-webkit-scrollbar { width: 10px; }\n::-webkit-scrollbar-track { background: #f8e1f4; }\n::-webkit-scrollbar-thumb { background: #ff9ff3; border-radius: 5px; }\n::-webkit-scrollbar-thumb:hover { background: #b583ff; }\n","catppuccin_animated.css":"/* #1e1e2f, #2a2a40, #45475a, #a78bfa */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background: linear-gradient(135deg, #1e1e2f 0%, #2a2a40 100%) !important;\n}\n.topbar, nav.rail, aside.sidebar, .side-panel {\n  background: rgba(30, 30, 47, 0.5) !important;\n  backdrop-filter: blur(16px) !important;\n  -webkit-backdrop-filter: blur(16px) !important;\n  border-right: 1px solid rgba(255, 255, 255, 0.05) !important;\n}\n.user-bar {\n  background: rgba(30, 30, 47, 0.85) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  border-right: 1px solid rgba(255, 255, 255, 0.05) !important;\n  overflow: visible !important;\n}\n.profile-card, .popout, [role=\"dialog\"], [role=\"menu\"] {\n  z-index: 10000 !important;\n  overflow: visible !important;\n}\n.sidebar-head {\n  background: transparent !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;\n}\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #e2e2e2 !important;\n}\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #a78bfa !important;\n  transition: color 0.3s ease !important;\n}\n.channel-item.active {\n  background: rgba(167, 139, 250, 0.15) !important;\n  border-left: 3px solid #a78bfa !important;\n  border-radius: 0 8px 8px 0 !important;\n}\n.rail-item {\n  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) !important;\n}\n.rail-item:hover {\n  transform: scale(1.1) !important;\n}\n.rail-item.active {\n  background: rgba(167, 139, 250, 0.2) !important;\n}\n.msg {\n  animation: slideUpFade 0.4s ease-out forwards !important;\n  border-radius: 8px !important;\n  margin: 4px 8px !important;\n}\n@keyframes slideUpFade {\n  from { opacity: 0; transform: translateY(10px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n.msg:hover {\n  background: rgba(255, 255, 255, 0.03) !important;\n}\n.msg.mentioned {\n  background: rgba(167, 139, 250, 0.1) !important;\n  border-left: 2px solid #a78bfa !important;\n}\n.invite-cta {\n  background: rgba(255, 255, 255, 0.05) !important;\n  border: 1px solid rgba(255, 255, 255, 0.1) !important;\n  color: #e2e2e2 !important;\n  transition: all 0.3s ease !important;\n}\n.invite-cta:hover {\n  background: rgba(255, 255, 255, 0.1) !important;\n  transform: translateY(-2px) !important;\n}\n.msg-long-toggle {\n  background: rgba(255, 255, 255, 0.05) !important;\n  color: #a78bfa !important;\n  border: 1px solid rgba(255, 255, 255, 0.1) !important;\n  transition: all 0.2s ease !important;\n}\n.msg-long-toggle:hover {\n  background: rgba(167, 139, 250, 0.2) !important;\n}\n.reaction {\n  background: rgba(255, 255, 255, 0.05) !important;\n  border: 1px solid rgba(255, 255, 255, 0.1) !important;\n  border-radius: 12px !important;\n  transition: transform 0.2s ease, background 0.2s ease !important;\n}\n.reaction:hover {\n  transform: translateY(-2px) scale(1.05) !important;\n}\n.reaction.mine {\n  background: rgba(167, 139, 250, 0.2) !important;\n  border-color: #a78bfa !important;\n}\n.composer-box {\n  background: rgba(0, 0, 0, 0.2) !important;\n  backdrop-filter: blur(10px) !important;\n  -webkit-backdrop-filter: blur(10px) !important;\n  border: 1px solid rgba(255, 255, 255, 0.1) !important;\n  border-radius: 16px !important;\n  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2) !important;\n  transition: all 0.3s ease !important;\n}\n.composer-box textarea {\n  color: #e2e2e2 !important;\n}\n.composer-box:focus-within {\n  border-color: #a78bfa !important;\n  box-shadow: 0 4px 30px rgba(167, 139, 250, 0.2) !important;\n  transform: translateY(-2px) !important;\n}\n::-webkit-scrollbar { width: 6px; }\n::-webkit-scrollbar-track { background: transparent; }\n::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); border-radius: 10px; }\n::-webkit-scrollbar-thumb:hover { background: #a78bfa; }\n","catppuccin_frappe.css":"/* #303446, #292c3c, #414559, #ca9ee6 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #303446 !important;\n}\n.topbar, nav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #292c3c !important;\n  border-right: 1px solid rgba(65, 69, 89, 0.5) !important;\n  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.2) !important;\n}\n.sidebar-head {\n  background-color: #292c3c !important;\n  border-bottom: 1px solid rgba(65, 69, 89, 0.5) !important;\n}\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #c6d0f5 !important;\n}\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #ca9ee6 !important;\n  transition: color 0.3s ease, text-shadow 0.3s ease !important;\n}\na:hover, .mention:hover {\n  text-shadow: 0 0 8px rgba(202, 158, 230, 0.5) !important;\n}\n.channel-item.active {\n  background-color: rgba(65, 69, 89, 0.8) !important;\n  border-left: 3px solid #ca9ee6 !important;\n  border-radius: 0 8px 8px 0 !important;\n}\n.rail-item {\n  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) !important;\n  border-radius: 12px !important;\n}\n.rail-item:hover {\n  transform: scale(1.08) !important;\n}\n.rail-item.active {\n  background-color: rgba(65, 69, 89, 0.8) !important;\n}\n.msg {\n  border-radius: 16px !important;\n  margin: 6px 12px !important;\n  padding: 4px 8px !important;\n  transition: background-color 0.3s ease, box-shadow 0.3s ease !important;\n}\n.msg:hover {\n  background-color: rgba(65, 69, 89, 0.3) !important;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;\n}\n.msg.mentioned {\n  background-color: rgba(202, 158, 230, 0.1) !important;\n  border-left: 2px solid #ca9ee6 !important;\n}\n.invite-cta {\n  background-color: #414559 !important;\n  color: #c6d0f5 !important;\n  border-radius: 16px !important;\n  transition: all 0.3s ease !important;\n}\n.invite-cta:hover {\n  background-color: #51576d !important;\n  transform: translateY(-2px) !important;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2) !important;\n}\n.msg-long-toggle {\n  background-color: #414559 !important;\n  color: #ca9ee6 !important;\n  border: none !important;\n  border-radius: 12px !important;\n  transition: all 0.2s ease !important;\n}\n.msg-long-toggle:hover {\n  background-color: #51576d !important;\n}\n.reaction {\n  background-color: #414559 !important;\n  border: none !important;\n  border-radius: 20px !important;\n  transition: transform 0.2s ease, background 0.2s ease !important;\n}\n.reaction:hover {\n  transform: translateY(-2px) scale(1.05) !important;\n}\n.reaction.mine {\n  background-color: rgba(202, 158, 230, 0.2) !important;\n  border: 1px solid #ca9ee6 !important;\n}\n.composer-box {\n  background-color: #414559 !important;\n  border: 1px solid transparent !important;\n  border-radius: 20px !important;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;\n  transition: all 0.3s ease !important;\n}\n.composer-box textarea {\n  color: #c6d0f5 !important;\n}\n.composer-box:focus-within {\n  border-color: #ca9ee6 !important;\n  box-shadow: 0 4px 25px rgba(202, 158, 230, 0.2) !important;\n  transform: translateY(-2px) !important;\n}\n::-webkit-scrollbar { width: 10px; }\n::-webkit-scrollbar-track { background: transparent; }\n::-webkit-scrollbar-thumb { background: #51576d; border-radius: 10px; border: 2px solid #303446; }\n::-webkit-scrollbar-thumb:hover { background: #ca9ee6; }","catppuccin_mocha.css":"/* #1e1e2e, #181825, #313244, #cba6f7 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #1e1e2e !important;\n}\n.topbar, nav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #181825 !important;\n  border-right: 1px solid rgba(49, 50, 68, 0.5) !important;\n  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.2) !important;\n}\n.sidebar-head {\n  background-color: #181825 !important;\n  border-bottom: 1px solid rgba(49, 50, 68, 0.5) !important;\n}\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #cdd6f4 !important;\n}\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #cba6f7 !important;\n  transition: color 0.3s ease, text-shadow 0.3s ease !important;\n}\na:hover, .mention:hover {\n  text-shadow: 0 0 8px rgba(203, 166, 247, 0.5) !important;\n}\n.channel-item.active {\n  background-color: rgba(49, 50, 68, 0.8) !important;\n  border-left: 3px solid #cba6f7 !important;\n  border-radius: 0 8px 8px 0 !important;\n}\n.rail-item {\n  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) !important;\n}\n.rail-item:hover {\n  transform: scale(1.08) !important;\n}\n.rail-item.active {\n  background-color: rgba(49, 50, 68, 0.8) !important;\n}\n.msg {\n  border-radius: 12px !important;\n  margin: 6px 12px !important;\n  padding: 4px 8px !important;\n  transition: background-color 0.3s ease, box-shadow 0.3s ease !important;\n}\n.msg:hover {\n  background-color: rgba(49, 50, 68, 0.3) !important;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;\n}\n.msg.mentioned {\n  background-color: rgba(203, 166, 247, 0.1) !important;\n  border-left: 2px solid #cba6f7 !important;\n}\n.invite-cta {\n  background-color: #313244 !important;\n  color: #cdd6f4 !important;\n  border-radius: 12px !important;\n  transition: all 0.3s ease !important;\n}\n.invite-cta:hover {\n  background-color: #45475a !important;\n  transform: translateY(-2px) !important;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2) !important;\n}\n.msg-long-toggle {\n  background-color: #313244 !important;\n  color: #cba6f7 !important;\n  border: none !important;\n  border-radius: 8px !important;\n  transition: all 0.2s ease !important;\n}\n.msg-long-toggle:hover {\n  background-color: #45475a !important;\n}\n.reaction {\n  background-color: #313244 !important;\n  border: none !important;\n  border-radius: 16px !important;\n  transition: transform 0.2s ease, background 0.2s ease !important;\n}\n.reaction:hover {\n  transform: translateY(-2px) scale(1.05) !important;\n}\n.reaction.mine {\n  background-color: rgba(203, 166, 247, 0.2) !important;\n  border: 1px solid #cba6f7 !important;\n}\n.composer-box {\n  background-color: #313244 !important;\n  border: 1px solid transparent !important;\n  border-radius: 16px !important;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;\n  transition: all 0.3s ease !important;\n}\n.composer-box textarea {\n  color: #cdd6f4 !important;\n}\n.composer-box:focus-within {\n  border-color: #cba6f7 !important;\n  box-shadow: 0 4px 25px rgba(203, 166, 247, 0.2) !important;\n  transform: translateY(-2px) !important;\n}\n::-webkit-scrollbar { width: 10px; }\n::-webkit-scrollbar-track { background: transparent; }\n::-webkit-scrollbar-thumb { background: #45475a; border-radius: 10px; border: 2px solid #1e1e2e; }\n::-webkit-scrollbar-thumb:hover { background: #cba6f7; }","catppucin_macchiato.css":"/* #24273a, #1e2030, #363a4f, #c6a0f6 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #24273a !important;\n}\n.topbar, nav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1e2030 !important;\n  border-right: 1px solid rgba(54, 58, 79, 0.5) !important;\n  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.2) !important;\n}\n.sidebar-head {\n  background-color: #1e2030 !important;\n  border-bottom: 1px solid rgba(54, 58, 79, 0.5) !important;\n}\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #cad3f5 !important;\n}\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #c6a0f6 !important;\n  transition: color 0.3s ease, text-shadow 0.3s ease !important;\n}\na:hover, .mention:hover {\n  text-shadow: 0 0 8px rgba(198, 160, 246, 0.5) !important;\n}\n.channel-item.active {\n  background-color: rgba(54, 58, 79, 0.8) !important;\n  border-left: 3px solid #c6a0f6 !important;\n  border-radius: 0 8px 8px 0 !important;\n}\n.rail-item {\n  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) !important;\n}\n.rail-item:hover {\n  transform: scale(1.08) !important;\n}\n.rail-item.active {\n  background-color: rgba(54, 58, 79, 0.8) !important;\n}\n.msg {\n  border-radius: 12px !important;\n  margin: 6px 12px !important;\n  padding: 4px 8px !important;\n  animation: softFadeIn 0.3s ease-out forwards !important;\n  transition: background-color 0.3s ease, box-shadow 0.3s ease !important;\n}\n@keyframes softFadeIn {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n.msg:hover {\n  background-color: rgba(54, 58, 79, 0.3) !important;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;\n}\n.msg.mentioned {\n  background-color: rgba(198, 160, 246, 0.1) !important;\n  border-left: 2px solid #c6a0f6 !important;\n}\n.invite-cta {\n  background-color: #363a4f !important;\n  color: #cad3f5 !important;\n  border-radius: 12px !important;\n  transition: all 0.3s ease !important;\n}\n.invite-cta:hover {\n  background-color: #494d64 !important;\n  transform: translateY(-2px) !important;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2) !important;\n}\n.msg-long-toggle {\n  background-color: #363a4f !important;\n  color: #c6a0f6 !important;\n  border: none !important;\n  border-radius: 8px !important;\n  transition: all 0.2s ease !important;\n}\n.msg-long-toggle:hover {\n  background-color: #494d64 !important;\n}\n.reaction {\n  background-color: #363a4f !important;\n  border: none !important;\n  border-radius: 16px !important;\n  transition: transform 0.2s ease, background 0.2s ease !important;\n}\n.reaction:hover {\n  transform: translateY(-2px) scale(1.05) !important;\n}\n.reaction.mine {\n  background-color: rgba(198, 160, 246, 0.2) !important;\n  border: 1px solid #c6a0f6 !important;\n}\n.composer-box {\n  background-color: #363a4f !important;\n  border: 1px solid transparent !important;\n  border-radius: 16px !important;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;\n  transition: all 0.3s ease !important;\n}\n.composer-box textarea {\n  color: #cad3f5 !important;\n}\n.composer-box:focus-within {\n  border-color: #c6a0f6 !important;\n  box-shadow: 0 4px 25px rgba(198, 160, 246, 0.2) !important;\n  transform: translateY(-2px) !important;\n}\n::-webkit-scrollbar { width: 10px; }\n::-webkit-scrollbar-track { background: transparent; }\n::-webkit-scrollbar-thumb { background: #494d64; border-radius: 10px; border: 2px solid #24273a; }\n::-webkit-scrollbar-thumb:hover { background: #c6a0f6; }","clouds.css":".app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #f0f7f4 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #e3efe9 !important;\n  border-right: 1px solid #c2d6cb !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #2f3e46 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #52796f !important;\n}\n\n.channel-item.active {\n  background-color: #c2d6cb !important;\n  border-left: 3px solid #52796f !important;\n}\n\n.msg:hover {\n  background-color: rgba(194, 214, 203, 0.3) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(82, 121, 111, 0.15) !important;\n  border-left: 2px solid #52796f !important;\n}\n\n.composer-box {\n  background-color: #ffffff !important;\n  border: 1px solid #c2d6cb !important;\n}\n.composer-box textarea {\n  color: #2f3e46 !important;\n}\n.composer-box:focus-within {\n  border-color: #52796f !important;\n  box-shadow: 0 0 10px rgba(82, 121, 111, 0.15);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #f0f7f4; }\n::-webkit-scrollbar-thumb { background: #c2d6cb; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #52796f; }","contrast_demon.css":"/* #000000, #0a0a0a, #00f0ff, #fcee0a */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #000000 !important;\n}\n.topbar, nav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #0a0a0a !important;\n  border-color: #fcee0a !important;\n  border-width: 2px !important;\n}\n.sidebar-head {\n  background-color: #000000 !important;\n  border-bottom: 2px solid #00f0ff !important;\n}\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #00f0ff !important;\n}\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #fcee0a !important;\n  text-transform: uppercase !important;\n  font-weight: bold !important;\n}\n.channel-item.active {\n  background-color: #fcee0a !important;\n  color: #000000 !important;\n  border-left: 4px solid #00f0ff !important;\n}\n.channel-item.active * {\n  color: #000000 !important;\n}\n.rail-pill.on {\n  background-color: #fcee0a !important;\n}\n.rail-item.active {\n  background-color: #fcee0a !important;\n}\n.msg:hover {\n  background-color: #111111 !important;\n  border-left: 2px solid #00f0ff !important;\n}\n.msg.mentioned {\n  background-color: rgba(252, 238, 10, 0.1) !important;\n  border: 1px solid #fcee0a !important;\n}\n.invite-cta {\n  background-color: #000000 !important;\n  border: 2px solid #00f0ff !important;\n  color: #00f0ff !important;\n}\n.invite-cta:hover {\n  background-color: #00f0ff !important;\n  color: #000000 !important;\n}\n.msg-long-toggle {\n  background-color: #000000 !important;\n  color: #fcee0a !important;\n  border: 2px solid #fcee0a !important;\n  text-transform: uppercase !important;\n}\n.reaction {\n  background-color: #000000 !important;\n  border: 1px solid #00f0ff !important;\n}\n.reaction.mine {\n  background-color: #00f0ff !important;\n  border-color: #000000 !important;\n}\n.composer-box {\n  background-color: #000000 !important;\n  border: 2px solid #00f0ff !important;\n  border-radius: 0 !important;\n}\n.composer-box textarea {\n  color: #fcee0a !important;\n  font-family: monospace !important;\n}\n.composer-box:focus-within {\n  border-color: #fcee0a !important;\n  box-shadow: 0 0 15px rgba(252, 238, 10, 0.4);\n}\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #000000; }\n::-webkit-scrollbar-thumb { background: #fcee0a; border-radius: 0; }\n::-webkit-scrollbar-thumb:hover { background: #00f0ff; }","coral_reef.css":"/* #1a0a0b, #2d1416, #ff6b6b, #feca57 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #1a0a0b !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #2d1416 !important;\n  border-right: 1px solid #ff4757 !important;\n}\n\n.main-head {\n  border-bottom: 1px solid #ff4757 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #ffeaa7 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #ff6b6b !important;\n}\n\n.channel-item.active {\n  background-color: #ff4757 !important;\n  color: #1a0a0b !important;\n  border-left: 3px solid #ff6b6b !important;\n  border-radius: 8px !important;\n}\n\n.channel-item.active * {\n  color: #1a0a0b !important;\n}\n\n.rail-item {\n  border-radius: 8px !important;\n  border: 1px solid transparent !important;\n}\n\n.rail-item.active {\n  background-color: #ff6b6b !important;\n  border: 1px solid #ff4757 !important;\n}\n\n.msg {\n  border-radius: 10px !important;\n  border-left: 3px solid transparent !important;\n}\n\n.msg:hover {\n  background-color: #2d1416 !important;\n  border-left: 3px solid #ff4757 !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(255, 107, 107, 0.2) !important;\n  border-left: 3px solid #ff6b6b !important;\n}\n\n.composer-box {\n  background-color: #2d1416 !important;\n  border: 1px solid #ff4757 !important;\n  border-radius: 12px !important;\n}\n\n.composer-box textarea {\n  color: #ffeaa7 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #ff6b6b !important;\n  box-shadow: 0 0 12px rgba(255, 107, 107, 0.25) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #1a0a0b; }\n::-webkit-scrollbar-thumb { background: #ff4757; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #ff6b6b; }\n","cursed.css":"/* #e0e0e0, #121212, #ccff00, #0055ff */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #e0e0e0 !important;\n}\n.topbar, nav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #121212 !important;\n  border-right: 4px solid #ccff00 !important;\n}\n.sidebar-head {\n  background-color: #121212 !important;\n  border-bottom: 4px solid #ccff00 !important;\n}\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #121212 !important;\n}\nnav.rail body, aside.sidebar body, .side-panel body, .user-bar body,\nnav.rail .channel-name, aside.sidebar .channel-name, .side-panel .channel-name, .user-bar .channel-name {\n  color: #e0e0e0 !important;\n}\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #0055ff !important;\n  text-decoration: underline !important;\n  font-weight: bold !important;\n}\n.channel-item.active {\n  background-color: #ccff00 !important;\n  color: #121212 !important;\n  border-left: 4px solid #121212 !important;\n  border-radius: 0 !important;\n}\n.channel-item.active * {\n  color: #121212 !important;\n}\n.rail-item {\n  border-radius: 0 !important;\n  border: 2px solid transparent !important;\n}\n.rail-item.active {\n  background-color: #ccff00 !important;\n  border: 2px solid #121212 !important;\n}\n.msg {\n  border-radius: 0 !important;\n  border-left: 2px solid transparent !important;\n  animation: crtFlicker 4s infinite alternate !important;\n}\n@keyframes crtFlicker {\n  0% { opacity: 1; }\n  5% { opacity: 0.95; }\n  10% { opacity: 1; }\n  50% { opacity: 0.98; }\n  55% { opacity: 1; }\n}\n.msg:hover {\n  background-color: rgba(0, 85, 255, 0.1) !important;\n  border-left: 2px solid #0055ff !important;\n}\n.msg.mentioned {\n  background-color: #ccff00 !important;\n  border: 2px solid #121212 !important;\n  color: #121212 !important;\n}\n.msg.mentioned * {\n  color: #121212 !important;\n}\n.invite-cta {\n  background-color: #121212 !important;\n  color: #ccff00 !important;\n  border-radius: 0 !important;\n  border: 2px solid #ccff00 !important;\n  box-shadow: 4px 4px 0px #ccff00 !important;\n  transition: all 0.1s !important;\n}\n.invite-cta:hover {\n  transform: translate(2px, 2px) !important;\n  box-shadow: 2px 2px 0px #ccff00 !important;\n}\n.msg-long-toggle {\n  background-color: #121212 !important;\n  color: #ccff00 !important;\n  border: 2px solid #ccff00 !important;\n  border-radius: 0 !important;\n}\n.reaction {\n  background-color: #ffffff !important;\n  border: 2px solid #121212 !important;\n  border-radius: 0 !important;\n}\n.reaction.mine {\n  background-color: #0055ff !important;\n  color: #ffffff !important;\n  border-color: #0055ff !important;\n}\n.composer-box {\n  background-color: #ffffff !important;\n  border: 4px solid #121212 !important;\n  border-radius: 0 !important;\n  box-shadow: 6px 6px 0px #121212 !important;\n}\n.composer-box textarea {\n  color: #121212 !important;\n  font-family: monospace !important;\n}\n.composer-box:focus-within {\n  border-color: #0055ff !important;\n  box-shadow: 6px 6px 0px #0055ff !important;\n}\n::-webkit-scrollbar { width: 12px; }\n::-webkit-scrollbar-track { background: #e0e0e0; border-left: 2px solid #121212; }\n::-webkit-scrollbar-thumb { background: #121212; border-radius: 0; }\n::-webkit-scrollbar-thumb:hover { background: #ccff00; border: 2px solid #121212; }","cyberpunk_neon.css":"/* #0a0a0a, #1a1a2e, #ff00ff, #00ffff */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #0a0a0a !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1a1a2e !important;\n  border-right: 2px solid #ff00ff !important;\n}\n\n.main-head {\n  border-bottom: 2px solid #ff00ff !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #e0e0e0 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #00ffff !important;\n  text-shadow: 0 0 8px rgba(0, 255, 255, 0.6) !important;\n}\n\n.channel-item.active {\n  background-color: #ff00ff !important;\n  color: #0a0a0a !important;\n  border-left: 4px solid #00ffff !important;\n  border-radius: 0 !important;\n}\n\n.channel-item.active * {\n  color: #0a0a0a !important;\n}\n\n.rail-item {\n  border-radius: 0 !important;\n  border: 2px solid transparent !important;\n}\n\n.rail-item.active {\n  background-color: #ff00ff !important;\n  border: 2px solid #00ffff !important;\n  box-shadow: 0 0 12px rgba(255, 0, 255, 0.6) !important;\n}\n\n.msg {\n  border-radius: 4px !important;\n  border-left: 3px solid transparent !important;\n}\n\n.msg:hover {\n  background-color: #1a1a2e !important;\n  border-left: 3px solid #ff00ff !important;\n  box-shadow: 0 0 10px rgba(255, 0, 255, 0.15) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(255, 0, 255, 0.15) !important;\n  border-left: 3px solid #00ffff !important;\n}\n\n.composer-box {\n  background-color: #1a1a2e !important;\n  border: 2px solid #ff00ff !important;\n  border-radius: 0 !important;\n  box-shadow: 0 0 15px rgba(255, 0, 255, 0.3) !important;\n}\n\n.composer-box textarea {\n  color: #e0e0e0 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #00ffff !important;\n  box-shadow: 0 0 20px rgba(0, 255, 255, 0.4) !important;\n}\n\n::-webkit-scrollbar { width: 10px; }\n::-webkit-scrollbar-track { background: #0a0a0a; }\n::-webkit-scrollbar-thumb { background: #1a1a2e; border: 2px solid #ff00ff; border-radius: 0; }\n::-webkit-scrollbar-thumb:hover { background: #ff00ff; }\n","dirt.css":"/* #1c1c1c, #111111, #333333, #ff4500 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #1c1c1c !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #111111 !important;\n  border-right: 1px solid #333333 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #e0e0e0 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #ff4500 !important;\n}\n\n.channel-item.active {\n  background-color: #331100 !important;\n  border-left: 3px solid #ff4500 !important;\n}\n\n.msg:hover {\n  background-color: rgba(255, 69, 0, 0.08) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(255, 69, 0, 0.15) !important;\n  border-left: 2px solid #ff0000 !important;\n}\n\n.composer-box {\n  background-color: #111111 !important;\n  border: 1px solid #333333 !important;\n}\n.composer-box textarea {\n  color: #e0e0e0 !important;\n}\n.composer-box:focus-within {\n  border-color: #ff4500 !important;\n  box-shadow: 0 0 10px rgba(255, 69, 0, 0.3);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #1c1c1c; }\n::-webkit-scrollbar-thumb { background: #333333; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #ff4500; }","disrespect.css":"/* #e0e0e0, #121212, #ccff00, #0055ff */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #e0e0e0 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #121212 !important;\n  border-right: 4px solid #ccff00 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #121212 !important;\n}\n\nnav.rail body, aside.sidebar body, .side-panel body, .user-bar body,\nnav.rail .channel-name, aside.sidebar .channel-name, .side-panel .channel-name, .user-bar .channel-name {\n  color: #e0e0e0 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #0055ff !important;\n  text-decoration: underline !important;\n}\n\n.channel-item.active {\n  background-color: #ccff00 !important;\n  color: #121212 !important;\n  border-left: 4px solid #121212 !important;\n}\n\n.channel-item.active * {\n  color: #121212 !important;\n}\n\n.msg:hover {\n  background-color: rgba(0, 85, 255, 0.1) !important;\n}\n\n.msg.mentioned {\n  background-color: #ccff00 !important;\n  border: 2px solid #121212 !important;\n  color: #121212 !important;\n}\n\n.msg.mentioned * {\n  color: #121212 !important;\n}\n\n.composer-box {\n  background-color: #ffffff !important;\n  border: 2px solid #121212 !important;\n  border-radius: 0px !important;\n  box-shadow: 4px 4px 0px #121212 !important;\n}\n.composer-box textarea {\n  color: #121212 !important;\n  font-family: monospace !important;\n}\n.composer-box:focus-within {\n  border-color: #0055ff !important;\n  box-shadow: 4px 4px 0px #0055ff !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #e0e0e0; }\n::-webkit-scrollbar-thumb { background: #121212; border-radius: 0px; }\n::-webkit-scrollbar-thumb:hover { background: #ccff00; border: 1px solid #121212; }","dyslexia_friendly.css":"/* #222329, #222329, #222329, #222329 */\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  line-height: 1.6 !important;\n  letter-spacing: 0.05em !important;\n  word-spacing: 0.1em !important;\n  font-family: 'Lexend', 'Segoe UI', sans-serif !important;\n}\n","everforest.css":"/* #2b3339, #232a2e, #3a464c, #a7c080 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #2b3339 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #232a2e !important;\n  border-right: 1px solid #3a464c !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #d3c6aa !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #a7c080 !important;\n}\n\n.channel-item.active {\n  background-color: #3a464c !important;\n  border-left: 3px solid #a7c080 !important;\n}\n\n.msg:hover {\n  background-color: rgba(58, 70, 76, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(167, 192, 128, 0.15) !important;\n  border-left: 2px solid #83c092 !important;\n}\n\n.composer-box {\n  background-color: #232a2e !important;\n  border: 1px solid #3a464c !important;\n}\n.composer-box textarea {\n  color: #d3c6aa !important;\n}\n.composer-box:focus-within {\n  border-color: #a7c080 !important;\n  box-shadow: 0 0 10px rgba(167, 192, 128, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #2b3339; }\n::-webkit-scrollbar-thumb { background: #3a464c; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #a7c080; }","eyegasm.css":"/* #282a36, #21222c, #44475a, #ff79c6 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #282a36 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #21222c !important;\n  border-right: 1px solid #44475a !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #f8f8f2 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #ff79c6 !important;\n}\n\n.channel-item.active {\n  background-color: #44475a !important;\n  border-left: 3px solid #ff79c6 !important;\n}\n\n.msg:hover {\n  background-color: rgba(68, 71, 90, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(189, 147, 249, 0.2) !important;\n  border-left: 2px solid #bd93f9;\n}\n\n.composer-box {\n  background-color: #21222c !important;\n  border: 1px solid #44475a !important;\n}\n.composer-box textarea {\n  color: #f8f8f2 !important;\n}\n.composer-box:focus-within {\n  border-color: #ff79c6 !important;\n  box-shadow: 0 0 10px rgba(255, 121, 198, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #282a36; }\n::-webkit-scrollbar-thumb { background: #44475a; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #6272a4; }","forest_moss.css":"/* #14211a, #1c2d23, #5fd38a, #4cc277 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #14211a !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1c2d23 !important;\n  border-right: 1px solid #223629 !important;\n}\n\n.main-head {\n  border-bottom: 1px solid #223629 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #e3efe6 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #5fd38a !important;\n}\n\n.channel-item.active {\n  background-color: #4cc277 !important;\n  color: #14211a !important;\n  border-left: 3px solid #5fd38a !important;\n  border-radius: 6px !important;\n}\n\n.channel-item.active * {\n  color: #14211a !important;\n}\n\n.rail-item {\n  border-radius: 6px !important;\n  border: 1px solid transparent !important;\n}\n\n.rail-item.active {\n  background-color: #5fd38a !important;\n  border: 1px solid #223629 !important;\n}\n\n.msg {\n  border-radius: 8px !important;\n  border-left: 3px solid transparent !important;\n}\n\n.msg:hover {\n  background-color: #1c2d23 !important;\n  border-left: 3px solid #4cc277 !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(95, 211, 138, 0.15) !important;\n  border-left: 3px solid #5fd38a !important;\n}\n\n.composer-box {\n  background-color: #1c2d23 !important;\n  border: 1px solid #223629 !important;\n  border-radius: 10px !important;\n}\n\n.composer-box textarea {\n  color: #e3efe6 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #5fd38a !important;\n  box-shadow: 0 0 10px rgba(95, 211, 138, 0.2) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #14211a; }\n::-webkit-scrollbar-thumb { background: #223629; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #5fd38a; }\n","futuristic_dark.css":"/* #1e1e24, #2a2a32, #111111, #a78bfa */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #1e1e24 !important;\n}\n.topbar, nav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1e1e24 !important;\n  border-right: 4px solid #2a2a32 !important;\n  box-shadow: 4px 0 15px rgba(0, 0, 0, 0.3) !important;\n}\n.sidebar-head {\n  background-color: #1e1e24 !important;\n  border-bottom: 4px solid #2a2a32 !important;\n}\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #cbd5e1 !important;\n}\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #a78bfa !important;\n}\n.channel-item.active {\n  background-color: #1e1e24 !important;\n  border-left: none !important;\n  border-radius: 12px !important;\n  box-shadow: inset 4px 4px 8px #111111, inset -4px -4px 8px rgba(255, 255, 255, 0.05) !important;\n  margin: 4px 8px !important;\n}\n.rail-item {\n  border-radius: 16px !important;\n  transition: all 0.2s ease !important;\n}\n.rail-item.active {\n  box-shadow: inset 4px 4px 8px #111111, inset -4px -4px 8px rgba(255, 255, 255, 0.05) !important;\n  background-color: #1e1e24 !important;\n}\n.msg {\n  border-radius: 16px !important;\n  margin: 8px 16px !important;\n  background-color: #1e1e24 !important;\n  box-shadow: 4px 4px 10px #111111, -4px -4px 10px rgba(255, 255, 255, 0.05) !important;\n  padding: 12px !important;\n}\n.msg:hover {\n  box-shadow: 6px 6px 15px #111111, -6px -6px 15px rgba(255, 255, 255, 0.05) !important;\n  transform: translateY(-2px) !important;\n  transition: all 0.2s ease !important;\n}\n.msg.mentioned {\n  box-shadow: inset 4px 4px 8px #111111, inset -4px -4px 8px rgba(255, 255, 255, 0.05) !important;\n  border-left: 2px solid #a78bfa !important;\n}\n.invite-cta {\n  background-color: #1e1e24 !important;\n  border: none !important;\n  border-radius: 16px !important;\n  box-shadow: 4px 4px 8px #111111, -4px -4px 8px rgba(255, 255, 255, 0.05) !important;\n  color: #cbd5e1 !important;\n  transition: all 0.2s ease !important;\n}\n.invite-cta:active {\n  box-shadow: inset 4px 4px 8px #111111, inset -4px -4px 8px rgba(255, 255, 255, 0.05) !important;\n}\n.msg-long-toggle {\n  background-color: #1e1e24 !important;\n  border: none !important;\n  border-radius: 12px !important;\n  box-shadow: 4px 4px 8px #111111, -4px -4px 8px rgba(255, 255, 255, 0.05) !important;\n  color: #a78bfa !important;\n}\n.reaction {\n  background-color: #1e1e24 !important;\n  border: none !important;\n  border-radius: 20px !important;\n  box-shadow: 2px 2px 5px #111111, -2px -2px 5px rgba(255, 255, 255, 0.05) !important;\n}\n.reaction:active {\n  box-shadow: inset 2px 2px 5px #111111, inset -2px -2px 5px rgba(255, 255, 255, 0.05) !important;\n}\n.reaction.mine {\n  color: #a78bfa !important;\n  box-shadow: inset 2px 2px 5px #111111, inset -2px -2px 5px rgba(255, 255, 255, 0.05) !important;\n}\n.composer-box {\n  background-color: #1e1e24 !important;\n  border: none !important;\n  border-radius: 20px !important;\n  box-shadow: inset 6px 6px 12px #111111, inset -6px -6px 12px rgba(255, 255, 255, 0.05) !important;\n  padding: 8px 16px !important;\n}\n.composer-box textarea {\n  color: #cbd5e1 !important;\n}\n.composer-box:focus-within {\n  box-shadow: inset 8px 8px 16px #111111, inset -8px -8px 16px rgba(255, 255, 255, 0.05) !important;\n}\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #1e1e24; }\n::-webkit-scrollbar-thumb { background: #111111; border-radius: 10px; }\n::-webkit-scrollbar-thumb:hover { background: #a78bfa; }","futuristic_light.css":"/* #e6e9f0, #c8ccd4, #ffffff, #6b46c1 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #e6e9f0 !important;\n}\n.topbar, nav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #e6e9f0 !important;\n  border-right: 4px solid #ffffff !important;\n  box-shadow: 4px 0 15px rgba(0, 0, 0, 0.05) !important;\n}\n.sidebar-head {\n  background-color: #e6e9f0 !important;\n  border-bottom: 4px solid #ffffff !important;\n}\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #4a5568 !important;\n}\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #6b46c1 !important;\n}\n.channel-item.active {\n  background-color: #e6e9f0 !important;\n  border-left: none !important;\n  border-radius: 12px !important;\n  box-shadow: inset 4px 4px 8px #c8ccd4, inset -4px -4px 8px #ffffff !important;\n  margin: 4px 8px !important;\n}\n.rail-item {\n  border-radius: 16px !important;\n  transition: all 0.2s ease !important;\n}\n.rail-item.active {\n  box-shadow: inset 4px 4px 8px #c8ccd4, inset -4px -4px 8px #ffffff !important;\n  background-color: #e6e9f0 !important;\n}\n.msg {\n  border-radius: 16px !important;\n  margin: 8px 16px !important;\n  background-color: #e6e9f0 !important;\n  box-shadow: 4px 4px 10px #c8ccd4, -4px -4px 10px #ffffff !important;\n  padding: 12px !important;\n}\n.msg:hover {\n  box-shadow: 6px 6px 15px #c8ccd4, -6px -6px 15px #ffffff !important;\n  transform: translateY(-2px) !important;\n  transition: all 0.2s ease !important;\n}\n.msg.mentioned {\n  box-shadow: inset 4px 4px 8px #c8ccd4, inset -4px -4px 8px #ffffff !important;\n  border-left: 2px solid #6b46c1 !important;\n}\n.invite-cta {\n  background-color: #e6e9f0 !important;\n  border: none !important;\n  border-radius: 16px !important;\n  box-shadow: 4px 4px 8px #c8ccd4, -4px -4px 8px #ffffff !important;\n  color: #4a5568 !important;\n  transition: all 0.2s ease !important;\n}\n.invite-cta:active {\n  box-shadow: inset 4px 4px 8px #c8ccd4, inset -4px -4px 8px #ffffff !important;\n}\n.msg-long-toggle {\n  background-color: #e6e9f0 !important;\n  border: none !important;\n  border-radius: 12px !important;\n  box-shadow: 4px 4px 8px #c8ccd4, -4px -4px 8px #ffffff !important;\n  color: #6b46c1 !important;\n}\n.reaction {\n  background-color: #e6e9f0 !important;\n  border: none !important;\n  border-radius: 20px !important;\n  box-shadow: 2px 2px 5px #c8ccd4, -2px -2px 5px #ffffff !important;\n}\n.reaction:active {\n  box-shadow: inset 2px 2px 5px #c8ccd4, inset -2px -2px 5px #ffffff !important;\n}\n.reaction.mine {\n  color: #6b46c1 !important;\n  box-shadow: inset 2px 2px 5px #c8ccd4, inset -2px -2px 5px #ffffff !important;\n}\n.composer-box {\n  background-color: #e6e9f0 !important;\n  border: none !important;\n  border-radius: 20px !important;\n  box-shadow: inset 6px 6px 12px #c8ccd4, inset -6px -6px 12px #ffffff !important;\n  padding: 8px 16px !important;\n}\n.composer-box textarea {\n  color: #4a5568 !important;\n}\n.composer-box:focus-within {\n  box-shadow: inset 8px 8px 16px #c8ccd4, inset -8px -8px 16px #ffffff !important;\n}\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #e6e9f0; }\n::-webkit-scrollbar-thumb { background: #c8ccd4; border-radius: 10px; }\n::-webkit-scrollbar-thumb:hover { background: #a0aec0; }","gruvboxdark.css":"/* #282828, #1d2021, #3c3836, #fabd2f */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #282828 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1d2021 !important;\n  border-right: 1px solid #3c3836 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #ebdbb2 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #fabd2f !important;\n}\n\n.channel-item.active {\n  background-color: #3c3836 !important;\n  border-left: 3px solid #fabd2f !important;\n}\n\n.msg:hover {\n  background-color: rgba(60, 56, 54, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(250, 189, 47, 0.15) !important;\n  border-left: 2px solid #d79921 !important;\n}\n\n.composer-box {\n  background-color: #32302f !important;\n  border: 1px solid #3c3836 !important;\n}\n.composer-box textarea {\n  color: #ebdbb2 !important;\n}\n.composer-box:focus-within {\n  border-color: #fabd2f !important;\n  box-shadow: 0 0 10px rgba(250, 189, 47, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #282828; }\n::-webkit-scrollbar-thumb { background: #3c3836; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #fabd2f; }","jellyfish.css":"/* #1a0b2e, #120620, #3d1c6e, #ff00ff */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #1a0b2e !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #120620 !important;\n  border-right: 1px solid #3d1c6e !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #e0d4f5 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #ff00ff !important;\n  text-shadow: 0 0 4px rgba(255, 0, 255, 0.4);\n}\n\n.channel-item.active {\n  background-color: #2b1055 !important;\n  border-left: 3px solid #ff00ff !important;\n}\n\n.msg:hover {\n  background-color: rgba(61, 28, 110, 0.4) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(255, 0, 255, 0.15) !important;\n  border-left: 2px solid #ff00ff;\n}\n\n.composer-box {\n  background-color: #120620 !important;\n  border: 1px solid #3d1c6e !important;\n}\n.composer-box textarea {\n  color: #e0d4f5 !important;\n}\n.composer-box:focus-within {\n  border-color: #ff00ff !important;\n  box-shadow: 0 0 10px rgba(255, 0, 255, 0.3);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #1a0b2e; }\n::-webkit-scrollbar-thumb { background: #3d1c6e; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #ff00ff; }","jungleberry.css":"/* #241b2f, #1a1325, #362b48, #ff7edb */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #241b2f !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1a1325 !important;\n  border-right: 1px solid #362b48 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #f8f8f2 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #ff7edb !important;\n}\n\n.channel-item.active {\n  background-color: #362b48 !important;\n  border-left: 3px solid #ff7edb !important;\n}\n\n.msg:hover {\n  background-color: rgba(54, 43, 72, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(255, 126, 219, 0.15) !important;\n  border-left: 2px solid #72f1b8 !important;\n}\n\n.composer-box {\n  background-color: #1a1325 !important;\n  border: 1px solid #362b48 !important;\n}\n.composer-box textarea {\n  color: #f8f8f2 !important;\n}\n.composer-box:focus-within {\n  border-color: #ff7edb !important;\n  box-shadow: 0 0 10px rgba(255, 126, 219, 0.3);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #241b2f; }\n::-webkit-scrollbar-thumb { background: #362b48; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #ff7edb; }","kanagawa.css":"/* #181616, #282727, #363434, #dcd7ba */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #181616 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #282727 !important;\n  border-right: 1px solid #363434 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #dcd7ba !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #7e9cd8 !important;\n}\n\n.channel-item.active {\n  background-color: #363434 !important;\n  border-left: 3px solid #7e9cd8 !important;\n}\n\n.msg:hover {\n  background-color: rgba(54, 52, 52, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(226, 192, 140, 0.15) !important;\n  border-left: 2px solid #e2c08c !important;\n}\n\n.composer-box {\n  background-color: #282727 !important;\n  border: 1px solid #363434 !important;\n}\n\n.composer-box textarea {\n  color: #dcd7ba !important;\n}\n\n.composer-box:focus-within {\n  border-color: #7e9cd8 !important;\n  box-shadow: 0 0 10px rgba(126, 156, 216, 0.15) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #181616; }\n::-webkit-scrollbar-thumb { background: #363434; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #7e9cd8; }\n","lavender.css":"/* #2a2438, #1e1a29, #423b5c, #c8a2c8 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #2a2438 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1e1a29 !important;\n  border-right: 1px solid #423b5c !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #d8d0e8 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #c8a2c8 !important;\n}\n\n.channel-item.active {\n  background-color: #423b5c !important;\n  border-left: 3px solid #c8a2c8 !important;\n}\n\n.msg:hover {\n  background-color: rgba(66, 59, 92, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(200, 162, 200, 0.15) !important;\n  border-left: 2px solid #c8a2c8 !important;\n}\n\n.composer-box {\n  background-color: #1e1a29 !important;\n  border: 1px solid #423b5c !important;\n}\n.composer-box textarea {\n  color: #d8d0e8 !important;\n}\n.composer-box:focus-within {\n  border-color: #c8a2c8 !important;\n  box-shadow: 0 0 10px rgba(200, 162, 200, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #2a2438; }\n::-webkit-scrollbar-thumb { background: #423b5c; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #c8a2c8; }","lemon_light.css":"/* #fdf6e3, #eee8d5, #d5cfb8, #2aa198 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #fdf6e3 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #eee8d5 !important;\n  border-right: 1px solid #d5cfb8 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #657b83 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #2aa198 !important;\n}\n\n.channel-item.active {\n  background-color: #d5cfb8 !important;\n  border-left: 3px solid #2aa198 !important;\n}\n\n.msg:hover {\n  background-color: rgba(213, 207, 184, 0.3) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(42, 161, 152, 0.15) !important;\n  border-left: 2px solid #2aa198 !important;\n}\n\n.composer-box {\n  background-color: #ffffff !important;\n  border: 1px solid #d5cfb8 !important;\n}\n.composer-box textarea {\n  color: #657b83 !important;\n}\n.composer-box:focus-within {\n  border-color: #2aa198 !important;\n  box-shadow: 0 0 10px rgba(42, 161, 152, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #fdf6e3; }\n::-webkit-scrollbar-thumb { background: #d5cfb8; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #2aa198; }","matrix.css":"/* #1e2621, #151b17, #2e3e31, #50fa7b */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #000000 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #050505 !important;\n  border-right: 1px solid #003300 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #00ff41 !important;\n  text-shadow: 0 0 2px rgba(0, 255, 65, 0.4);\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #00ff41 !important;\n  font-weight: bold;\n}\n\n.channel-item.active {\n  background-color: rgba(0, 255, 65, 0.1) !important;\n  border-left: 3px solid #00ff41 !important;\n}\n\n.msg:hover {\n  background-color: rgba(0, 255, 65, 0.05) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(0, 255, 65, 0.15) !important;\n  border-left: 2px solid #00ff41;\n}\n\n.composer-box {\n  background-color: #050505 !important;\n  border: 1px solid #003300 !important;\n}\n.composer-box textarea {\n  color: #00ff41 !important;\n}\n.composer-box:focus-within {\n  border-color: #00ff41 !important;\n  box-shadow: 0 0 10px rgba(0, 255, 65, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #000000; }\n::-webkit-scrollbar-thumb { background: #003300; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #00ff41; }","mellow.css":"/* #2e2e3e, #3a3a4a, #4a4a5a, #d8d8e8 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #2e2e3e !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #3a3a4a !important;\n  border-right: 1px solid #4a4a5a !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #d8d8e8 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #c084fc !important;\n}\n\n.channel-item.active {\n  background-color: #4a4a5a !important;\n  border-left: 3px solid #c084fc !important;\n}\n\n.msg:hover {\n  background-color: rgba(74, 74, 90, 0.4) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(192, 132, 252, 0.15) !important;\n  border-left: 2px solid #c084fc !important;\n}\n\n.composer-box {\n  background-color: #3a3a4a !important;\n  border: 1px solid #4a4a5a !important;\n}\n\n.composer-box textarea {\n  color: #d8d8e8 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #c084fc !important;\n  box-shadow: 0 0 10px rgba(192, 132, 252, 0.15) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #2e2e3e; }\n::-webkit-scrollbar-thumb { background: #4a4a5a; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #c084fc; }\n","midnight_purple.css":"/* #0f0521, #1a0b3e, #a29bfe, #885cf7 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #0f0521 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1a0b3e !important;\n  border-right: 1px solid #2d1b69 !important;\n}\n\n.main-head {\n  border-bottom: 1px solid #2d1b69 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #e0e6ff !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #a29bfe !important;\n}\n\n.channel-item.active {\n  background-color: #885cf7 !important;\n  color: #0f0521 !important;\n  border-left: 3px solid #a29bfe !important;\n  border-radius: 5px !important;\n}\n\n.channel-item.active * {\n  color: #0f0521 !important;\n}\n\n.rail-item {\n  border-radius: 5px !important;\n  border: 1px solid transparent !important;\n}\n\n.rail-item.active {\n  background-color: #a29bfe !important;\n  border: 1px solid #2d1b69 !important;\n}\n\n.msg {\n  border-radius: 7px !important;\n  border-left: 3px solid transparent !important;\n}\n\n.msg:hover {\n  background-color: #1a0b3e !important;\n  border-left: 3px solid #885cf7 !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(162, 155, 254, 0.15) !important;\n  border-left: 3px solid #a29bfe !important;\n}\n\n.composer-box {\n  background-color: #1a0b3e !important;\n  border: 1px solid #2d1b69 !important;\n  border-radius: 9px !important;\n}\n\n.composer-box textarea {\n  color: #e0e6ff !important;\n}\n\n.composer-box:focus-within {\n  border-color: #a29bfe !important;\n  box-shadow: 0 0 12px rgba(136, 92, 247, 0.25) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #0f0521; }\n::-webkit-scrollbar-thumb { background: #2d1b69; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #a29bfe; }\n","monochrome.css":"/* #0a0a0a, #1a1a1a, #333333, #e0e0e0 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #0a0a0a !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1a1a1a !important;\n  border-right: 1px solid #333333 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #e0e0e0 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #808080 !important;\n}\n\n.channel-item.active {\n  background-color: #333333 !important;\n  border-left: 3px solid #808080 !important;\n}\n\n.msg:hover {\n  background-color: rgba(51, 51, 51, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(128, 128, 128, 0.15) !important;\n  border-left: 2px solid #808080 !important;\n}\n\n.composer-box {\n  background-color: #1a1a1a !important;\n  border: 1px solid #333333 !important;\n}\n\n.composer-box textarea {\n  color: #e0e0e0 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #808080 !important;\n  box-shadow: 0 0 10px rgba(128, 128, 128, 0.15) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #0a0a0a; }\n::-webkit-scrollbar-thumb { background: #333333; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #808080; }\n","mrrobot_larp.css":"/* #050505, #000000, #003300, #00ff41 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #050505 !important;\n  background-image: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 255, 65, 0.03) 2px, rgba(0, 255, 65, 0.03) 4px) !important;\n}\n.topbar, nav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #000000 !important;\n  border-color: #003300 !important;\n}\n.sidebar-head {\n  background-color: #000000 !important;\n  border-bottom: 1px solid #003300 !important;\n}\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #00ff41 !important;\n  font-family: monospace !important;\n}\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #33ff66 !important;\n  font-weight: bold !important;\n}\n.channel-item.active {\n  background-color: rgba(0, 255, 65, 0.1) !important;\n  border-left: 3px solid #00ff41 !important;\n}\n.rail-pill.on {\n  background-color: #00ff41 !important;\n  box-shadow: 0 0 5px #00ff41 !important;\n}\n.rail-item.active {\n  background-color: rgba(0, 255, 65, 0.2) !important;\n}\n.msg {\n  border-radius: 0 !important;\n  border-bottom: 1px dashed rgba(0, 255, 65, 0.2) !important;\n}\n.msg:hover {\n  background-color: rgba(0, 255, 65, 0.05) !important;\n}\n.msg.mentioned {\n  background-color: rgba(0, 255, 65, 0.15) !important;\n  border-left: 2px solid #00ff41 !important;\n}\n.invite-cta {\n  background-color: #000000 !important;\n  border: 1px solid #00ff41 !important;\n  color: #00ff41 !important;\n  font-family: monospace !important;\n  text-transform: uppercase !important;\n}\n.invite-cta:hover {\n  background-color: #00ff41 !important;\n  color: #000000 !important;\n}\n.msg-long-toggle {\n  background-color: #000000 !important;\n  color: #00ff41 !important;\n  border: 1px solid #00ff41 !important;\n  font-family: monospace !important;\n}\n.reaction {\n  background-color: #000000 !important;\n  border: 1px solid #003300 !important;\n  border-radius: 0 !important;\n}\n.reaction.mine {\n  background-color: rgba(0, 255, 65, 0.2) !important;\n  border-color: #00ff41 !important;\n}\n.composer-box {\n  background-color: #050505 !important;\n  border: 1px solid #003300 !important;\n  border-radius: 0 !important;\n}\n.composer-box textarea {\n  color: #00ff41 !important;\n  font-family: monospace !important;\n  caret-color: #00ff41 !important;\n}\n.composer-box:focus-within {\n  border-color: #00ff41 !important;\n  box-shadow: 0 0 10px rgba(0, 255, 65, 0.2) !important;\n}\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #000000; }\n::-webkit-scrollbar-thumb { background: #003300; border-radius: 0; }\n::-webkit-scrollbar-thumb:hover { background: #00ff41; }","neon_green.css":"/* #050505, #0a0a0a, #00ff41, #33ff66 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #050505 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #0a0a0a !important;\n  border-right: 2px solid #00ff41 !important;\n}\n\n.main-head {\n  border-bottom: 2px solid #00ff41 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #ccffcc !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #00ff41 !important;\n  text-shadow: 0 0 6px rgba(0, 255, 65, 0.5) !important;\n}\n\n.channel-item.active {\n  background-color: #00ff41 !important;\n  color: #050505 !important;\n  border-left: 4px solid #33ff66 !important;\n  border-radius: 0 !important;\n}\n\n.channel-item.active * {\n  color: #050505 !important;\n}\n\n.rail-item {\n  border-radius: 0 !important;\n  border: 2px solid transparent !important;\n}\n\n.rail-item.active {\n  background-color: #33ff66 !important;\n  border: 2px solid #00ff41 !important;\n  box-shadow: 0 0 10px rgba(0, 255, 65, 0.5) !important;\n}\n\n.msg {\n  border-radius: 3px !important;\n  border-left: 3px solid transparent !important;\n}\n\n.msg:hover {\n  background-color: #0a0a0a !important;\n  border-left: 3px solid #00ff41 !important;\n  box-shadow: 0 0 8px rgba(0, 255, 65, 0.1) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(0, 255, 65, 0.15) !important;\n  border-left: 3px solid #33ff66 !important;\n}\n\n.composer-box {\n  background-color: #0a0a0a !important;\n  border: 2px solid #00ff41 !important;\n  border-radius: 0 !important;\n  box-shadow: 0 0 12px rgba(0, 255, 65, 0.2) !important;\n}\n\n.composer-box textarea {\n  color: #ccffcc !important;\n}\n\n.composer-box:focus-within {\n  border-color: #33ff66 !important;\n  box-shadow: 0 0 16px rgba(0, 255, 65, 0.3) !important;\n}\n\n::-webkit-scrollbar { width: 10px; }\n::-webkit-scrollbar-track { background: #050505; }\n::-webkit-scrollbar-thumb { background: #0a0a0a; border: 2px solid #00ff41; border-radius: 0; }\n::-webkit-scrollbar-thumb:hover { background: #00ff41; }\n","nightfly.css":"/* #01060e, #0a1120, #151d2e, #c8c8c8 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #01060e !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #0a1120 !important;\n  border-right: 1px solid #151d2e !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #c8c8c8 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #51afef !important;\n}\n\n.channel-item.active {\n  background-color: #151d2e !important;\n  border-left: 3px solid #51afef !important;\n}\n\n.msg:hover {\n  background-color: rgba(21, 29, 46, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(81, 175, 239, 0.15) !important;\n  border-left: 2px solid #51afef !important;\n}\n\n.composer-box {\n  background-color: #0a1120 !important;\n  border: 1px solid #151d2e !important;\n}\n\n.composer-box textarea {\n  color: #c8c8c8 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #51afef !important;\n  box-shadow: 0 0 10px rgba(81, 175, 239, 0.15) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #01060e; }\n::-webkit-scrollbar-thumb { background: #151d2e; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #51afef; }\n","ocean_deep.css":"/* #001f27, #00252e, #268bd2, #b0bfbf */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #001f27 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #00252e !important;\n  border-right: 1px solid #073642 !important;\n}\n\n.main-head {\n  border-bottom: 1px solid #073642 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #b0bfbf !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #268bd2 !important;\n}\n\n.channel-item.active {\n  background-color: #073642 !important;\n  color: #b0bfbf !important;\n  border-left: 3px solid #268bd2 !important;\n  border-radius: 6px !important;\n}\n\n.channel-item.active * {\n  color: #b0bfbf !important;\n}\n\n.rail-item {\n  border-radius: 6px !important;\n  border: 1px solid transparent !important;\n}\n\n.rail-item.active {\n  background-color: #0c3f4c !important;\n  border: 1px solid #268bd2 !important;\n}\n\n.msg {\n  border-radius: 8px !important;\n  border-left: 3px solid transparent !important;\n}\n\n.msg:hover {\n  background-color: #00252e !important;\n  border-left: 3px solid #1c7bbf !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(38, 139, 210, 0.15) !important;\n  border-left: 3px solid #268bd2 !important;\n}\n\n.composer-box {\n  background-color: #00252e !important;\n  border: 1px solid #073642 !important;\n  border-radius: 10px !important;\n}\n\n.composer-box textarea {\n  color: #b0bfbf !important;\n}\n\n.composer-box:focus-within {\n  border-color: #268bd2 !important;\n  box-shadow: 0 0 10px rgba(38, 139, 210, 0.25) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #001f27; }\n::-webkit-scrollbar-thumb { background: #073642; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #268bd2; }\n","oxocarbon.css":"/* #161617, #262629, #3a3a3c, #d4d4d8 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #161617 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #262629 !important;\n  border-right: 1px solid #3a3a3c !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #d4d4d8 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #4f97d8 !important;\n}\n\n.channel-item.active {\n  background-color: #3a3a3c !important;\n  border-left: 3px solid #4f97d8 !important;\n}\n\n.msg:hover {\n  background-color: rgba(58, 58, 60, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(79, 151, 216, 0.15) !important;\n  border-left: 2px solid #4f97d8 !important;\n}\n\n.composer-box {\n  background-color: #262629 !important;\n  border: 1px solid #3a3a3c !important;\n}\n\n.composer-box textarea {\n  color: #d4d4d8 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #4f97d8 !important;\n  box-shadow: 0 0 10px rgba(79, 151, 216, 0.15) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #161617; }\n::-webkit-scrollbar-thumb { background: #3a3a3c; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #4f97d8; }\n","productivityPro.css":"/* #12100e, #0b0a08, #2b251c, #d4af37 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #12100e !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #0b0a08 !important;\n  border-right: 1px solid #2b251c !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #f0e6d2 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #d4af37 !important;\n}\n\n.channel-item.active {\n  background-color: #2b251c !important;\n  border-left: 3px solid #d4af37 !important;\n}\n\n.msg:hover {\n  background-color: rgba(43, 37, 28, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(212, 175, 55, 0.15) !important;\n  border-left: 2px solid #d4af37 !important;\n}\n\n.composer-box {\n  background-color: #0b0a08 !important;\n  border: 1px solid #2b251c !important;\n}\n.composer-box textarea {\n  color: #f0e6d2 !important;\n}\n.composer-box:focus-within {\n  border-color: #d4af37 !important;\n  box-shadow: 0 0 10px rgba(212, 175, 55, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #12100e; }\n::-webkit-scrollbar-thumb { background: #2b251c; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #d4af37; }","purple_haze.css":"/* #1a0b2e, #11051e, #3d1c6e, #ff00ff */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background: linear-gradient(180deg, #1a0b2e 0%, #11051e 100%) !important;\n}\n.topbar, nav.rail, aside.sidebar, .side-panel, .user-bar {\n  background: rgba(18, 6, 32, 0.8) !important;\n  border-color: #3d1c6e !important;\n}\n.sidebar-head {\n  background: transparent !important;\n  border-bottom: 1px solid #3d1c6e !important;\n}\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #e0d4f5 !important;\n}\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #ff00ff !important;\n  text-shadow: 0 0 8px rgba(255, 0, 255, 0.6) !important;\n}\n.channel-item.active {\n  background: linear-gradient(90deg, rgba(255, 0, 255, 0.2) 0%, transparent 100%) !important;\n  border-left: 3px solid #ff00ff !important;\n}\n.rail-pill.on {\n  background-color: #ff00ff !important;\n  animation: neonPulse 2s infinite !important;\n}\n@keyframes neonPulse {\n  0% { box-shadow: 0 0 5px #ff00ff, 0 0 10px #ff00ff; }\n  50% { box-shadow: 0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 30px #ff00ff; }\n  100% { box-shadow: 0 0 5px #ff00ff, 0 0 10px #ff00ff; }\n}\n.rail-item.active {\n  background-color: #2b1055 !important;\n}\n.msg {\n  border-bottom: 1px solid rgba(255, 0, 255, 0.05) !important;\n  transition: all 0.3s ease !important;\n}\n.msg:hover {\n  background: rgba(255, 0, 255, 0.05) !important;\n  box-shadow: inset 0 0 10px rgba(255, 0, 255, 0.1) !important;\n}\n.msg.mentioned {\n  background: rgba(255, 0, 255, 0.1) !important;\n  border-left: 2px solid #ff00ff !important;\n}\n.invite-cta {\n  background: transparent !important;\n  color: #00ffff !important;\n  border: 1px solid #00ffff !important;\n  text-shadow: 0 0 5px #00ffff !important;\n  transition: all 0.3s ease !important;\n}\n.invite-cta:hover {\n  background: rgba(0, 255, 255, 0.1) !important;\n  box-shadow: 0 0 15px rgba(0, 255, 255, 0.3) !important;\n}\n.msg-long-toggle {\n  background: transparent !important;\n  color: #ff00ff !important;\n  border: 1px solid #ff00ff !important;\n}\n.reaction {\n  background: rgba(18, 6, 32, 0.8) !important;\n  border: 1px solid #3d1c6e !important;\n  transition: all 0.2s ease !important;\n}\n.reaction:hover {\n  border-color: #ff00ff !important;\n  box-shadow: 0 0 10px rgba(255, 0, 255, 0.3) !important;\n}\n.reaction.mine {\n  background: rgba(255, 0, 255, 0.15) !important;\n  border-color: #ff00ff !important;\n}\n.composer-box {\n  background: rgba(18, 6, 32, 0.9) !important;\n  border: 1px solid #3d1c6e !important;\n  box-shadow: 0 0 10px rgba(255, 0, 255, 0.1) !important;\n  transition: all 0.3s ease !important;\n}\n.composer-box textarea {\n  color: #e0d4f5 !important;\n  text-shadow: 0 0 2px rgba(224, 212, 245, 0.3) !important;\n}\n.composer-box:focus-within {\n  border-color: #ff00ff !important;\n  box-shadow: 0 0 20px rgba(255, 0, 255, 0.4) !important;\n}\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #11051e; }\n::-webkit-scrollbar-thumb { background: #3d1c6e; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #ff00ff; box-shadow: 0 0 10px #ff00ff; }","retro95.css":"/* #008080, #c0c0c0, #000080, #ffffff */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #008080 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #c0c0c0 !important;\n  border-right: 2px solid #000000 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #000000 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #000080 !important;\n  font-weight: bold !important;\n}\n\n.channel-item.active {\n  background-color: #000080 !important;\n  color: #ffffff !important;\n  border-left: none !important;\n}\n\n.msg:hover {\n  background-color: #dfdfdf !important;\n}\n\n.msg.mentioned {\n  background-color: #ffffcc !important;\n  border: 1px dotted #000000 !important;\n}\n\n.composer-box {\n  background-color: #ffffff !important;\n  border-top: 2px solid #808080 !important;\n  border-left: 2px solid #808080 !important;\n  border-bottom: 2px solid #ffffff !important;\n  border-right: 2px solid #ffffff !important;\n}\n\n.composer-box textarea {\n  color: #000000 !important;\n}\n\n.composer-box:focus-within {\n  outline: 1px dotted #000000 !important;\n}\n\n::-webkit-scrollbar { width: 16px; }\n::-webkit-scrollbar-track { background: #dfdfdf; }\n::-webkit-scrollbar-thumb { background: #c0c0c0; border: 2px solid #808080; }\n::-webkit-scrollbar-thumb:hover { background: #a0a0a0; }","robloxstudio.css":"/* #282828, #323232, #404040, #dcdcdc */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #282828 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #323232 !important;\n  border-right: 1px solid #404040 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #dcdcdc !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #0078d4 !important;\n}\n\n.channel-item.active {\n  background-color: #404040 !important;\n  border-left: 3px solid #0078d4 !important;\n}\n\n.msg:hover {\n  background-color: rgba(64, 64, 64, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(0, 120, 212, 0.15) !important;\n  border-left: 2px solid #0078d4 !important;\n}\n\n.composer-box {\n  background-color: #323232 !important;\n  border: 1px solid #404040 !important;\n}\n\n.composer-box textarea {\n  color: #dcdcdc !important;\n}\n\n.composer-box:focus-within {\n  border-color: #0078d4 !important;\n  box-shadow: 0 0 10px rgba(0, 120, 212, 0.15) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #282828; }\n::-webkit-scrollbar-thumb { background: #404040; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #0078d4; }\n","rosepine.css":"/* #191724, #1f1d2e, #26233a, #e0def4 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #191724 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1f1d2e !important;\n  border-right: 1px solid #26233a !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #e0def4 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #eb6f92 !important;\n}\n\n.channel-item.active {\n  background-color: #26233a !important;\n  border-left: 3px solid #eb6f92 !important;\n}\n\n.msg:hover {\n  background-color: rgba(38, 35, 58, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(235, 111, 146, 0.15) !important;\n  border-left: 2px solid #c4a7e7 !important;\n}\n\n.composer-box {\n  background-color: #1f1d2e !important;\n  border: 1px solid #26233a !important;\n}\n\n.composer-box textarea {\n  color: #e0def4 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #eb6f92 !important;\n  box-shadow: 0 0 10px rgba(235, 111, 146, 0.15) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #191724; }\n::-webkit-scrollbar-thumb { background: #26233a; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #eb6f92; }\n","sad_sky.css":"/* #011627, #010e1a, #0b2942, #82aaff */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #011627 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #010e1a !important;\n  border-right: 1px solid #0b2942 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #d6deeb !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #82aaff !important;\n}\n\n.channel-item.active {\n  background-color: #0b2942 !important;\n  border-left: 3px solid #82aaff !important;\n}\n\n.msg:hover {\n  background-color: rgba(11, 41, 66, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(130, 170, 255, 0.15) !important;\n  border-left: 2px solid #82aaff !important;\n}\n\n.composer-box {\n  background-color: #010e1a !important;\n  border: 1px solid #0b2942 !important;\n}\n.composer-box textarea {\n  color: #d6deeb !important;\n}\n.composer-box:focus-within {\n  border-color: #82aaff !important;\n  box-shadow: 0 0 10px rgba(130, 170, 255, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #011627; }\n::-webkit-scrollbar-thumb { background: #0b2942; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #82aaff; }","simplekawaii.css":"/* #fff0f5, #ffe4e1, #ffb6c1, #d83a56 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #fff0f5 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #ffe4e1 !important;\n  border-right: 2px solid #ffb6c1 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #5c3a4a !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #d83a56 !important;\n}\n\n.channel-item.active {\n  background-color: #ffb6c1 !important;\n  border-left: 3px solid #d83a56 !important;\n}\n\n.msg:hover {\n  background-color: rgba(255, 182, 193, 0.2) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(255, 182, 193, 0.4) !important;\n  border-left: 2px solid #d83a56;\n}\n\n.composer-box {\n  background-color: #ffffff !important;\n  border: 2px solid #ffb6c1 !important;\n}\n.composer-box textarea {\n  color: #5c3a4a !important;\n}\n.composer-box:focus-within {\n  border-color: #d83a56 !important;\n  box-shadow: 0 0 10px rgba(216, 58, 86, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #fff0f5; }\n::-webkit-scrollbar-thumb { background: #ffb6c1; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #d83a56; }","simplydisgusting.css":".app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #1e2621 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #151b17 !important;\n  border-right: 1px solid #2e3e31 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #d1e0d7 !important;\n}\n\na, .msg-author, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #50fa7b !important;\n}\n\n.channel-item.active {\n  background-color: #2e3e31 !important;\n  border-left: 3px solid #50fa7b !important;\n}\n\n.msg:hover {\n  background-color: rgba(46, 62, 49, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(80, 250, 123, 0.15) !important;\n  border-left: 2px solid #50fa7b;\n}\n\n.composer-box {\n  background-color: #151b17 !important;\n  border: 1px solid #2e3e31 !important;\n}\n.composer-box textarea {\n  color: #d1e0d7 !important;\n}\n.composer-box:focus-within {\n  border-color: #50fa7b !important;\n  box-shadow: 0 0 10px rgba(80, 250, 123, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #1e2621; }\n::-webkit-scrollbar-thumb { background: #2e3e31; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #50fa7b; }","slate_minimal.css":"/* #f7fafc, #edf2f7, #4a5568, #718096 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #f7fafc !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #edf2f7 !important;\n  border-right: 1px solid #cbd5e0 !important;\n}\n\n.main-head {\n  border-bottom: 1px solid #cbd5e0 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #2d3748 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #4a5568 !important;\n  font-weight: 500 !important;\n}\n\n.channel-item.active {\n  background-color: #e2e8f0 !important;\n  color: #2d3748 !important;\n  border-left: 3px solid #718096 !important;\n  border-radius: 4px !important;\n}\n\n.channel-item.active * {\n  color: #2d3748 !important;\n}\n\n.rail-item {\n  border-radius: 4px !important;\n  border: 1px solid transparent !important;\n}\n\n.rail-item.active {\n  background-color: #cbd5e0 !important;\n  border: 1px solid #718096 !important;\n}\n\n.msg {\n  border-radius: 6px !important;\n  border-left: 3px solid transparent !important;\n}\n\n.msg:hover {\n  background-color: #edf2f7 !important;\n  border-left: 3px solid #a0aec0 !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(74, 85, 104, 0.1) !important;\n  border-left: 3px solid #718096 !important;\n}\n\n.composer-box {\n  background-color: #ffffff !important;\n  border: 1px solid #cbd5e0 !important;\n  border-radius: 8px !important;\n}\n\n.composer-box textarea {\n  color: #2d3748 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #718096 !important;\n  box-shadow: 0 0 8px rgba(113, 128, 150, 0.2) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #f7fafc; }\n::-webkit-scrollbar-thumb { background: #cbd5e0; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #a0aec0; }\n","solarized.css":"/* #002b36, #00212b, #073642, #268bd2 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #002b36 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #00212b !important;\n  border-right: 1px solid #073642 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #839496 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #268bd2 !important;\n}\n\n.channel-item.active {\n  background-color: #073642 !important;\n  border-left: 3px solid #268bd2 !important;\n}\n\n.msg:hover {\n  background-color: rgba(7, 54, 66, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(38, 139, 210, 0.15) !important;\n  border-left: 2px solid #2aa198 !important;\n}\n\n.composer-box {\n  background-color: #00212b !important;\n  border: 1px solid #073642 !important;\n}\n.composer-box textarea {\n  color: #839496 !important;\n}\n.composer-box:focus-within {\n  border-color: #268bd2 !important;\n  box-shadow: 0 0 10px rgba(38, 139, 210, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #002b36; }\n::-webkit-scrollbar-thumb { background: #073642; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #268bd2; }","sonokai.css":"/* #202026, #2d2d3a, #3a3a46, #e7e7e9 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #202026 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #2d2d3a !important;\n  border-right: 1px solid #3a3a46 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #e7e7e9 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #7fbbf3 !important;\n}\n\n.channel-item.active {\n  background-color: #3a3a46 !important;\n  border-left: 3px solid #7fbbf3 !important;\n}\n\n.msg:hover {\n  background-color: rgba(58, 58, 70, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(127, 187, 243, 0.15) !important;\n  border-left: 2px solid #ff9e64 !important;\n}\n\n.composer-box {\n  background-color: #2d2d3a !important;\n  border: 1px solid #3a3a46 !important;\n}\n\n.composer-box textarea {\n  color: #e7e7e9 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #7fbbf3 !important;\n  box-shadow: 0 0 10px rgba(127, 187, 243, 0.15) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #202026; }\n::-webkit-scrollbar-thumb { background: #3a3a46; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #7fbbf3; }\n","squircly.css":"/* #000000, #0a0a0a, #3b82f6, #ffffff */\n:root {\n  --ypp-bg-image: none;\n  --ypp-bg-overlay: transparent;\n  color-scheme: dark;\n}\n.app,\nmain.main {\n  background: #000000 !important;\n  color: #f5f5f5 !important;\n}\nnav.rail,\naside.sidebar,\naside.side-panel {\n  background: #000000 !important;\n  border-color: #202020 !important;\n}\n.main-head,\n.user-bar {\n  background: #000000 !important;\n  border-bottom: 1px solid #1d1d1d !important;\n}\n.chat-wrap,\n.chat,\n.messages,\n.messages-inner {\n  background: #000000 !important;\n}\n.composer-box {\n  background: #0a0a0a !important;\n  border: 1px solid #262626 !important;\n  border-radius: 16px !important;\n  box-shadow: 0 0 12px #000000 !important;\n}\ninput,\ntextarea,\n[contenteditable=\"true\"],\n.input {\n  background: #080808 !important;\n  color: #f5f5f5 !important;\n  border: 1px solid #292929 !important;\n  border-radius: 10px !important;\n  caret-color: #60a5fa !important;\n}\n\ninput:focus,\ntextarea:focus,\n[contenteditable=\"true\"]:focus {\n  border-color: #3b82f6 !important;\n  box-shadow: 0 0 0 2px #3b82f622 !important;\n  outline: none !important;\n}\nbutton,\n.btn {\n  border-radius: 10px !important;\n  transition: background-color 0.18s ease, border-color 0.18s ease !important;\n}\nbutton:hover,\n.btn:hover {\n  background-color: #181818 !important;\n  border-color: #3b82f6 !important;\n}\n.modal,\n.settings,\n[role=\"dialog\"],\n[role=\"menu\"],\n.popout,\n.profile-card,\n.invite-embed {\n  background: #050505 !important;\n  color: #f5f5f5 !important;\n  border: 1px solid #242424 !important;\n  border-radius: 14px !important;\n}\n.settings-nav,\n.settings-main {\n  background: #000000 !important;\n  color: #f5f5f5 !important;\n}\n.settings-main .input {\n  background: #080808 !important;\n  border-color: #292929 !important;\n}\nhr {\n  border-color: #202020 !important;\n}\n* {\n  scrollbar-color: #383838 #000000;\n  scrollbar-width: thin;\n}\n::selection {\n  background: #2563eb !important;\n  color: #ffffff !important;\n}\na {\n  color: #60a5fa;\n}\n* {\n  box-shadow-color: #000000;\n}","tokyodark.css":"/* #141414, #1e1e1e, #2a2a2a, #c0c0c0 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #141414 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #1e1e1e !important;\n  border-right: 1px solid #2a2a2a !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #c0c0c0 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #bb86fc !important;\n}\n\n.channel-item.active {\n  background-color: #2a2a2a !important;\n  border-left: 3px solid #bb86fc !important;\n}\n\n.msg:hover {\n  background-color: rgba(42, 42, 42, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(187, 134, 252, 0.15) !important;\n  border-left: 2px solid #03dac6 !important;\n}\n\n.composer-box {\n  background-color: #1e1e1e !important;\n  border: 1px solid #2a2a2a !important;\n}\n\n.composer-box textarea {\n  color: #c0c0c0 !important;\n}\n\n.composer-box:focus-within {\n  border-color: #bb86fc !important;\n  box-shadow: 0 0 10px rgba(187, 134, 252, 0.15) !important;\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #141414; }\n::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #bb86fc; }\n","tokyonight.css":"/* #1a1b26, #16161e, #292e42, #7aa2f7 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #1a1b26 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #16161e !important;\n  border-right: 1px solid #292e42 !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #a9b1d6 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #7aa2f7 !important;\n}\n\n.channel-item.active {\n  background-color: #292e42 !important;\n  border-left: 3px solid #7aa2f7 !important;\n}\n\n.msg:hover {\n  background-color: rgba(41, 46, 66, 0.5) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(122, 162, 247, 0.15) !important;\n  border-left: 2px solid #bb9af7 !important;\n}\n\n.composer-box {\n  background-color: #1f2335 !important;\n  border: 1px solid #292e42 !important;\n}\n.composer-box textarea {\n  color: #a9b1d6 !important;\n}\n.composer-box:focus-within {\n  border-color: #7aa2f7 !important;\n  box-shadow: 0 0 10px rgba(122, 162, 247, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #1a1b26; }\n::-webkit-scrollbar-thumb { background: #292e42; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #7aa2f7; }","vampire.css":"/* #1a0505, #0f0202, #3a0a0a, #ff3333 */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #1a0505 !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #0f0202 !important;\n  border-right: 1px solid #3a0a0a !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #f0d0d0 !important;\n}\n\na, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #ff3333 !important;\n}\n\n.channel-item.active {\n  background-color: #3a0a0a !important;\n  border-left: 3px solid #ff3333 !important;\n}\n\n.msg:hover {\n  background-color: rgba(58, 10, 10, 0.4) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(255, 51, 51, 0.15) !important;\n  border-left: 2px solid #ff3333 !important;\n}\n\n.composer-box {\n  background-color: #0f0202 !important;\n  border: 1px solid #3a0a0a !important;\n}\n.composer-box textarea {\n  color: #f0d0d0 !important;\n}\n.composer-box:focus-within {\n  border-color: #ff3333 !important;\n  box-shadow: 0 0 10px rgba(255, 51, 51, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #1a0505; }\n::-webkit-scrollbar-thumb { background: #3a0a0a; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #ff3333; }","victory_oled.css":"/* #0d0d0d, #050505, #00f0ff, #fcee0a */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #0d0d0d !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #050505 !important;\n  border-right: 2px solid #fcee0a !important; /* Cyberpunk Yellow */\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #ffffff !important;\n}\n\na, .msg-author, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #00f0ff !important;\n}\n\n.channel-item.active {\n  background-color: rgba(252, 238, 10, 0.1) !important;\n  border-left: 4px solid #fcee0a !important;\n}\n\n.msg:hover {\n  background-color: rgba(0, 240, 255, 0.05) !important;\n  border-left: 2px solid #00f0ff;\n}\n\n.msg.mentioned {\n  background-color: rgba(252, 238, 10, 0.15) !important;\n  border-left: 3px solid #fcee0a;\n}\n\n.composer-box {\n  background-color: #000000 !important;\n  border: 2px solid #00f0ff !important;\n}\n.composer-box textarea {\n  color: #ffffff !important;\n}\n.composer-box:focus-within {\n  border-color: #fcee0a !important;\n  box-shadow: 0 0 12px rgba(252, 238, 10, 0.3);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #0d0d0d; }\n::-webkit-scrollbar-thumb { background: #fcee0a; border-radius: 0px; }\n::-webkit-scrollbar-thumb:hover { background: #00f0ff; }","whattheactual.css":"/* #e4b6fb, #dd99ff, #4c566a, #00194f */\n.app, .chat-wrap, .main, .chat, .messages, .messages-inner, .main-head {\n  background-color: #e4b6fb !important;\n}\n\nnav.rail, aside.sidebar, .side-panel, .user-bar {\n  background-color: #dd99ff !important;\n  border-right: 1px solid #4c566a !important;\n}\n\nbody, .msg-text, .msg-head, .channel-name, .user-bar-name {\n  color: #000000 !important;\n}\n\na, .msg-author, .mention, .sidebar-channel.active, .channel-item.active {\n  color: #00194f !important;\n}\n\n.channel-item.active {\n  background-color: #3b4252 !important;\n  border-left: 3px solid #88c0d0 !important;\n}\n\n.msg:hover {\n  background-color: rgba(76, 86, 106, 0.3) !important;\n}\n\n.msg.mentioned {\n  background-color: rgba(136, 192, 208, 0.15) !important;\n  border-left: 2px solid #88c0d0;\n}\n\n.composer-box {\n  background-color: #3b4252 !important;\n  border: 1px solid #4c566a !important;\n}\n.composer-box textarea {\n  color: #d8dee9 !important;\n}\n.composer-box:focus-within {\n  border-color: #88c0d0 !important;\n  box-shadow: 0 0 10px rgba(136, 192, 208, 0.2);\n}\n\n::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #2e3440; }\n::-webkit-scrollbar-thumb { background: #4c566a; border-radius: 4px; }\n::-webkit-scrollbar-thumb:hover { background: #88c0d0; }"};
  const composer = '.composer textarea,.composer-box textarea,textarea.msg-input,.composer [contenteditable="true"],.composer-box [contenteditable="true"]';
const cssPlugins = [
  ['compact','Compact chat','Layout','Tighten message spacing','.messages .msg{padding-block:2px!important;margin-block:1px!important}'],
  ['wide','Full-width chat','Layout','Use all available chat width','.messages-inner{max-width:none!important;width:100%!important}'],
  ['focus','Focus mode','Layout','Hide desktop sidebars and server rail','@media(min-width:900px){.app :is(nav.rail,aside.sidebar,aside.side-panel){display:none!important}}'],
  ['members','Hide member panel','Layout','Reclaim the right side of chat','.app aside.side-panel{display:none!important}'],
  ['roomy','Roomy composer','Layout','Give the message editor more height',composer.replaceAll(',',', ')+'{min-height:70px!important}'],
  ['striped','Alternating rows','Appearance','Add subtle shading to every other message','.messages .msg:nth-child(even){background-color:#80808018!important}'],
  ['outline','Mention outlines','Appearance','Outline messages that mention you','.messages .msg.mentioned{outline:2px solid var(--yk-accent);outline-offset:-2px}'],
  ['monoavatars','Monochrome avatars','Appearance','Desaturate avatars until hovered','.msg-avatar:not(:hover),.msg-gutter img:not(:hover){filter:grayscale(1)}'],
  ['roundmedia','Rounded attachments','Appearance','Soften corners on chat media','.msg-image,.msg-linkimgs img,.msg video{border-radius:14px!important}'],
  ['rules','Message dividers','Appearance','Show a fine rule between messages','.messages .msg{border-bottom:1px solid #8884}'],
  ['hover','Hover highlight','Appearance','Highlight the message under the pointer','.messages .msg:hover{background-color:#8883!important}'],
  ['smooth','Smooth transitions','Appearance','Animate menu appearance when reduced motion is off','@media(prefers-reduced-motion:no-preference){@keyframes yk-enter{from{opacity:.5;transform:translateY(4px)}}.app :is(.ctx-menu,.emoji-picker,.profile-card){animation:yk-enter .16s ease-out}}'],
  ['links','Underline links','Accessibility','Make message links easier to recognize','.msg-text a{text-decoration:underline!important;text-underline-offset:3px}'],
  ['large','Large chat text','Accessibility','Increase chat and composer font size','.msg-text,.composer textarea,.composer-box textarea{font-size:19px!important;line-height:1.6!important}'],
  ['motion','Reduce motion','Accessibility','Turn off animation and smooth scrolling in chat','.app,.app *,.app *::before,.app *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'],
  ['focusring','Strong focus rings','Accessibility','Make keyboard focus visible','.app :focus-visible{outline:3px solid var(--yk-accent)!important;outline-offset:2px}'],
  ['contrast','High contrast text','Accessibility','Use high-contrast surfaces and text in chat','.app :is(.messages,.messages-inner,.chat){background:#101015!important}.app :is(.msg-text,.msg-head,.channel-name){color:#fff!important}'],
  ['tracking','Spaced text','Accessibility','Add space for easier reading','.msg-text{letter-spacing:.035em;word-spacing:.12em;line-height:1.65!important}'],
  ['wrap','Wrap long text','Accessibility','Wrap long links and unbroken strings','.msg-text{overflow-wrap:anywhere}'],
  ['selection','High visibility selection','Accessibility','Use a brighter highlight when selecting text','.app ::selection{color:#16121a;background:#ffd88f}'],
  ['targets','Larger click targets','Accessibility','Enlarge icon controls on desktop and mobile','.app :is(.icon-btn,.msg-actions button){min-width:32px;min-height:32px}'],
  ['compactmedia','Compact media','Media','Limit attachment height','.msg-image,.msg-linkimgs img,.msg video{max-height:220px!important;object-fit:contain}'],
  ['hidepreviews','Hide link previews','Media','Hide visual link cards on this device','.messages :is(.msg-linkimgs,.link-preview,.msg-link-preview){display:none!important}'],
  ['hidegif','Hide GIFs','Media','Hide animated GIFs from the message view','.messages img[src*=".gif" i]:not(.emoji){visibility:hidden!important}'],
  ['hideavatars','Hide avatars','Media','Keep profile pictures out of your view','.messages :is(.msg-avatar,.msg-gutter img){visibility:hidden!important}'],
  ['blur','Blur media until hovered','Media','Soften image and video previews until interaction','.messages :is(.msg-image,.msg-linkimgs img,.msg video):not(:hover):not(:focus-visible){filter:blur(12px)}'],
  ['code','Readable code blocks','Layout','Increase code block padding and wrapping','.msg-text pre{padding:.85em!important;white-space:pre-wrap;overflow-wrap:anywhere}'],
  ['quotes','Distinct quotes','Appearance','Give quoted text a clearer edge','.msg-text blockquote{border-inline-start:3px solid var(--yk-accent);padding-inline-start:12px}'],
  ['quiettime','Quiet timestamps','Appearance','Dim timestamps until their message is hovered','.msg:not(:hover):not(:focus-within) :is(time,.msg-time){opacity:.48}'],
  ['channelpill','Clear active channel','Accessibility','Add a solid marker to the current channel','.app :is(.sidebar-channel.active,.channel-item.active){box-shadow:inset 3px 0 var(--yk-accent)}'],
  ['stack','Stack message content','Layout','Place message headers above the content','.messages .msg-head{margin-block-end:6px}'],
  ['fullcode','Expand inline code','Layout','Give inline snippets more breathing room','.msg-text :not(pre)>code{padding:.16em .35em;border-radius:5px}'],
  ['hidemotion','Hide animated emoji images','Media','Hide GIF-based emoji in chat','.messages img.emoji[src*=".gif" i]{visibility:hidden!important}'],
  ['bodymeasure','Readable line width','Accessibility','Limit long text lines to about 72 characters','.msg-text{max-width:72ch}'],
  ['mediaedges','Outline attachments','Accessibility','Make image and video boundaries easier to see','.msg-image,.msg-linkimgs img,.msg video{outline:1px solid #888a;outline-offset:2px}'],
  ['quietrail','Muted server icons','Appearance','Desaturate server icons until hovered or active','nav.rail .rail-item:not(:hover):not(.active){filter:saturate(.45)}'],
  ['emoji','Larger inline emoji','Appearance','Make inline emoji more visible','.msg-text img.emoji{width:1.4em!important;height:1.4em!important;object-fit:contain}'],
  ['stable','Stable scrollbars','Layout','Reserve room for scrollbars in chat','.messages,.sidebar{scrollbar-gutter:stable}'],
  ['composerring','Composer focus border','Chat','Highlight the editor while you type','.composer-box:focus-within{outline:2px solid var(--yk-accent);outline-offset:2px}'],
  ['authors','Author label emphasis','Chat','Make names easier to distinguish visually','.msg-author{font-weight:750}'],
  ['replyedge','Reply preview marker','Chat','Mark quoted replies with a colored edge','.reply-preview{border-inline-start:2px solid var(--yk-accent);padding-inline-start:8px}'],
  ['timestamps','Tabular timestamps','Chat','Give timestamp digits a consistent width','.msg time,.msg-time{font-variant-numeric:tabular-nums}'],
  ['retro-grid','Retro grid','Fun','Give chat a neon grid backdrop','.messages{background-image:linear-gradient(#a67cff22 1px,transparent 1px),linear-gradient(90deg,#a67cff22 1px,transparent 1px)!important;background-size:32px 32px!important}'],
  ['comic','Comic cards','Fun','Add bold ink borders and offset shadows to messages','.messages .msg{border:2px solid #9e84be;border-radius:10px;box-shadow:3px 3px #9e84be;margin:6px 8px}'],
  ['pixel','Pixel chat','Fun','Give chat a pixel-inspired finish','.messages .msg-text{font-family:monospace!important;letter-spacing:.06em}.messages img.emoji{image-rendering:pixelated}'],
  ['starlight','Starlight','Fun','Scatter little points of light across chat','.messages{background-image:radial-gradient(circle at 21% 17%,#e2cdff83 1px,transparent 2px),radial-gradient(circle at 73% 64%,#a5dcff60 1px,transparent 2px)!important;background-size:79px 97px,131px 113px!important}'],
  ['candy','Candy links','Fun','Give message links a candy-colored underline','.msg-text a{text-decoration:underline wavy #ff94d6!important;text-underline-offset:4px}'],
  ['postcards','Postcard media','Fun','Frame attachments like instant photos','.msg-image,.msg-linkimgs img{border:5px solid #fff2dd;border-bottom-width:14px!important;box-shadow:0 4px 12px #0005}'],
  ['arcade','Arcade hover','Fun','Light up a message when you hover it','.messages .msg:hover{box-shadow:inset 3px 0 #65ffd3,0 0 12px #65ffd33e}'],
  ['ink','Ink filter','Fun','Give message images a monochrome ink treatment','.messages :is(.msg-image,.msg-linkimgs img):not(:hover){filter:grayscale(1) contrast(1.2)}'],
  ['sparkle','Sparkle mentions','Fun','Add a small star beside mentioned messages','.messages .msg.mentioned .msg-text::before{content:"✦ ";color:var(--yk-accent)}'],
  ['lift','Floating attachments','Fun','Lift attachments slightly on hover','@media(prefers-reduced-motion:no-preference){.messages :is(.msg-image,.msg-linkimgs img){transition:transform var(--yk-duration) ease}.messages :is(.msg-image,.msg-linkimgs img):hover{transform:translateY(-3px)}}'],
];
const actionPlugins = [
  ['counter','Composer counter','Chat','Show character and word counts while typing'],
  ['composer','Focus composer','Shortcuts','Jump to the message box with Alt+J'],
  ['latest','Jump to latest','Shortcuts','Scroll to the newest visible message with Alt+End'],
  ['oldest','Jump to top','Shortcuts','Scroll to the top of the loaded messages with Alt+Home'],
];
const palettes = {
  'Strawberry Noir':['#211820','#301e2c','#ef93d2','#f8e7f4'], 'Arcade Plum':['#181429','#27203c','#c9abff','#f2edff'],
  'Glacier Signal':['#111d26','#152833','#7ee6f3','#e3f6ff'], 'Ember Terminal':['#211912','#332519','#ffb76b','#fff1df'],
  'Matcha Night':['#171f19','#1e2a21','#bcdf9f','#edf7e9'], 'Blue Hour':['#151a2a','#1d2540','#a1baff','#e9eeff'],
  'Dusty Mauve':['#221b24','#33243a','#dfacd6','#f7e8f5'], 'Ink and Paper':['#211e1a','#30281c','#f2d39b','#faf1e2'],
  'Ocean Glass':['#0f2526','#143538','#89f4dc','#e7fff8'], 'Black Cherry':['#211218','#361d27','#ff9ab5','#ffeff5'],
  'Citrus Soda':['#222415','#30331b','#e5fa80','#f6ffdc'], 'Moon Dust':['#1b2028','#262d37','#b9c7d9','#edf3fa'],
  'Peach Fizz':['#38231f','#482d29','#ffc1a5','#fff1e8'], 'Frosted Lavender':['#201930','#312647','#e0c9ff','#fcf4ff'],
  'Violet Static':['#171023','#32164c','#f5a7ff','#fff1ff'], 'Midnight Teal':['#0d1e22','#173039','#9cecff','#e7faff'],
  'Sandstone':['#33271c','#443529','#f6bf8f','#fff3e1'], 'Cherry Blossom':['#382732','#4b3544','#ffc2e1','#fff4fb'],
  'Graphite':['#161616','#232323','#dadada','#fafafa'], 'Amber OLED':['#070707','#14110c','#ffd37c','#fff4df'],
  'Forest Floor':['#152017','#263322','#c6d1a9','#f3f9e6'], 'Coral Reef':['#112a30','#1b3e43','#ffa891','#effcff'],
  'Indigo Ink':['#141633','#202552','#a5aaff','#f0f1ff'], 'Mint Copper':['#192720','#29382f','#ffc195','#effdf4'],
  'Liquid Glass':['#141c30','#283751','#a9ddff','#f1f7ff'],
  'Aurora Borealis':['#122625','#1a3836','#86efbe','#f0fff7'],
  'Porcelain':['#f5f1ed','#e8e0d8','#634496','#282238'],
  'Electric Iris':['#17142e','#292153','#d2a8ff','#faf2ff'],
  'Rainy Window':['#16222e','#23374a','#acd6f5','#eef7ff'],
  'Rosewood':['#241718','#392428','#f6adba','#fff1f3'],
  'Solar Flare':['#251710','#432617','#ffb27d','#fff3da'],
  'Arctic Mint':['#e8f4ef','#d3e9df','#235c54','#173632'],
  'Sepia Studio':['#2d241f','#413226','#ffd098','#fff0d9'],
  'Ultramarine':['#101a3a','#202f61','#aebdff','#eff2ff'],
  'Cocoa Cloud':['#271e23','#3b2c35','#f6b7d8','#fff0f6'],
  'Lime Wire':['#171e13','#26351e','#d7f991','#f5ffe9'],
};

  const key = 'yapkit.rebuild.preferences';
const all = [ ['center-notch','Dynamic Notch','Quick tools','Top clock, saved YapKit chats, calendar notes, and call navigation'], ...cssPlugins, ...actionPlugins];
const range = {size:[12,25,15], line:[12,22,15], radius:[0,24,8], opacity:[0,100,45], duration:[0,600,220], offset:[0,40,0], spacing:[0,20,0], saturation:[0,160,100]};
const fonts = {default:'inherit', system:'system-ui,sans-serif', round:'ui-rounded,system-ui,sans-serif', mono:'ui-monospace,monospace', serif:'Georgia,serif', verdana:'Verdana,sans-serif'};
const tabs = ['plugins','look','profile','developer','credits'];
const colors = ['accent','surface','panel','text'];
const defaults = {theme:'',font:'default',side:'right',background:'',enabled:[],custom:[],calendarNotes:{},motion:'soft',notch:'label',tab:'plugins',category:'',enabledOnly:false,...Object.fromEntries(Object.entries(range).map(([id,[,,v]])=>[id,v]))};
const color = value => typeof value === 'string' && /^#[a-f\d]{6}$/i.test(value);
function imageURL(value) {
  if (typeof value !== 'string' || value.length > 1400000) return '';
  if (/^data:image\/(png|jpeg|webp|gif|avif);base64,[\da-z+/=]+$/i.test(value)) return value;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return '';
    if (url.hostname === 'github.com') {
      const file = url.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
      if (file) return 'https://raw.githubusercontent.com/' + file.slice(1).join('/');
    }
    return url.href;
  } catch { return ''; }
}
const pluginTargets = {message:'.messages .msg',text:'.messages .msg-text',composer:'.app .composer-box',sidebar:'.app aside.sidebar',media:'.messages .msg-image'};
const pluginProperties = {
  color: value => color(value),
  'background-color': value => color(value),
  'border-radius': value => /^([0-9]|[1-3][0-9]|40)px$/.test(value),
  'font-weight': value => /^[1-9]00$/.test(value),
  'letter-spacing': value => /^(0|[1-3])px$/.test(value),
  'opacity': value => /^(0(\.[1-9])?|1)$/.test(value),
};
function parsePlugin(input) {
  if (!input || typeof input !== 'object' || typeof input.name !== 'string' ||
      !input.name.trim() || input.name.length > 48 || !Object.hasOwn(pluginTargets,input.target) ||
      !Object.hasOwn(pluginProperties,input.property) || typeof input.value !== 'string' ||
      !pluginProperties[input.property](input.value)) throw Error('Use a name, supported target and property, and a valid value.');
  return {name:input.name.trim(),target:input.target,property:input.property,value:input.value,enabled:input.enabled !== false};
}
function normalize(input) {
  const p = {...defaults};
  if (!input || typeof input !== 'object') return p;
  if (Object.hasOwn(palettes,input.theme) || Object.hasOwn(LEGACY_THEMES,input.theme)) p.theme = input.theme;
  if (Object.hasOwn(fonts,input.font)) p.font = input.font;
  if (input.side === 'left') p.side = 'left';
  if (tabs.includes(input.tab)) p.tab = input.tab;
  if (all.some(plugin => plugin[2] === input.category)) p.category = input.category;
  p.enabledOnly = input.enabledOnly === true;
  p.calendarNotes = Object.fromEntries(Object.entries(input.calendarNotes || {}).slice(0,366)
    .filter(([date,note])=>/^\d{4}-\d{2}-\d{2}$/.test(date) && typeof note === 'string' && note.length <= 140));
  p.background = imageURL(input.background);
  for (const id of colors) if (color(input[id])) p[id] = input[id];
  for (const [id,[min,max]] of Object.entries(range)) {
    if (Number.isInteger(input[id])) p[id] = Math.min(max,Math.max(min,input[id]));
  }
  p.enabled = all.filter(([id]) => Array.isArray(input.enabled) && input.enabled.includes(id)).map(([id])=>id);
  if (['off','soft','spring'].includes(input.motion)) p.motion = input.motion;
  if (input.notch === 'icon') p.notch = 'icon';
  if (Array.isArray(input.custom)) {
    p.custom = input.custom.slice(0,40).flatMap(item => {
      try { return [parsePlugin(item)]; } catch { return []; }
    });
  }
  return p;
}
let prefs = normalize();
try { prefs = normalize(JSON.parse(localStorage.getItem(key))); } catch {}
const active = id => prefs.enabled.includes(id);
const root = document.createElement('yapkit-ui');
const ui = root.attachShadow({mode:'open'});
const panelSheet = new CSSStyleSheet();
panelSheet.replaceSync(PANEL_CSS);
ui.adoptedStyleSheets = [panelSheet];
const pageSheet = new CSSStyleSheet();
document.adoptedStyleSheets = [...document.adoptedStyleSheets,pageSheet];
document.documentElement.append(root);

ui.innerHTML = `
<button class="launcher" aria-label="Open YapKit" aria-haspopup="dialog" aria-expanded="false"><span class="notch-mark" aria-hidden="true">✦</span><span class="notch-label">YapKit</span><span class="notch-chevron" aria-hidden="true">⌃</span></button>
<dialog aria-labelledby="yk-heading">
  <header><div><h1 id="yk-heading">YapKit</h1><small>Yappin customization</small></div><form method="dialog"><button aria-label="Close YapKit">✕</button></form></header>
  <nav aria-label="Settings"><button data-tab="plugins" aria-pressed="true">Plugins</button><button data-tab="look" aria-pressed="false">Appearance</button><button data-tab="profile" aria-pressed="false">Preferences</button><button data-tab="developer" aria-pressed="false">Developer</button><button data-tab="credits" aria-pressed="false">Credits</button></nav>
  <main>
    <section id="plugins"><div class="filters"><input id="search" type="search" placeholder="Search plugins" aria-label="Search plugins"><select id="category" aria-label="Plugin category"></select><label><input id="enabled" type="checkbox"> Enabled only</label></div><div id="results"></div></section>
    <section id="look" hidden>
      <div class="fields" id="controls">
        <label>Theme<select id="theme"></select></label>
        <label>Font<select id="font"></select></label>
        <label>Motion<select id="motion"><option value="off">Off</option><option value="soft">Soft</option><option value="spring">Spring</option></select></label>
        <label>Notch label<select id="notch"><option value="label">Always visible</option><option value="icon">On hover or focus</option></select></label>
        <label>Notch corner<select id="side"><option value="right">Bottom right</option><option value="left">Bottom left</option></select></label>
      </div>
      <h2>Palette overrides</h2><div class="fields" id="colors"></div>
      <div class="actions"><button id="reset-colors">Use theme colors</button></div>
      <h2>Background image</h2>
      <form class="filters" id="background-form"><input id="url" type="url" aria-label="Background image URL" placeholder="https://example.com/image.webp"><button>Apply URL</button><button type="button" id="clear">Clear</button></form>
      <div class="actions"><label>Local image <input id="image" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif"></label></div>
      <div class="preview" id="preview"><span>Background preview</span></div>
    </section>
    <section id="profile" hidden>
      <h2>Preferences backup</h2><p>Export your theme and plugin toggles as JSON.</p>
      <div class="actions"><button id="export">Export preferences</button><label>Import JSON <input id="import" type="file" accept=".json,application/json"></label></div>
      <h2>Restore defaults</h2><button id="reset">Reset YapKit preferences</button>
    </section>
    <section id="developer" hidden>
      <h2>Custom plugins</h2><p>Preview a local visual rule or save it as a toggleable plugin. Rules use built-in page targets and styling properties.</p>
      <details open><summary>JSON format and supported values</summary><p class="developer-help">Targets are message, text, composer, sidebar, and media. Colors use six-digit hex. Radius is 0–40px, letter spacing is 0–3px, font weight is 100–900 in steps of 100, and opacity is 0–1 in steps of 0.1.</p></details>
      <label for="custom-source">Plugin JSON</label>
      <textarea id="custom-source" rows="7" spellcheck="false"></textarea>
      <div class="actions"><button id="try-plugin">Preview</button><button id="save-plugin">Save plugin</button><button id="stop-preview">Clear preview</button></div>
      <div id="custom-list"></div>
    </section>
    <section id="credits" hidden>
      <h2>YapKit</h2><p>Created and maintained by <strong>cvtzy</strong>.</p>
      <h2>Inspiration</h2><p><a href="https://www.yapin.gg/" rel="noopener noreferrer" target="_blank">Yapin</a> inspired YapKit and is the platform it’s built for.</p>
      <h2>Bundled themes</h2><p>The original Yap++ themes are credited in the <a href="https://github.com/cvtzy/yapkit/blob/main/NOTICE" rel="noopener noreferrer" target="_blank">NOTICE</a>.</p>
    </section>
  </main>
  <p class="status" role="status"></p><footer><span>YapKit · cvtzy</span><a href="https://github.com/cvtzy/yapkit" rel="noopener noreferrer" target="_blank">GitHub ↗</a></footer>
</dialog>`;

const get = id => ui.getElementById(id);
const status = message => { ui.querySelector('.status').textContent = message; };
const dialog = ui.querySelector('dialog');
const launcher = ui.querySelector('.launcher');
let previewPlugin = null;
function save() {
  try { localStorage.setItem(key,JSON.stringify(prefs)); return true; }
  catch { status('Could not save preferences in this browser.'); return false; }
}
function options(id, entries, groupLabel) {
  const select = get(id);
  const container = groupLabel ? document.createElement('optgroup') : select;
  if (groupLabel) {
    container.label = groupLabel;
    select.append(container);
  }
  for (const [value,label] of entries) {
    const item = document.createElement('option');
    item.value = value;
    item.textContent = label;
    container.append(item);
  }
}
options('theme',[['','Yapin default']]);
options('theme',Object.keys(palettes).map(name=>[name,name]),'YapKit palettes');
options('theme',Object.keys(LEGACY_THEMES).map(file=>[
  file,'Yap++ · '+file.replace(/\.css$/,'').replaceAll('_',' ')
]),'Original Yap++ themes');
options('font',[['default','Yappin default'],['system','System sans'],['round','Rounded'],['mono','Monospace'],['serif','Georgia'],['verdana','Verdana']]);
const groups = ['Quick tools',...new Set(all.slice(1).map(p=>p[2]).sort())];
options('category',[['','All categories'],...groups.map(x=>[x,x])]);

function field(parent,id,label,type,bounds) {
  const wrapper = document.createElement('label');
  wrapper.textContent = label;
  const input = document.createElement('input');
  input.type = type;
  input.id = id;
  if (bounds) [input.min,input.max] = bounds;
  wrapper.append(input);
  get(parent).append(wrapper);
}
for(const [id,label] of Object.entries({size:'Text size',line:'Line spacing',radius:'Corner radius',opacity:'Image visibility',duration:'Animation duration (ms)',offset:'Notch bottom offset (px)',spacing:'Extra message spacing (px)',saturation:'Media saturation (%)'})) field('controls',id,label,'range',range[id]);
for(const id of colors) field('colors',id,id[0].toUpperCase()+id.slice(1),'color');

const palette = () => (palettes[prefs.theme] || ['#211b24','#302832','#f098d7','#f3edf4'])
  .map((value,i) => prefs[['surface','panel','accent','text'][i]] || value);
function paint() {
  const [surface,panel,accent,text] = palette();
  const glass = prefs.theme === 'Liquid Glass';
  root.dataset.theme = glass ? 'glass' : '';
  const builtIn = Object.hasOwn(palettes,prefs.theme);
  const url = prefs.background ? `url(${JSON.stringify(prefs.background)})` : '';
  root.dataset.side = prefs.side;
  root.dataset.motion = prefs.motion;
  root.dataset.notch = prefs.notch;
  const duration = prefs.motion === 'off' ? 0 : prefs.duration;
  root.style.setProperty('--yk-duration',duration+'ms');
  root.style.setProperty('--yk-offset',prefs.offset+'px');
  root.toggleAttribute('data-wallpaper', Boolean(url));
  root.style.setProperty('--accent',accent);
  get('preview').style.backgroundColor = surface;
  get('preview').style.backgroundImage = url;
  pageSheet.replaceSync([
    Object.hasOwn(LEGACY_THEMES,prefs.theme) ? LEGACY_THEMES[prefs.theme] : '',
    `html:root{--yk-accent:${accent};--yk-duration:${duration}ms}`,
    (builtIn || prefs.surface) && `.app,.app :is(.main,.chat,.messages,.messages-inner){background-color:${surface}!important}`,
    (builtIn || prefs.panel) && `.app :is(nav.rail,aside.sidebar,aside.side-panel,.main-head,.composer-box){background-color:${panel}!important}`,
    (builtIn || prefs.text) && `.app :is(.msg-text,.msg-head,.channel-name,${composer}){color:${text}!important}`,
    (builtIn || prefs.accent) && `.app :is(.mention,.msg-text a,.sidebar-channel.active){color:${accent}!important}`,
    (prefs.font !== 'default' || prefs.size !== 15 || prefs.line !== 15) &&
      `.app :is(.msg-text,${composer}){${prefs.font !== 'default' ? 'font-family:'+fonts[prefs.font]+'!important;' : ''}font-size:${prefs.size}px!important;line-height:${prefs.line/10}!important}`,
    prefs.radius !== 8 && `.app :is(.composer-box,.msg-image,.link-preview){border-radius:${prefs.radius}px!important}`,
    url && `html:root{background-color:${surface}!important;background-image:linear-gradient(rgb(20 21 25 / ${1-prefs.opacity/100}),rgb(20 21 25 / ${1-prefs.opacity/100})),${url}!important;background-position:center!important;background-size:cover!important;background-attachment:fixed!important}html:root body,html:root .app,html:root .app :is(.main,.chat,.messages,.messages-inner,.chat-wrap){background:transparent!important}`,
    glass && `
      html:root:not(:has(yapkit-ui[data-wallpaper])) {
        background:radial-gradient(ellipse at 12% 10%,#5177bd88,transparent 54%),radial-gradient(ellipse at 90% 80%,#6951a477,transparent 55%),${surface}!important;
      }
      html:root body,html:root .app,html:root .app :is(.main,.chat,.messages,.messages-inner,.chat-wrap) {
        background:transparent!important;
      }
      html:root .app :is(nav.rail,aside.sidebar,aside.side-panel,.main-head,.composer-box) {
        background-color:rgb(from ${panel} r g b / .73)!important;
        backdrop-filter:blur(18px) saturate(1.3);
        border:1px solid #d6eaff35;
        box-shadow:inset 0 1px #ffffff24,0 8px 25px #0b102532;
      }
    `,
    prefs.spacing && `.messages .msg{margin-block:${prefs.spacing}px!important}`,
    prefs.saturation !== 100 && `.messages :is(.msg-image,.msg-linkimgs img,.msg video){filter:saturate(${prefs.saturation}%)}`,
    duration && `@media(prefers-reduced-motion:no-preference){@keyframes yk-site-enter{from{opacity:.7;transform:translateY(${prefs.motion === 'spring' ? 8 : 3}px)}}.app :is(.ctx-menu,.emoji-picker,.profile-card){animation:yk-site-enter var(--yk-duration) ease-out}.app :is(.icon-btn,.sidebar-channel,.msg){transition:background-color var(--yk-duration),box-shadow var(--yk-duration)}}`,
    ...cssPlugins.filter(([id])=>active(id)).map(p=>p[4]),
    ...[...prefs.custom,previewPlugin].filter(item=>item?.enabled).map(item =>
      `${pluginTargets[item.target]}{${item.property}:${item.value}!important}`),
    (prefs.motion === 'off' || active('motion')) && '.app,.app *,.app *::before,.app *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'
  ].filter(Boolean).join('\n'));
  refreshChat();
  refreshCenterNotch();
}
function syncFields() {
  for (const id of ['theme','font','side','motion','notch',...Object.keys(range)]) get(id).value = prefs[id];
  get('category').value = prefs.category;
  get('enabled').checked = prefs.enabledOnly;
  showTab();
  const [surface,panel,accent,text] = palette();
  for (const [id,value] of Object.entries({surface,panel,accent,text})) get(id).value = value;
  get('url').value = prefs.background.startsWith('https:') ? prefs.background : '';
  paint();
  render();
  renderCustom();
}
function render() {
  const query = get('search').value.trim().toLowerCase();
  const container = get('results');
  container.replaceChildren();
  for (const group of groups) {
    if (get('category').value && get('category').value !== group) continue;
    const rows = all.filter(([id,title,category,description])=>category === group &&
      (!get('enabled').checked || active(id)) && (title+' '+description).toLowerCase().includes(query));
    if (!rows.length) continue;
    const section = document.createElement('details');
    section.open = true;
    const summary = document.createElement('summary');
    summary.textContent = group + ' · ' + rows.length;
    section.append(summary);
    for (const [id,title,,description] of rows) {
      const row = document.createElement('label');
      row.className = 'plugin';
      const info = document.createElement('span');
      const name = document.createElement('strong');
      const desc = document.createElement('small');
      name.textContent = title;
      desc.textContent = description;
      info.append(name,desc);
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.setAttribute('role','switch');
      check.setAttribute('aria-label',title);
      check.checked = active(id);
      check.onchange = () => {
        prefs.enabled = check.checked ? [...prefs.enabled,id] : prefs.enabled.filter(x=>x!==id);
        save();
        paint();
        if (get('enabled').checked) render();
      };
      row.append(info,check);
      section.append(row);
    }
    container.append(section);
  }
  if (!container.childElementCount) container.textContent = 'No matching plugins.';
}
get('search').addEventListener('input',render);
for (const id of ['category','enabled']) get(id).addEventListener('input',() => {
  prefs.category = get('category').value;
  prefs.enabledOnly = get('enabled').checked;
  save();
  render();
});
for (const id of ['theme','font','side','motion','notch',...Object.keys(range),...colors]) get(id).addEventListener('input',() => {
  prefs[id] = Object.hasOwn(range,id) ? Number(get(id).value) : get(id).value;
  if (id === 'theme') for (const name of colors) delete prefs[name];
  save();
  if (id === 'theme') syncFields();
  else paint();
});
get('reset-colors').onclick = () => {
  for (const id of colors) delete prefs[id];
  save();
  syncFields();
};
let imageRequest = 0;
async function applyImage(read) {
  const ticket = ++imageRequest;
  try {
    const value = await read();
    const url = imageURL(value);
    if (value && !url) throw Error('Choose a direct HTTPS image URL or a supported local image.');
    if (url) {
      status('Checking image…');
      const image = new Image();
      image.referrerPolicy = 'no-referrer';
      image.src = url;
      let timer;
      try {
        await Promise.race([image.decode(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Image timed out.')),8000);})]);
      } finally { clearTimeout(timer); }
    }
    if (ticket !== imageRequest) return;
    prefs.background = url;
    if (save()) status(url ? 'Background saved.' : 'Background cleared.');
    syncFields();
  } catch (error) {
    if (ticket === imageRequest) status('Unable to load image. ' + error.message);
  }
}
get('background-form').onsubmit = event => {event.preventDefault();void applyImage(()=>get('url').value.trim());};
get('clear').onclick = () => void applyImage(()=>'');
get('image').onchange = event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  void applyImage(() => new Promise((resolve,reject) => {
    if (file.size > 1000000) {reject(Error('Use a file under 1 MB.'));return;}
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(Error('Could not read the file.'));
    reader.readAsDataURL(file);
  }));
};
get('export').onclick = () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(prefs,null,2)],{type:'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'yapkit-preferences.json';
  ui.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
};
get('import').onchange = async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    if (file.size > 1500000) throw Error('The file is too large.');
    const data = JSON.parse(await file.text());
    if (!data || !Array.isArray(data.enabled)) throw Error('Choose a YapKit preferences export.');
    imageRequest++;
    prefs = normalize(data);
    if (save()) status('Preferences imported.');
    syncFields();
  } catch(error) {status(error.message);}
};
get('reset').onclick = () => {
  if (!confirm('Reset all YapKit preferences?')) return;
  imageRequest++;
  prefs = normalize();
  previewPlugin = null;
  if (save()) status('Preferences reset.');
  syncFields();
};
const tabButtons = ui.querySelectorAll('nav button');
function showTab() {
  for (const tab of tabButtons) {
    const selected = tab.dataset.tab === prefs.tab;
    tab.setAttribute('aria-pressed',selected);
    get(tab.dataset.tab).hidden = !selected;
  }
}
for (const button of tabButtons) button.onclick = () => {
  prefs.tab = button.dataset.tab;
  status('');
  save();
  showTab();
};
window.addEventListener('storage', event => {
  if (event.storageArea !== localStorage || (event.key !== key && event.key !== null)) return;
  try {
    prefs = normalize(JSON.parse(event.newValue));
    imageRequest++;
    syncFields();
  } catch {}
});
launcher.onclick = () => {
  dialog.showModal();
  launcher.setAttribute('aria-expanded','true');
};
dialog.onclose = () => {
  launcher.setAttribute('aria-expanded','false');
  launcher.focus();
};

get('custom-source').value = JSON.stringify({name:'Glow text',target:'text',property:'color',value:'#f0b7ff'},null,2);
function renderCustom() {
  const list = get('custom-list');
  list.replaceChildren();
  prefs.custom.forEach((plugin,index) => {
    const row = document.createElement('div');
    row.className = 'plugin';
    const label = document.createElement('label');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = plugin.enabled;
    check.onchange = () => { plugin.enabled = check.checked; save(); paint(); };
    label.append(check,document.createTextNode(' '+plugin.name));
    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label','Remove '+plugin.name);
    remove.onclick = () => {
      prefs.custom.splice(index,1);
      save();
      paint();
      renderCustom();
    };
    row.append(label,remove);
    list.append(row);
  });
}
function readPlugin() {
  const source = get('custom-source').value;
  if (source.length > 4000) throw Error('Plugin JSON is too long.');
  return parsePlugin(JSON.parse(source));
}
get('try-plugin').onclick = () => {
  try {
    previewPlugin = {...readPlugin(),enabled:true};
    paint();
    status('Preview active.');
  } catch(error) { status(error.message); }
};
get('stop-preview').onclick = () => {
  previewPlugin = null;
  paint();
  status('Preview cleared.');
};
get('save-plugin').onclick = () => {
  try {
    const plugin = readPlugin();
    const existing = prefs.custom.findIndex(item=>item.name === plugin.name);
    if (existing >= 0) prefs.custom[existing] = plugin;
    else {
      if (prefs.custom.length >= 40) throw Error('Remove a custom plugin before adding another.');
      prefs.custom.push(plugin);
    }
    previewPlugin = null;
    if (save()) status('Custom plugin saved.');
    paint();
    renderCustom();
  } catch(error) { status(error.message); }
};

const counter = document.createElement('output');
counter.style.cssText = 'position:fixed;right:16px;bottom:64px;z-index:2147483645;background:#211b24;color:#f7edf8;border:1px solid #654c66;padding:4px 8px;border-radius:8px;font:12px system-ui;pointer-events:none';
counter.hidden = true;
document.body.append(counter);
function refreshChat() {
  const input = document.querySelector(composer);
  const value = input?.value ?? input?.textContent ?? '';
  counter.hidden = !active('counter') || document.activeElement !== input;
  const count = value.trim() ? value.trim().split(/\s+/u).length : 0;
  const label = [...value].length + ' characters · ' + count + (count === 1 ? ' word' : ' words');
  if (counter.textContent !== label) counter.textContent = label;
}
let queued = false;
function refreshSoon() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {queued = false;refreshChat();});
}
for(const name of ['input','focusin','focusout']) document.addEventListener(name,refreshSoon);

document.addEventListener('keydown',event => {
  if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.repeat || event.isComposing || event.defaultPrevented || dialog.open ||
      event.target.closest?.('input,textarea,select,[contenteditable="true"]')) return;
  const id = {KeyJ:'composer',End:'latest',Home:'oldest'}[event.code];
  if (!id || !active(id)) return;
  const input = document.querySelector(composer);
  switch (id) {
    case 'composer':
      if (!input) return;
      input.focus();
      break;
    case 'latest':
    case 'oldest': {
      const list = document.querySelector('.messages');
      if (!list) return;
      list.scrollTop = id === 'latest' ? list.scrollHeight : 0;
      const items = list.querySelectorAll('.msg');
      items[id === 'latest' ? items.length - 1 : 0]?.scrollIntoView({block:id === 'latest' ? 'end' : 'start'});
      break;
    }
  }
  event.preventDefault();
});

  const notch = document.createElement('div');
notch.className = 'center-notch';
notch.hidden = true;
notch.innerHTML = `
<button type="button" class="center-trigger" aria-expanded="false" aria-controls="center-tools"><span aria-hidden="true">✦</span><span>YapKit</span><time></time></button>
<section id="center-tools" hidden aria-label="YapKit quick tools">
  <nav aria-label="Quick tools">
    <button type="button" data-tool="assistant" aria-pressed="true">AI</button>
    <button type="button" data-tool="calendar" aria-pressed="false">Calendar</button>
    <button type="button" data-tool="call" aria-pressed="false">Call</button>
  </nav>
  <div data-view="assistant">
    <h2>yapkit:latest</h2>
    <p id="yk-ai-hint"></p>
    <div class="yk-chat-actions">
      <label>Saved chats <select id="yk-threads"></select></label>
      <button type="button" id="yk-new-chat">New</button>
    </div>
    <div class="yk-chat-actions">
      <label>Chat title <input id="yk-chat-title" maxlength="80"></label>
      <button type="button" id="yk-delete-chat">Delete</button>
    </div>
    <div id="yk-transcript" role="log" aria-label="AI conversation"></div>
    <form id="yk-ask">
      <label>Ask YapKit<textarea name="prompt" rows="2" maxlength="4000" required placeholder="Ask a question or say “enable Retro grid”"></textarea></label>
      <label id="yk-image-label">Attach an image <input name="image" type="file" accept="image/png,image/jpeg,image/webp"></label>
      <button type="submit">Send</button>
    </form>
    <p id="yk-answer" role="status"></p>
  </div>
  <div data-view="calendar" hidden>
    <h2>Calendar</h2>
    <form id="yk-calendar"><label>Date<input name="day" type="date" required></label><label>Reminder<input name="note" maxlength="140" placeholder="Add a note for this date"></label><button>Save note</button></form>
    <p>Notes are saved on this device.</p>
  </div>
  <div data-view="call" hidden>
    <h2>Call</h2><p id="yk-call-state" role="status"></p>
    <button type="button" id="yk-call-focus">Focus Yapin’s call controls</button>
    <p>Use Yapin’s controls to mute, leave, and see who’s in the call.</p>
  </div>
</section>`;
ui.prepend(notch);
const trigger = notch.querySelector('.center-trigger');
const toolsPanel = get('center-tools');
const toolsNav = notch.querySelectorAll('[data-tool]');
const views = notch.querySelectorAll('[data-view]');
const ask = get('yk-ask');
const calendar = get('yk-calendar');
const replyText = get('yk-answer');

function dateKey(date) {
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
function updateClock() {
  const now = new Date();
  const clock = notch.querySelector('time');
  clock.dateTime = now.toISOString();
  clock.textContent = now.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});
}
let clockTimer;
function refreshCenterNotch() {
  const on = active('center-notch');
  if (notch.hidden === !on) return;
  notch.hidden = !on;
  if (on) {
    updateClock();
    clockTimer = setInterval(updateClock,10000);
  } else {
    clearInterval(clockTimer);
    setNotchOpen(false);
  }
}
function setNotchOpen(open) {
  toolsPanel.hidden = !open;
  trigger.setAttribute('aria-expanded',String(open));
  if (open) {
    calendar.elements.note.value = prefs.calendarNotes[calendar.elements.day.value] || '';
    refreshCall();
  }
}
trigger.onclick = () => setNotchOpen(toolsPanel.hidden);
notch.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !toolsPanel.hidden) {
    setNotchOpen(false);
    trigger.focus();
  }
});
document.addEventListener('pointerdown', event => {
  if (!event.composedPath().includes(notch)) setNotchOpen(false);
});
for (const button of toolsNav) button.onclick = () => {
  for (const item of toolsNav) item.setAttribute('aria-pressed',String(item === button));
  for (const view of views) view.hidden = view.dataset.view !== button.dataset.tool;
  if (button.dataset.tool === 'call') refreshCall();
};

calendar.elements.day.value = dateKey(new Date());
calendar.elements.day.max = '9999-12-31';
calendar.elements.day.onchange = () => {
  calendar.elements.note.value = prefs.calendarNotes[calendar.elements.day.value] || '';
};
calendar.onsubmit = event => {
  event.preventDefault();
  const day = calendar.elements.day.value;
  const note = calendar.elements.note.value.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return;
  if (note) {
    if (!Object.hasOwn(prefs.calendarNotes,day) && Object.keys(prefs.calendarNotes).length >= 366) {
      calendar.elements.note.setCustomValidity('Clear an existing calendar note before adding another.');
      calendar.elements.note.reportValidity();
      calendar.elements.note.setCustomValidity('');
      return;
    }
    prefs.calendarNotes[day] = note;
  } else delete prefs.calendarNotes[day];
  const button = calendar.querySelector('button');
  button.textContent = save() ? 'Saved' : 'Could not save';
  setTimeout(() => { button.textContent = 'Save note'; },1500);
};
const findCallControl = () => [...document.querySelectorAll('button[aria-label],button[title]')].find(button =>
  button.getClientRects().length && /^(leave call|hang up|disconnect|leave voice)$/i.test((button.getAttribute('aria-label') || button.title).trim()));
function refreshCall() {
  const found = Boolean(findCallControl());
  get('yk-call-state').textContent = found ? 'Yapin’s call controls are visible.' : 'No call controls found on this page.';
  get('yk-call-focus').disabled = !found;
}
get('yk-call-focus').onclick = () => {
  const control = findCallControl();
  if (control) {
    setNotchOpen(false);
    control.focus();
  } else refreshCall();
};

const hasGroq = typeof desktopAsk === 'function';
get('yk-image-label').hidden = !hasGroq;
get('yk-ai-hint').textContent = hasGroq
  ? 'Plugin commands run locally. Other prompts and selected images are sent to Groq.'
  : 'Plugin commands run locally. General questions and image analysis are available in the desktop app with a Groq key.';
function localPluginCommand(prompt) {
  const command = prompt.match(/^(enable|disable)\s+(.+?)[.!]?$/i);
  if (!command) return null;
  const match = all.find(([id,title]) => [id,title.toLowerCase()].includes(command[2].trim().toLowerCase()));
  if (!match) return 'I couldn’t find that plugin. Try its exact name from the Plugins panel.';
  const [id,title] = match;
  const on = command[1].toLowerCase() === 'enable';
  if (on && !active(id)) prefs.enabled.push(id);
  if (!on) prefs.enabled = prefs.enabled.filter(value=>value !== id);
  const saved = save();
  syncFields();
  return title + (on ? ' is enabled.' : ' is disabled.') + (saved ? '' : ' The change could not be saved.');
}
const chatKey = 'yapkit.assistant.chats';
const threads = get('yk-threads');
const titleInput = get('yk-chat-title');
const transcript = get('yk-transcript');
let chats = [];
let selectedChat = null;
let sending = false;
try {
  const saved = JSON.parse(localStorage.getItem(chatKey));
  if (Array.isArray(saved?.chats)) {
    chats = saved.chats.slice(0,20).filter(chat => typeof chat?.id === 'string' &&
      typeof chat.title === 'string' && Array.isArray(chat.messages)).map(chat => ({
        id:chat.id,title:chat.title.slice(0,80),messages:chat.messages.slice(-24)
          .filter(message => ['user','assistant'].includes(message?.role) && typeof message.text === 'string')
          .map(message => ({role:message.role,text:message.text.slice(0,4000)}))
      }));
    selectedChat = chats.find(chat => chat.id === saved.selected)?.id || chats[0]?.id || null;
  }
} catch {}
const currentChat = () => chats.find(chat => chat.id === selectedChat);
function saveChats() {
  try { localStorage.setItem(chatKey,JSON.stringify({chats,selected:selectedChat})); }
  catch { replyText.textContent = 'Could not save chats in this browser.'; }
}
function renderChats() {
  const chat = currentChat();
  threads.replaceChildren(new Option('New chat',''));
  for (const item of chats) threads.add(new Option(item.title,item.id));
  threads.value = selectedChat || '';
  titleInput.value = chat?.title || '';
  titleInput.disabled = !chat;
  get('yk-delete-chat').disabled = !chat;
  transcript.replaceChildren();
  for (const message of chat?.messages || []) {
    const row = document.createElement('p');
    const name = document.createElement('strong');
    name.textContent = message.role === 'user' ? 'You' : 'yapkit:latest';
    row.append(name,document.createTextNode(message.text));
    transcript.append(row);
  }
  transcript.scrollTop = transcript.scrollHeight;
}
function selectChat(id) {
  selectedChat = id;
  ask.reset();
  replyText.textContent = '';
  saveChats();
  renderChats();
}
threads.onchange = () => selectChat(threads.value || null);
get('yk-new-chat').onclick = () => { selectChat(null); ask.elements.prompt.focus(); };
titleInput.onchange = () => {
  const chat = currentChat();
  if (!chat) return;
  chat.title = titleInput.value.trim() || 'Untitled chat';
  saveChats();renderChats();
};
get('yk-delete-chat').onclick = () => {
  if (!selectedChat || !confirm('Delete this saved YapKit chat?')) return;
  chats = chats.filter(chat => chat.id !== selectedChat);
  selectChat(null);
};
renderChats();

// Keep editor shortcuts from reaching page-level chat handlers while leaving native text entry intact.
for (const kind of ['keydown','keypress','keyup']) window.addEventListener(kind,event => {
  if (toolsPanel.hidden || !event.composedPath().includes(toolsPanel)) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    setNotchOpen(false);
    trigger.focus();
  }
  event.stopImmediatePropagation();
},true);
for (const kind of ['input','beforeinput','paste','compositionstart','compositionupdate','compositionend']) {
  toolsPanel.addEventListener(kind,event => event.stopPropagation());
}

ask.onsubmit = async event => {
  event.preventDefault();
  const prompt = ask.elements.prompt.value.trim();
  const image = ask.elements.image.files[0];
  if (!prompt || sending) return;
  let chat = currentChat();
  if (!chat) {
    if (chats.length >= 20) {replyText.textContent = 'Delete a saved chat before starting another.';return;}
    chat = {id:crypto.randomUUID(),title:prompt.replace(/\s+/g,' ').slice(0,48),messages:[]};
    chats.unshift(chat);
    selectedChat = chat.id;
  }
  const history = chat.messages.slice(-10);
  chat.messages.push({role:'user',text:prompt});
  ask.reset();
  renderChats();saveChats();
  sending = true;
  const button = ask.querySelector('button');
  button.disabled = true;
  replyText.textContent = 'Thinking…';
  let answer;
  try {
    answer = image ? null : localPluginCommand(prompt);
    if (!answer && !hasGroq) answer = 'General AI and image analysis are available in the desktop app. Try “enable Retro grid” here.';
    if (!answer) {
      let data = '';
      if (image) {
        if (image.size > 1000000 || !['image/png','image/jpeg','image/webp'].includes(image.type)) throw Error('Choose a PNG, JPEG, or WebP under 1 MB.');
        data = 'data:'+image.type+';base64,'+btoa(Array.from(new Uint8Array(await image.arrayBuffer()),byte=>String.fromCharCode(byte)).join(''));
      }
      const result = await desktopAsk({prompt,image:data,history});
      if (!result.text) throw Error(result.error || 'No response.');
      answer = result.text;
    }
    chat.messages.push({role:'assistant',text:answer.slice(0,4000)});
    chat.messages = chat.messages.slice(-24);
    if (chats.includes(chat)) saveChats();
    if (selectedChat === chat.id) {replyText.textContent = '';renderChats();}
  } catch(error) {
    if (selectedChat === chat.id) replyText.textContent = error.message;
  } finally {
    sending = false;
    button.disabled = false;
  }
};

  syncFields();
})();
