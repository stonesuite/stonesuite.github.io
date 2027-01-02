(function(){var s=document.createElement('style');s.textContent="\n:root, [data-apercu=\"habituel\"] {\n  --font: \"Manrope\", \"Inter\", system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\n  --font-titre: var(--font);\n  --theme-polices: \"\";\n  --bg: #FAF8F4;\n  --card: #FFFFFF;\n  --card-2: #F4F1EA;\n  --text: #1F2933;\n  --muted: #4A5560;\n  --line: #E6E1D6;\n  --accent: #7A5714;\n  --accent-ink: #FFFFFF;\n  --accent-soft: #EFEBE3;\n  --up: #17703F;\n  --up-soft: #E1F0E7;\n  --down: #A8321F;\n  --down-soft: #F6E5E1;\n  --shadow: 0 1px 2px rgba(31, 41, 51, .04);\n  --scrim: rgba(31, 41, 51, .38);\n  --warn: #7A5200; --warn-soft: #F5EAD0;\n  --motif-fond: none;\n  --nav-bg: var(--card); --nav-line: var(--line); --nav-ink: var(--muted); --nav-on: var(--accent); --nav-on-fond: var(--accent-soft); --nav-on-fond-bas: transparent; --nav-anneau: var(--card); --nav-marque: var(--text); --nav-marque-accent: var(--accent);\n  --r-card: 16px;\n  --r-sm: 10px;\n  --r-pill: 999px;\n  color-scheme: light;\n}\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme=\"light\"]), :root:not([data-theme=\"light\"]) [data-apercu=\"habituel\"] {\n    --bg: #0B1220; --card: #111C2E; --card-2: #111C2E; --text: #E8ECEF; --muted: #AAB5BE; --line: #2A3A58;\n    --accent: #D8B273; --accent-ink: #14110A; --accent-soft: #393A3C;\n    --up: #4CC38A; --up-soft: #1C3429; --down: #F08A7C; --down-soft: #3A2421;\n    --shadow: none; --scrim: rgba(0, 0, 0, .6); color-scheme: dark;\n    --warn: #E7B863; --warn-soft: #3A2F18;\n    --motif-fond: none;\n    --nav-bg: var(--card-2); --nav-line: #3E4A56; --nav-ink: var(--muted); --nav-on: var(--accent); --nav-on-fond: var(--accent-soft); --nav-on-fond-bas: transparent; --nav-anneau: var(--card); --nav-marque: var(--text); --nav-marque-accent: var(--accent);\n  }\n}\n:root[data-theme=\"dark\"], :root[data-theme=\"dark\"] [data-apercu=\"habituel\"] {\n  --bg: #0B1220; --card: #111C2E; --card-2: #111C2E; --text: #E8ECEF; --muted: #AAB5BE; --line: #2A3A58;\n  --accent: #D8B273; --accent-ink: #14110A; --accent-soft: #393A3C;\n  --up: #4CC38A; --up-soft: #1C3429; --down: #F08A7C; --down-soft: #3A2421;\n  --shadow: none; --scrim: rgba(0, 0, 0, .6); color-scheme: dark;\n  --warn: #E7B863; --warn-soft: #3A2F18;\n  --motif-fond: none;\n  --nav-bg: var(--card-2); --nav-line: #3E4A56; --nav-ink: var(--muted); --nav-on: var(--accent); --nav-on-fond: var(--accent-soft); --nav-on-fond-bas: transparent; --nav-anneau: var(--card); --nav-marque: var(--text); --nav-marque-accent: var(--accent);\n}\n\n\n*, *::before, *::after { box-sizing: border-box; }\nhtml { -webkit-text-size-adjust: 100%; scrollbar-gutter: stable; }\nbody {\n  margin: 0; background-color: var(--bg); background-image: var(--motif-fond); color: var(--text); font-family: var(--font);\n  font-size: 15px; line-height: 1.5; font-variant-numeric: tabular-nums; font-feature-settings: \"tnum\" 1;\n  -webkit-font-smoothing: antialiased;\n}\n:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 6px; }\n@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; } }\n\n\na { color: var(--accent); text-underline-offset: 3px; }\nbutton { font: inherit; color: inherit; }\n.num { white-space: nowrap; }\n.muted { color: var(--muted); }\ndiv.cmp { display: grid; gap: 16px; min-width: 0; }\ndiv.cmp > * { min-width: 0; }\n.cmp .chips { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }\n.cmp .chip { min-height: 44px; height: auto; padding: 4px 6px 4px 12px; gap: 6px; max-width: 100%; white-space: normal; overflow-wrap: anywhere; text-align: left; }\n.cmp .chip[aria-pressed=\"true\"] { background: var(--accent); box-shadow: none; color: var(--accent-ink); font-weight: 700; }\n.cmp .chip[aria-pressed=\"true\"] .cmp-sub { color: var(--accent-ink); }\n.cmp .chip .cmp-sub { display: inline; }\n.cmp button.chip { border: 0; cursor: pointer; padding: 0 12px; }\n.cmp .cmp-x { min-width: 44px; min-height: 44px; border: 0; background: none; color: var(--muted); cursor: pointer; font-size: 18px; }\n.cmp .cmp-add { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }\n.cmp .cmp-add .btn { min-height: 44px; max-width: 100%; white-space: normal; text-align: left; overflow-wrap: anywhere; }\n.cmp svg .grid { stroke: var(--line); stroke-width: 1; }\n.cmp .cmp-dates { display: flex; justify-content: space-between; gap: 8px; margin-top: 4px; }\n.cmp .cmp-dates .xlab { color: var(--muted); font-size: var(--fs-small, 13.5px); font-family: var(--font); }\n.cmp .cmp-l { fill: none; stroke-width: 2; stroke-linejoin: round; }\n.cmp .cmp-l0 { stroke: var(--accent); }\n.cmp .cmp-l1 { stroke: var(--text); stroke-dasharray: 6 3; }\n.cmp .cmp-l2 { stroke: var(--warn); stroke-dasharray: 2 3; }\n.cmp .cmp-l3 { stroke: var(--down); stroke-dasharray: 8 3 2 3; }\n.cmp .cmp-leg { list-style: none; display: flex; gap: 14px; flex-wrap: wrap; margin: 8px 0 0; padding: 0; font-size: 13.5px; }\n.cmp .cmp-leg li { display: inline-flex; align-items: center; gap: 6px; }\n.cmp .cmp-sw { display: inline-block; width: 26px; height: 0; border-top: 3px solid; }\n.cmp .cmp-sw.cmp-l0 { border-color: var(--accent); }\n.cmp .cmp-sw.cmp-l1 { border-color: var(--text); border-top-style: dashed; }\n.cmp .cmp-sw.cmp-l2 { border-color: var(--warn); border-top-style: dotted; }\n.cmp .cmp-sw.cmp-l3 { border-color: var(--down); border-top-style: dashed; }\n.cmp .cmp-dot { stroke: var(--card); stroke-width: 2; }\n.cmp .cmp-dot0 { fill: var(--accent); } .cmp .cmp-dot1 { fill: var(--text); } .cmp .cmp-dot2 { fill: var(--warn); } .cmp .cmp-dot3 { fill: var(--down); }\n.cmp .ctip .cmp-sw { width: 16px; margin-right: 2px; }\n.cmp .cmp-wrap { overflow: auto; position: relative; max-height: 72vh; }\n.cmp .cmp-t thead th { position: sticky; top: 0; z-index: 2; background: var(--card); }\n.cmp .cmp-t th[scope=row] { position: sticky; left: 0; z-index: 1; background: var(--card); }\n.cmp .cmp-t thead th:first-child { left: 0; z-index: 3; }\n.ix-tile .ix-chev, .ix-row .ix-chev { display: inline-block; width: 7px; height: 7px; margin-left: 8px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: rotate(45deg) translateY(-2px); transition: transform .15s; }\n.ix-tile[aria-expanded=\"true\"] .ix-chev, .ix-row[aria-expanded=\"true\"] .ix-chev { transform: rotate(-135deg) translateY(-2px); }\n.cmp .cmp-hint { margin: 0 0 6px; }\n.cmp .cmp-hint[hidden] { display: none; }\n.cmp .cmp-t .cmp-sub { display: block; font-size: 13.5px; color: var(--muted); }\n.cmp .cmp-add .btn .cmp-tk { white-space: nowrap; }\n.cmp .cmp-t { width: 100%; border-collapse: collapse; font-size: 14px; }\n.cmp .cmp-t th, .cmp .cmp-t td { padding: 10px 8px; border-top: 1px solid var(--line); text-align: right; white-space: nowrap; }\n.cmp .cmp-t th[scope=row] { text-align: left; font-weight: 500; color: var(--muted); white-space: normal; }\n.fl { display: grid; gap: 16px; min-width: 0; }\n.fl > * { min-width: 0; }\n.fl-list, .fl-ev { list-style: none; margin: 0; padding: 0; }\n.fl-row { display: grid; gap: 10px; padding: 14px 0; border-top: 1px solid var(--line); }\n.fl-row:first-child { border-top: 0; }\n.fl-s { margin: 4px 0 0; font-size: 14px; }\n.nombre-doute { display: block; margin: 4px 0 0; color: var(--down); font-size: 13px; line-height: 1.4; overflow-wrap: anywhere; }\n.fl-act, .fl-ask { display: flex; gap: 8px; flex-wrap: wrap; }\n.fl-act .btn, .fl-ask .btn, .fl-form .btn { min-height: 44px; }\n.fl-act .btn[data-r-modele] { white-space: normal; max-width: 100%; text-align: left; }\n.fl-act { gap: 12px; }\n.fl-act .btn[data-al-del] { margin-inline-start: auto; }\n.fl-ask p { flex-basis: 100%; margin: 0; font-size: 13.5px; }\n.fl-form { display: grid; gap: 12px; }\n.rules-hit { background: var(--warn-soft); color: var(--text); border-radius: var(--r-sm); padding: 12px 14px; margin: 10px 0; }\n.rules-hit p { margin: 6px 0 0; font-size: 14px; }\n.fl .btn.danger { border-color: var(--down); color: var(--down); }\n.quiet-line { margin: 0; padding: 4px 4px; font-size: 13.5px; line-height: 1.4; color: var(--muted); text-align: center; }\n.load-ind.load-ind { display: flex; align-items: center; gap: 10px; color: var(--text); font-size: 14px; padding: 12px 0; }\n.load-ind.load-ind::before { content: \"\"; flex: none; width: 16px; height: 16px; box-sizing: border-box; border-radius: 50%; border: 2px solid var(--line); border-top-color: var(--accent); animation: stone-tourne .9s linear infinite; }\n.an-scope .adv-status.load-ind:not(:empty) { color: var(--text); font-size: 14px; gap: 10px; }\n@keyframes stone-tourne { to { transform: rotate(360deg); } }\n@media (prefers-reduced-motion: reduce) { .load-ind.load-ind::before { animation: none; border-color: var(--accent); } }\n.fl-alert { grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 4px 8px; }\n.fl-alert .fl-ask { grid-column: 1 / -1; }\n.fl-alert .fl-s { font-size: 13.5px; color: var(--muted); }\n.fl-alert .fl-act { gap: 12px; flex-wrap: nowrap; align-items: center; justify-self: end; }\n.fl-ghost, .fl-trash { min-height: 44px; border: 0; background: none; color: var(--muted); font: inherit; font-size: 13.5px; cursor: pointer; border-radius: var(--r-sm); }\n.fl-ghost { padding: 0 4px; text-decoration: underline; text-underline-offset: 3px; }\n.fl-trash { min-width: 44px; display: inline-flex; align-items: center; justify-content: center; }\n.fl-trash:hover, .fl-ghost:hover { color: var(--text); }\n.fl-trash:disabled, .fl-ghost:disabled { opacity: .5; cursor: default; }\n.fl-form label { display: grid; gap: 6px; font-size: 13.5px; color: var(--muted); }\n.fl-form input, .fl-form select { min-height: 44px; padding: 0 12px; border: 1px solid var(--line); border-radius: var(--r-sm); background: var(--card); color: var(--text); font: inherit; font-size: 16px; max-width: 100%; min-width: 0; }\n.fl-ev li { padding: 8px 0; border-top: 1px solid var(--line); font-size: 14px; }\n.fl-ev li:first-child { border-top: 0; }\n.notes .note-list { list-style: none; margin: 0; padding: 0; }\n.notes .note-item { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; align-items: start; padding: 14px 0; border-top: 1px solid var(--line); }\n.notes .note-item:first-child { border-top: 0; padding-top: 4px; }\n.notes .note-ico { color: var(--accent); font-size: 18px; line-height: 1.4; }\n.notes .note-b { display: grid; gap: 4px; min-width: 0; }\n.notes .note-sub { font-size: 13.5px; color: var(--muted); }\n.notes .note-item .btn { grid-column: 2; justify-self: start; min-height: 44px; margin-top: 6px; }\n.stale-line { margin: 10px 0 0; padding: 0 4px; min-height: 44px; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 0 4px; font-size: 13.5px; line-height: 1.4; color: var(--muted); text-align: center; }\n.stale-line .stale-go { min-height: 44px; min-width: 44px; padding: 0 8px; border: 0; background: none; font: inherit; font-weight: 600; color: var(--muted); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }\n.mail-frame { width: 100%; height: 440px; border: 1px solid var(--line); border-radius: 12px; display: block; margin: 8px 0; }\n.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }\n\n.chg { white-space: nowrap; font-weight: 600; }\n.chg i { font-style: normal; font-size: .72em; margin-right: .3em; position: relative; top: -.08em; }\n.chg.up { color: var(--up); } .chg.down { color: var(--down); } .chg.flat { color: var(--muted); }\n\n.app { min-height: 100vh; }\n.content { padding: 12px 16px 120px; max-width: 1120px; margin: 0 auto; }\n.evitement { position: fixed; top: 8px; left: 8px; z-index: 200; min-height: 44px; padding: 0 16px; border-radius: 10px; border: 2px solid var(--accent); background: var(--card); color: var(--text); font: inherit; font-weight: 700; transform: translateY(-300%); }\n.evitement:focus { transform: none; }\n.maq { display: inline-block; font-size: 13.5px; color: var(--muted); background: var(--card-2); border: 1px solid var(--line); border-radius: var(--r-pill); padding: 3px 10px; margin-bottom: 10px; }\n.pagehead { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 4px 0 18px; min-height: 44px; }\n.pagehead h1 { font-size: 22px; line-height: 1.2; margin: 0; font-weight: 700; letter-spacing: -.01em; }\n.pagehead .eyebrow { display: block; font-size: 13.5px; color: var(--muted); font-weight: 500; margin-bottom: 2px; }\n.pf-sel { position: relative; margin-bottom: 2px; }\n.pf-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; max-width: 100%; padding: 0 12px 0 0; border: 0; background: none; color: var(--muted); font: inherit; font-size: 13.5px; font-weight: 500; cursor: pointer; text-align: left; }\n.pf-btn b { color: var(--text); font-weight: 700; overflow-wrap: anywhere; }\n.pf-btn:focus-visible, .pf-opt:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 6px; }\n.pf-chev { flex: none; width: 7px; height: 7px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: rotate(45deg) translateY(-2px); }\n.pf-btn[aria-expanded=\"true\"] .pf-chev { transform: rotate(-135deg) translateY(-2px); }\n.pf-list { position: absolute; z-index: 60; top: 100%; left: 0; min-width: 220px; max-width: min(86vw, 340px); display: grid; padding: 6px; background: var(--card); border: 1px solid var(--line); border-radius: var(--r-sm); box-shadow: var(--shadow); }\n.pf-opt { min-height: 44px; padding: 0 12px; border: 0; border-radius: 8px; background: none; color: var(--text); font: inherit; font-size: 15px; text-align: left; cursor: pointer; overflow-wrap: anywhere; }\n.pf-opt[aria-selected=\"true\"] { background: var(--accent-soft); font-weight: 700; }\n.pf-opt:hover { background: var(--card-2); }\n.iconbtn { width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--line); background: var(--card); display: inline-grid; place-items: center; cursor: pointer; color: var(--text); flex: none; }\n.iconbtn svg { width: 20px; height: 20px; }\n.iconbtn:hover { background: var(--card-2); }\n\n.side { display: none; }\n.tabbar, .barre-attente { position: fixed; left: 0; right: 0; bottom: 0; z-index: 20; background: var(--nav-bg); border-top: 1px solid var(--nav-line); display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); align-items: end; padding: 6px 2px calc(6px + env(safe-area-inset-bottom)); }\n.tab { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 52px; font-size: 11.5px; letter-spacing: -.01em; font-weight: 600; color: var(--nav-ink); text-decoration: none; background: none; border: 0; cursor: pointer; border-radius: 10px; padding: 4px 0; }\n.tab svg { width: 22px; height: 22px; }\n.tab[aria-current=\"page\"] { color: var(--nav-on); background: var(--nav-on-fond-bas); }\n.tabbar .tab:focus-visible, .barre-attente .tab:focus-visible, .side .tab:focus-visible { outline-color: var(--nav-on); }\n.tab[aria-current=\"page\"] svg { stroke-width: 2.2; }\n.plus { width: 56px; height: 56px; border-radius: 50%; background: var(--accent); color: var(--accent-ink); border: 0; display: grid; place-items: center; margin: -22px auto 0; cursor: pointer; box-shadow: 0 0 0 5px var(--nav-anneau); }\n.plus svg { width: 26px; height: 26px; }\n.plus-wrap { display: flex; flex-direction: column; align-items: center; }\n\n.pagehead h1, .card h2, .sheet h2, .hero .big, .bigdiv, .stat .v, .c-id b, .c-val, .brand { font-family: var(--font-titre); }\n\n.cols { display: flex; flex-direction: column; gap: 16px; }\n.col { display: contents; }\n.card { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-card); box-shadow: var(--shadow); padding: 18px 16px; min-width: 0; }\n.card h2 { font-size: 16px; font-weight: 700; margin: 0 0 4px; letter-spacing: -.005em; }\n.card .sub { color: var(--muted); font-size: 13.5px; margin: 0 0 12px; }\n.card-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; flex-wrap: wrap; }\n.card-head h2 { margin: 0; }\n\n.seg { display: inline-flex; background: var(--card-2); border-radius: var(--r-pill); padding: 3px; gap: 2px; }\n.seg button { border: 0; background: none; cursor: pointer; min-height: 44px; padding: 0 14px; border-radius: var(--r-pill); font-size: 13.5px; font-weight: 600; color: var(--muted); }\n.seg button[aria-pressed=\"true\"] { background: var(--card); color: var(--text); box-shadow: 0 0 0 1px var(--line); }\n.seg-wrap { display: flex; flex-wrap: wrap; border-radius: 22px; }\n.how summary { cursor: pointer; min-height: 44px; display: flex; align-items: center; color: var(--accent); font-size: 13.5px; font-weight: 600; }\n.how summary::after, details[data-me-det] > summary::after { content: \"\"; flex: none; width: 7px; height: 7px; margin-left: 8px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: rotate(45deg) translateY(-2px); transition: transform .15s; }\ndetails[data-me-det] > summary::after { margin-left: auto; }\n.mots { padding: 12px 16px; }\n.mots summary { cursor: pointer; min-height: 44px; display: flex; align-items: center; color: var(--accent); font-size: 14px; font-weight: 600; }\n.mots summary::after { content: \"\"; flex: none; width: 7px; height: 7px; margin-left: auto; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: rotate(45deg) translateY(-2px); }\n.mots[open] > summary::after { transform: rotate(-135deg) translateY(-2px); }\n.aide { margin: 0 0 6px; }\n.aide summary { cursor: pointer; min-height: 44px; display: inline-flex; align-items: center; gap: 8px; color: var(--muted); font-size: 13.5px; font-weight: 600; list-style: none; }\n.aide summary::-webkit-details-marker { display: none; }\n.aide .aide-q { flex: none; width: 22px; height: 22px; border-radius: 50%; border: 1px solid var(--muted); display: grid; place-items: center; font-size: 13.5px; font-weight: 700; color: var(--muted); }\n.aide summary:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 6px; }\n.aide .aide-t { margin: 0 0 6px; color: var(--muted); font-size: 13.5px; line-height: 1.45; overflow-wrap: anywhere; }\n.mots-l { margin: 4px 0 0; display: grid; gap: 10px; }\n.mots-l dt { font-weight: 700; font-size: 14px; }\n.mots-l dd { margin: 2px 0 0; color: var(--muted); font-size: 13.5px; line-height: 1.45; overflow-wrap: anywhere; }\n.how[open] > summary::after, details[data-me-det][open] > summary::after { transform: rotate(-135deg) translateY(-2px); }\n@media (prefers-reduced-motion: reduce) { .how summary::after, details[data-me-det] > summary::after { transition: none; } }\n.btn { white-space: nowrap; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 18px; border-radius: var(--r-pill); font-weight: 700; font-size: 14px; border: 1px solid var(--line); background: var(--card); color: var(--text); cursor: pointer; text-decoration: none; }\n.btn { max-width: 100%; } .btn.danger, .row-actions .btn, .acts .btn { white-space: normal; text-align: center; padding-top: 8px; padding-bottom: 8px; }\n.btn.primary { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }\n.btn.soft { background: var(--accent-soft); color: var(--accent); border-color: transparent; }\n.btn.lien, a.btn.lien { background: none; border-color: transparent; color: var(--muted); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }\n.scrim { position: fixed; inset: 0; background: var(--scrim); z-index: 40; display: none; }\n.scrim.on { display: block; }\n.sheet { position: fixed; left: 0; right: 0; bottom: 0; z-index: 41; background: var(--card); border-radius: 20px 20px 0 0; padding: 20px 16px calc(20px + env(safe-area-inset-bottom)); display: none; }\n.sheet.on { display: block; }\n.sheet h2 { font-size: 17px; margin: 0 0 12px; }\n.sheet .opt { display: flex; width: 100%; gap: 12px; align-items: center; text-align: left; border: 1px solid var(--line); background: var(--card); border-radius: 14px; padding: 12px 14px; min-height: 64px; cursor: pointer; margin-bottom: 10px; }\n.sheet .opt.first { border-color: var(--accent); background: var(--accent-soft); }\n.sheet .opt b { display: block; font-size: 15px; } .sheet .opt small { color: var(--muted); font-size: 13.5px; }\n.toast { position: fixed; left: 50%; bottom: 100px; transform: translateX(-50%); background: var(--text); color: var(--bg); padding: 10px 16px; border-radius: var(--r-pill); font-size: 13.5px; z-index: 50; display: none; max-width: calc(100vw - 32px); text-align: center; }\n.toast.on { display: block; }\n@media (min-width: 900px) {\n  .tabbar, .barre-attente { display: none; }\n  .side { display: flex; flex-direction: column; position: fixed; left: 0; top: 0; bottom: 0; width: 208px; background: var(--nav-bg); border-right: 1px solid var(--nav-line); padding: 24px 14px; gap: 4px; z-index: 10; }\n  .brand { font-weight: 800; font-size: 17px; letter-spacing: -.01em; padding: 0 10px 18px; display: block; }\n  .brand span { color: var(--nav-marque-accent); }\n  .side .brand { color: var(--nav-marque); }\n  .side .tab { flex-direction: row; justify-content: flex-start; gap: 12px; font-size: 14.5px; min-height: 44px; padding: 0 12px; border-radius: 12px; width: 100%; text-align: left; }\n  .side .tab[aria-current=\"page\"] { background: var(--nav-on-fond); }\n  .side .newop { margin-top: 14px; width: 100%; padding: 0 10px; gap: 6px; font-size: 13.5px; }\n  .side .tab[data-stone] svg { margin: 0 -4px; }\n  .side .foot { margin-top: auto; font-size: 13.5px; color: var(--nav-ink); padding: 0 10px; }\n  .content { margin-left: 208px; max-width: none; padding: 24px 40px 56px; }\n  .content-in { max-width: 1040px; margin: 0 auto; }\n  .pagehead h1 { font-size: 26px; }\n  .sheet { left: 50%; right: auto; bottom: auto; top: 50%; transform: translate(-50%, -50%); width: 440px; border-radius: 20px; }\n  .toast { bottom: 32px; }\n}\n.btn:hover { filter: brightness(.97); }\n.link { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; font-size: 14px; }\n\n.hero { padding: 6px 2px 4px; }\n.hero .label { font-size: 14px; color: var(--muted); margin: 0 0 4px; }\n.hero .big { font-size: 44px; line-height: 1.05; font-weight: 800; letter-spacing: -.03em; margin: 0; white-space: nowrap; }\n.hero .gainline { font-size: 17px; margin: 8px 0 0; }\n.hero .asof { font-size: 14px; font-weight: 600; margin: 6px 0 0; }\n.hero .asof-plus { font-size: 13.5px; color: var(--muted); margin: 4px 0 0; }\n.lrow .meta .vieux, .mrow .vieux { font-weight: 600; white-space: nowrap; }\n.hero .split { font-size: 13.5px; color: var(--muted); margin: 6px 0 0; }\n.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; margin-top: 18px; background: var(--card); border: 1px solid var(--line); border-radius: var(--r-card); }\n.stat { padding: 12px 12px; min-width: 0; }\n.stat + .stat { border-left: 1px solid var(--line); }\n.stat .k { font-size: 13.5px; color: var(--muted); display: block; margin-bottom: 2px; }\n.stat .v { font-size: 15px; font-weight: 700; display: block; white-space: nowrap; }\n.stat .s { font-size: 13.5px; display: block; margin-top: 2px; white-space: nowrap; }\n\n.today { display: flex; gap: 8px; flex-wrap: wrap; margin: 6px 0 12px; }\n.pill { display: inline-flex; align-items: center; gap: 6px; min-height: 30px; padding: 0 12px; border-radius: var(--r-pill); font-size: 13.5px; font-weight: 600; background: var(--card-2); }\n.pill.up { background: var(--up-soft); color: var(--up); } .pill.down { background: var(--down-soft); color: var(--down); }\n.effects { list-style: none; margin: 0; padding: 0; font-size: 14px; }\n.effects li { display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; border-top: 1px solid var(--line); }\n\nul.notes { list-style: none; margin: 0; padding: 0; }\nul.notes li { padding: 14px 0; border-top: 1px solid var(--line); display: grid; gap: 8px; }\nul.notes li:first-child { border-top: 0; padding-top: 4px; }\nul.notes .t { font-weight: 600; font-size: 14px; line-height: 1.4; }\nul.notes .d { font-size: 13.5px; color: var(--muted); margin-top: 2px; }\nul.notes .btn { justify-self: start; }\n\n.lines { margin-top: 8px; }\n.lhead { display: none; }\n.lrow { border-top: 1px solid var(--line); }\n.lg { display: grid; grid-template-columns: 1fr auto; grid-template-areas: \"id val\" \"meta meta\" \"perf perf\"; gap: 3px 12px; width: 100%; text-align: left; background: none; border: 0; padding: 12px 0; min-height: 64px; cursor: pointer; align-items: center; }\n.lg:hover { background: var(--card-2); }\n.c-id { grid-area: id; display: flex; align-items: baseline; gap: 8px; min-width: 0; }\n.c-id b { font-size: 15px; font-weight: 800; }\n.c-id span { font-size: 13.5px; color: var(--muted); white-space: normal; min-width: 0; line-height: 1.25; }\n.c-val { grid-area: val; text-align: right; font-weight: 700; font-size: 15px; white-space: nowrap; }\n.meta { grid-area: meta; font-size: 13.5px; color: var(--muted); white-space: nowrap; display: flex; gap: 6px; }\n.perf { grid-area: perf; display: flex; gap: 18px; justify-content: flex-start; font-size: 13.5px; white-space: nowrap; }\n.perf .lab { color: var(--muted); font-weight: 500; margin-right: 3px; }\n.detail { padding: 4px 0 14px; }\n.contrib { grid-column: 1 / -1; display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-size: 13.5px; min-width: 0; }\n.contrib .lab { color: var(--muted); font-weight: 500; }\n.card .sub.contrib-titre { margin: 10px 0 6px; }\n.seg.seg-lignes { display: flex; width: 100%; }\n.seg-lignes button { flex: 1 1 auto; padding: 0 7px; }\n.contrib-somme { margin-top: 10px; border-top: 1px solid var(--line); }\n.contrib-note { margin: 8px 0 0; font-size: 13.5px; }\n.per-choix { display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px; margin: 10px 0 0; font-size: 13.5px; color: var(--muted); }\n.per-choix select { min-height: 44px; font: inherit; font-size: 16px; color: var(--text); background: var(--card-2); border: 1px solid var(--line); border-radius: var(--r-sm); padding: 0 10px; width: 100%; min-width: 0; max-width: 100%; }\n.sum .ecart { display: block; font-size: 13.5px; font-weight: 500; color: var(--muted); text-align: right; }\n.sum .val { text-align: right; flex: none; }\n.sum.per-cmp li { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 12px; }\n.per-cmp .val { display: contents; }\n.per-cmp .ecart { grid-column: 1 / -1; }\n.detail dl { display: grid; grid-template-columns: 1fr auto; gap: 6px 12px; margin: 0 0 8px; background: var(--card-2); border-radius: var(--r-sm); padding: 12px 14px; font-size: 14px; }\n.detail dt { color: var(--muted); } .detail dd { margin: 0; text-align: right; font-weight: 600; }\n\n.sum { margin: 0; padding: 0; list-style: none; }\n.sum li { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-top: 1px solid var(--line); font-size: 15px; }\n.sum li:first-child { border-top: 0; }\n.sum li.total { border-top: 2px solid var(--text); font-weight: 800; font-size: 17px; margin-top: 4px; padding-top: 12px; }\n.sum .op { color: var(--muted); font-weight: 600; margin-right: 8px; }\n\n.chart { width: 100%; position: relative; touch-action: pan-y; }\n.chart svg { display: block; width: 100%; overflow: visible; }\n.lecture { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 14px; min-height: 46px; margin: 12px 0 6px; font-size: 14px; line-height: 1.35; }\n.lecture b { flex: 0 0 100%; font-size: 14px; }\n.lecture span { white-space: nowrap; }\n.lecture .long { white-space: normal; }\n.lecture .cmp-sw { margin-right: 8px; }\n#lectureC { column-gap: 22px; max-width: 560px; }\n.cmp #chartC { max-width: 560px; }\n.cmp #chartC svg path, .cmp #chartC svg line { vector-effect: non-scaling-stroke; }\n.cmp .chip b, .an-scope .rdr-id strong, .an-scope .rvu-id strong, .an-scope .cns-id strong { white-space: nowrap; flex: none; }\n[data-graphe] { touch-action: pan-y; cursor: crosshair; }\n.chart .grid { stroke: var(--line); stroke-width: 1; }\n.chart .ylab, .chart .xlab { fill: var(--muted); font-size: 12.5px; font-weight: 600; font-family: var(--font); }\n.chart .cmp-b100 { position: absolute; left: 0; top: 0; z-index: 1; color: var(--muted); font-size: 12.5px; line-height: 1.2; font-family: var(--font); white-space: nowrap; pointer-events: none; text-shadow: 0 0 3px var(--card), 0 0 3px var(--card), 0 0 3px var(--card); }\n.chart .ylab { paint-order: stroke; stroke: var(--card); stroke-width: 4px; stroke-linejoin: round; }\n.chart .l1 { fill: none; stroke: var(--accent); stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }\n.chart .l2 { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 4; }\n.chart .area { fill: var(--accent-soft); opacity: .6; }\n.chart .cur { stroke: var(--muted); stroke-width: 1; }\n.chart .dot { fill: var(--accent); stroke: var(--card); stroke-width: 2; }\n.chart .dot2 { fill: var(--muted); stroke: var(--card); stroke-width: 2; }\n.chart svg { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }\n.chart:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }\n.chart .ctip { position: absolute; top: 0; left: 0; z-index: 2; display: flex; flex-direction: column; gap: 1px; padding: 6px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--text); font-size: 13.5px; line-height: 1.35; white-space: nowrap; pointer-events: none; }\n.chart .ctip[hidden] { display: none; }\n.legend { display: flex; gap: 16px; font-size: 13.5px; color: var(--muted); margin-top: 6px; flex-wrap: wrap; }\n.legend i { display: inline-block; width: 18px; height: 0; border-top: 2px solid var(--accent); vertical-align: middle; margin-right: 6px; }\n.legend i.d { border-top: 2px dashed var(--muted); }\n.readout { font-size: 13.5px; color: var(--muted); min-height: 20px; margin-top: 6px; }\n\n.bar { height: 10px; border-radius: var(--r-pill); background: var(--card-2); overflow: hidden; margin: 10px 0 8px; border: 1px solid var(--line); }\n.bar > span { display: block; height: 100%; background: var(--accent); border-radius: var(--r-pill); }\n.goal { display: flex; justify-content: space-between; gap: 8px; font-size: 14px; flex-wrap: wrap; }\n.rowlink { display: flex; justify-content: space-between; align-items: center; min-height: 52px; text-decoration: none; color: var(--text); font-weight: 600; background: none; border: 0; width: 100%; cursor: pointer; padding: 0; font-size: 15px; }\n.rowlink span:last-child { color: var(--muted); }\n\n.tkhead .chips { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }\n.chip { display: inline-flex; align-items: center; min-height: 28px; padding: 0 10px; border-radius: var(--r-pill); background: var(--card-2); font-size: 13.5px; font-weight: 600; color: var(--muted); }\n.tkhead .name { font-size: 15px; color: var(--muted); margin: 0 0 6px; }\n.tkhead .price { font-size: 44px; line-height: 1.05; font-weight: 800; letter-spacing: -.03em; margin: 0; white-space: nowrap; }\n.tkhead .chgline { font-size: 17px; margin: 6px 0 0; }\n.tkhead .src { font-size: 13.5px; color: var(--muted); margin: 8px 0 0; }\n.kv { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px 16px; margin: 14px 0 0; }\n.kv div { min-width: 0; } .kv dt { font-size: 13.5px; color: var(--muted); } .kv dd { margin: 0; font-weight: 700; font-size: 15px; }\n.btn svg { width: 18px; height: 18px; flex: none; }\n.actions { margin: 12px 0 4px; display: flex; gap: 10px; flex-wrap: wrap; }\n.actions .btn { flex: 1 1 160px; }\n.scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; margin: 0 -16px; padding: 0 16px; }\ntable { border-collapse: collapse; width: 100%; font-size: 14px; }\nth, td { padding: 10px 8px; text-align: right; border-top: 1px solid var(--line); white-space: nowrap; }\nth { font-size: 13.5px; color: var(--muted); font-weight: 600; border-top: 0; border-bottom: 1px solid var(--line); }\nth:first-child, td:first-child { text-align: left; padding-left: 0; }\ntd:last-child, th:last-child { padding-right: 0; }\n.hist { min-width: 540px; }\n.hist td:first-child, .hist th:first-child { position: sticky; left: 0; background: var(--card); }\n.hist td:first-child { font-weight: 600; }\n.tools { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 12px; }\n.comptes th, .comptes td { padding: 10px 4px; }\n.comptes td:first-child { white-space: normal; min-width: 92px; font-weight: 600; }\n.comptes .u { display: block; font-weight: 500; font-size: 13.5px; color: var(--muted); }\n.ratios { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 16px; margin: 4px 0 0; }\n.ratios dt { font-size: 13.5px; color: var(--muted); } .ratios dd { margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -.01em; }\n.docs { list-style: none; margin: 0; padding: 0; }\n.docs li { border-top: 1px solid var(--line); }\n.docs li:first-child { border-top: 0; }\n.docs button { width: 100%; text-align: left; background: none; border: 0; min-height: 48px; cursor: pointer; display: flex; justify-content: space-between; gap: 12px; align-items: center; font-size: 14px; font-weight: 600; }\n.docs .tag { font-size: 13.5px; color: var(--muted); font-weight: 600; }\n.next { display: grid; grid-template-columns: auto 1fr; gap: 6px 16px; margin: 4px 0 0; font-size: 14px; }\n.next dt { color: var(--muted); } .next dd { margin: 0; text-align: right; font-weight: 700; }\n.note { font-size: 13.5px; color: var(--muted); margin: 10px 0 0; }\n\n.idx { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.idx > div, .idx > button { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-card); padding: 12px 10px; min-width: 0; }\n.ix-tile { font: inherit; color: var(--text); text-align: left; cursor: pointer; }\n.ix-tile[aria-expanded=\"true\"] { border-color: var(--accent); }\n.ix-row { background: none; border: 0; font: inherit; text-align: left; cursor: pointer; width: 100%; }\n.ix-carte { margin-top: 12px; }\n.ix-detail { padding: 4px 0 12px; min-width: 0; }\n.ix-spark { display: block; width: 100%; height: 90px; }\n.ix-titre { margin: 8px 0 4px; font-weight: 700; font-size: 14px; }\n.ix-graphe:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }\n.ix-plot { position: relative; margin-top: 4px; }\n.ix-point { position: absolute; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: var(--accent); border: 2px solid var(--card); pointer-events: none; }\n.ix-dates { display: flex; justify-content: space-between; color: var(--muted); font-size: 12.5px; font-weight: 600; margin-top: 4px; }\n.mini-sens { display: block; font-size: 12px; line-height: 1.3; color: var(--muted); white-space: nowrap; }\n.mini-sens > span { display: block; }\n.idx .k { font-size: 13.5px; color: var(--muted); display: block; font-weight: 600; }\n.idx .v { font-size: 19px; font-weight: 800; letter-spacing: -.01em; display: block; margin: 2px 0; }\n.idx .chg { font-size: 13.5px; }\n.breadth { display: flex; height: 10px; border-radius: var(--r-pill); overflow: hidden; margin: 12px 0 10px; gap: 2px; }\n.breadth span:nth-child(1) { background: var(--up); } .breadth span:nth-child(2) { background: var(--down); } .breadth span:nth-child(3) { background: var(--muted); opacity: .5; }\n.bl { display: flex; gap: 14px; flex-wrap: wrap; align-items: center; font-size: 14px; font-weight: 600; }\n.search { position: relative; margin-bottom: 12px; }\n.search input { width: 100%; min-height: 48px; border: 1px solid var(--line); background: var(--card-2); color: var(--text); border-radius: var(--r-pill); padding: 0 16px 0 44px; font: inherit; font-size: 15px; }\n.search input::placeholder { color: var(--muted); }\n.search svg { position: absolute; left: 15px; top: 14px; width: 20px; height: 20px; color: var(--muted); pointer-events: none; }\n.filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; }\n.filters button { min-height: 44px; padding: 0 14px; border-radius: var(--r-pill); border: 1px solid var(--line); background: var(--card); font-size: 13.5px; font-weight: 600; cursor: pointer; color: var(--muted); }\n.filters button[aria-pressed=\"true\"] { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); }\n.count { font-size: 13.5px; color: var(--muted); margin: 6px 0 2px; }\n.mlist { list-style: none; margin: 0; padding: 0; }\n.mrow { display: grid; grid-template-columns: 1fr 44px; align-items: center; border-top: 1px solid var(--line); }\n.mlink { display: grid; grid-template-columns: minmax(0, 1fr) 64px auto; grid-template-areas: \"id spk cours\" \"sect spk var\"; gap: 2px 12px; padding: 12px 0; min-height: 64px; text-decoration: none; color: var(--text); align-items: center; min-width: 0; }\n.mlink:hover { background: var(--card-2); }\n.m-id { grid-area: id; display: flex; align-items: baseline; gap: 8px; min-width: 0; }\n.m-id b { font-weight: 800; font-size: 15px; } .m-id span { color: var(--muted); font-size: 13.5px; white-space: normal; line-height: 1.25; }\n.m-sect { grid-area: sect; font-size: 13.5px; color: var(--muted); display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }\n.m-cours { grid-area: cours; text-align: right; font-weight: 700; white-space: nowrap; }\n.m-var { grid-area: var; text-align: right; font-size: 13.5px; }\n.tag-pf { font-size: 13.5px; font-weight: 700; color: var(--accent); background: var(--accent-soft); border-radius: var(--r-pill); padding: 1px 8px; }\n.star { width: 44px; height: 44px; border: 0; background: none; cursor: pointer; color: var(--muted); display: grid; place-items: center; }\n.star svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; }\n.star[aria-pressed=\"true\"] { color: var(--accent); } .star[aria-pressed=\"true\"] svg { fill: currentColor; }\n.empty { padding: 28px 0; text-align: center; color: var(--muted); }\n\n\n.verdict { display: grid; gap: 8px; }\n.verdict .v-phrase { margin: 0; font-size: 17px; line-height: 1.4; font-weight: 600; text-wrap: balance; }\n.gauge { position: relative; height: 12px; border-radius: var(--r-pill); background: var(--down-soft); border: 1px solid var(--line); overflow: hidden; }\n.gauge i { display: block; height: 100%; background: var(--up); border-radius: var(--r-pill); }\n.gauge-l { display: flex; justify-content: space-between; gap: 8px; font-size: 13.5px; font-weight: 600; color: var(--muted); }\n.breadth { height: 44px; margin: 0; overflow: visible; border-radius: 0; align-items: center; }\n.breadth button { flex: 1 1 0; min-width: 6px; height: 44px; border: 0; padding: 0; margin: 0; cursor: pointer; font: inherit; background: transparent; display: flex; align-items: center; }\n.breadth button::before { content: \"\"; display: block; width: 100%; height: 10px; border-radius: var(--r-pill); }\n.breadth button:nth-child(1)::before { background: var(--up); } .breadth button:nth-child(2)::before { background: var(--down); } .breadth button:nth-child(3)::before { background: var(--muted); opacity: .5; }\n.breadth button:nth-child(3) { cursor: default; }\n.m-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 0 0 12px; }\n.m-actions .btn { margin: 0; width: 100%; white-space: normal; }\n@media (max-width: 520px) { .m-actions { grid-template-columns: 1fr; } }\n.bl button.chg { border: 0; background: none; cursor: pointer; min-height: 44px; padding: 0 4px; font: inherit; font-weight: 600; color: inherit; text-decoration: underline; text-underline-offset: 3px; }\n.ix-tile .spk, .mlink .spk { display: block; width: 100%; height: 26px; margin-top: 4px; }\n.spk polyline { fill: none; stroke: var(--accent); stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }\n.spk.dn polyline { stroke: var(--down); } .spk.up polyline { stroke: var(--up); }\n.m-spk { display: block; width: 64px; height: 24px; margin-left: auto; }\n.m-spk-cell { text-align: right; justify-self: end; }\n.m-spk polyline { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }\n.m-spk.up polyline { stroke: var(--up); } .m-spk.dn polyline { stroke: var(--down); }\n.m-id span.m-nom { color: var(--text); font-weight: 500; overflow-wrap: anywhere; }\n.m-id { flex-wrap: wrap; row-gap: 0; }\n.skel { display: grid; gap: 10px; margin: 8px 0; }\n.skel i { display: block; height: 14px; border-radius: var(--r-pill); background: linear-gradient(90deg, var(--card-2) 0, var(--line) 50%, var(--card-2) 100%); background-size: 200% 100%; animation: skel 1.4s ease-in-out infinite; }\n.skel i:nth-child(2) { width: 82%; } .skel i:nth-child(3) { width: 64%; }\n@keyframes skel { 0% { background-position: 100% 0; } 100% { background-position: -100% 0; } }\n.scn-small[role=\"status\"]:not(:empty)::after { content: \"\"; display: block; height: 14px; margin-top: 10px; border-radius: var(--r-pill); background: linear-gradient(90deg, var(--card-2) 0, var(--line) 50%, var(--card-2) 100%); background-size: 200% 100%; animation: skel 1.4s ease-in-out infinite; }\n.cmp-bars { display: grid; gap: 14px; margin-top: 8px; }\n.cmp-bars .bar-l { display: grid; gap: 6px; }\n.cmp-bars h3 { margin: 0; font-size: 14.5px; font-weight: 700; }\n.cmp-bars .b-row { display: grid; grid-template-columns: 64px minmax(0, 1fr) auto; gap: 8px; align-items: center; font-size: 14px; }\n.cmp-bars .b-t { font-weight: 700; }\n.cmp-bars .b-track { height: 12px; border-radius: var(--r-pill); background: var(--card-2); overflow: hidden; }\n.cmp-bars .b-fill { display: block; height: 100%; border-radius: var(--r-pill); background: var(--muted); opacity: .55; }\n.cmp-bars .b-fill.neg { background: var(--down); opacity: .7; }\n.cmp-bars .b-row.best .b-fill { background: var(--accent); opacity: 1; }\n.cmp-bars .b-row.best .b-v { font-weight: 800; color: var(--accent); }\n.cmp-bars .b-v { text-align: right; white-space: nowrap; }\n.cmp-bars .b-star { font-size: 13.5px; font-weight: 600; color: var(--accent); }\n.cmp .cmp-t tbody tr:last-child th, .cmp .cmp-t tbody tr:last-child td { border-bottom: 1px solid var(--line); }\n.cmp .cmp-t thead tr th { border-top: 0; }\n.cmp .cmp-t { min-width: 100%; border-bottom: 1px solid var(--line); }\n.cmp .cmp-t .cmp-nom { max-width: 110px; margin-left: auto; white-space: normal; overflow-wrap: anywhere; font-weight: 400; }\n.cmp .chip.on[aria-pressed=\"true\"], .cmp .chip[aria-pressed=\"true\"] .chip-coche { color: var(--accent-ink); }\n@media (min-width: 900px) {\n  .hero .big, .tkhead .price { font-size: 60px; }\n  .hero .gainline, .tkhead .chgline { font-size: 19px; }\n  .stats { max-width: 620px; }\n  .stat .v { font-size: 17px; } .stat .s { font-size: 13.5px; } .stat .k { font-size: 13.5px; }\n  .cols { flex-direction: row; align-items: flex-start; gap: 20px; margin-top: 20px; }\n  .col { display: flex; flex-direction: column; gap: 20px; min-width: 0; }\n  .col.l { flex: 1.8 1 0; } .col.r { flex: 1 1 0; }\n  .card { padding: 22px 24px; }\n  .scroll { margin: 0 -24px; padding: 0 24px; }\n  .lhead, .lg { display: grid; grid-template-columns: minmax(150px, 1.7fr) 48px 56px 104px 78px 84px; grid-template-areas: \"id qte poids val gain jour\"; gap: 0 8px; align-items: center; }\n  .lhead { font-size: 13.5px; color: var(--muted); font-weight: 600; padding: 4px 0 8px; text-align: right; }\n  .lhead span:first-child { text-align: left; }\n  .meta, .perf { display: contents; }\n  .meta .q, .meta .p, .perf .g, .perf .j { text-align: right; font-size: 14px; color: var(--text); }\n  .meta .q { grid-area: qte; } .meta .p { grid-area: poids; color: var(--muted); } .perf .g { grid-area: gain; } .perf .j { grid-area: jour; }\n  .perf .lab, .meta .sep, .meta .tt { display: none; }\n  .c-id { flex-direction: column; gap: 0; align-items: flex-start; overflow: hidden; } .c-id span { max-width: 100%; }\n  .lg { padding: 0; min-height: 56px; }\n  .contrib { justify-content: flex-end; padding: 0 0 8px; }\n  .detail dl { grid-template-columns: 1fr auto 1fr auto; }\n  .kv { grid-template-columns: repeat(4, 1fr); }\n  .col.r .kv { grid-template-columns: 1fr 1fr; }\n  .idx > div, .idx > button { padding: 16px; } .idx .v { font-size: 24px; } .idx .chg { font-size: 14px; }\n  .mlink { grid-template-columns: minmax(0, 1.5fr) 80px 130px 120px; grid-template-areas: \"id spk cours var\" \"sect spk cours var\"; }\n  .m-var { font-size: 14.5px; }\n}\n@media (min-width: 900px) and (max-width: 1179px) {\n  .cols { flex-direction: column; align-items: stretch; }\n  .col.l, .col.r { flex: none; width: 100%; }\n  .col.r .kv { grid-template-columns: repeat(4, 1fr); }\n}\n@media (max-width: 380px) {\n  .hero .big, .tkhead .price { font-size: 40px; }\n  .hero .big { font-size: clamp(30px, 11.2vw, 40px); }\n}\n\n@media (max-width: 400px) { .stat { padding: 12px 8px; } .stat .v { font-size: 14.5px; letter-spacing: -.02em; } .stat .s { font-size: 13.5px; } }\n.tkh { padding: 6px 2px 4px; }\n.tkh .name { font-size: 15px; color: var(--muted); margin: 0 0 6px; }\n.tkh .price { font-size: 44px; line-height: 1.05; font-weight: 800; letter-spacing: -.03em; margin: 0; white-space: nowrap; }\n.tkh .chgline { font-size: 17px; margin: 6px 0 0; }\n.tkh .src { font-size: 13.5px; color: var(--muted); margin: 8px 0 0; }\n.bigdiv { font-size: 30px; line-height: 1.1; font-weight: 800; letter-spacing: -.02em; margin: 2px 0 4px; white-space: nowrap; }\n.sess { width: 100%; border-collapse: collapse; font-size: 14px; }\n.sess th { font-size: 13.5px; color: var(--muted); font-weight: 600; text-align: right; padding: 4px 0 8px; }\n.sess td { text-align: right; padding: 10px 0; border-top: 1px solid var(--line); min-height: 44px; }\n.sess th:first-child, .sess td:first-child { text-align: left; }\n.sess .x { display: none; }\n.cmp { width: 100%; border-collapse: collapse; font-size: 14px; }\n.cmp th { font-size: 13.5px; color: var(--muted); font-weight: 600; text-align: right; padding: 4px 0 8px; }\n.cmp td { text-align: right; padding: 10px 0; border-top: 1px solid var(--line); }\n.cmp th:first-child, .cmp td:first-child { text-align: left; font-weight: 700; }\n.cmp .x { display: none; }\ntable.cmp th + th, table.cmp td + td { padding-left: 10px; }\n.sous { font-size: 14px; margin: 18px 0 4px; }\n.doclist li.verdict { padding: 2px 0; }\n.cles { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 0; }\n.cle { background: var(--card-2); border-radius: var(--r-sm); padding: 10px 12px; min-width: 0; }\n.cle dt { font-size: 13.5px; color: var(--muted); font-weight: 600; }\n.cle dd { margin: 4px 0 0; font-size: 20px; line-height: 1.2; font-weight: 800; letter-spacing: -.01em; }\n.cle dd.vide { font-size: 13.5px; font-weight: 600; color: var(--muted); white-space: normal; }\n.cle small { display: block; margin-top: 3px; font-size: 13.5px; line-height: 1.35; color: var(--muted); }\ntable.comptes-t th { vertical-align: bottom; line-height: 1.25; white-space: normal; }\ntable.comptes-t td { white-space: nowrap; }\n@media (max-width: 400px) { table.comptes-t { display: block; max-width: 100%; overflow-x: auto; } }\n.dnotes { list-style: none; margin: 8px 0 0; padding: 0; }\n.dnotes li { font-size: 13.5px; line-height: 1.4; color: var(--muted); padding: 2px 0; }\n.docs { list-style: none; margin: 0; padding: 0; }\n.docs li { border-top: 1px solid var(--line); }\n.docs a, .docs li > .di { display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 8px 0; color: var(--text); text-decoration: none; }\n.docs li > .di, .docs .di { flex-direction: column; align-items: flex-start; justify-content: center; gap: 2px; }\n.docs a .di { display: flex; flex: 1; min-width: 0; padding: 0; min-height: 0; }\n.docs .dt { font-size: 14px; font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; }\n.docs .dm { font-size: 13.5px; color: var(--muted); }\n.docs .dm b { color: var(--text); font-weight: 600; }\n.docs .dx { color: var(--accent); font-size: 16px; font-weight: 800; }\n.docs a:hover .dt { text-decoration: underline; }\n.docs-plus, .btn.retour { min-height: 44px; width: 100%; justify-content: center; }\n.docs-plus { margin-top: 4px; }\n.doclist { list-style: none; margin: 0; padding: 0; }\n.doclist li { padding: 10px 0; border-top: 1px solid var(--line); }\n.doclist li:first-child { border-top: 0; }\n.doclist a { font-weight: 600; font-size: 14px; display: inline-flex; align-items: center; min-height: 44px; }\n.doclist small { display: block; color: var(--muted); font-size: 13.5px; }\n.facts { display: grid; grid-template-columns: minmax(min(9.5rem, 50%), 1fr) auto; gap: 8px 12px; margin: 0; font-size: 0.875rem; }\n.facts dt { color: var(--muted); min-width: 0; overflow-wrap: anywhere; } .facts dd { margin: 0; text-align: right; font-weight: 600; min-width: 0; white-space: normal; overflow-wrap: anywhere; }\n.note { color: var(--muted); font-size: 13.5px; margin: 10px 0 0; }\n.actions { display: flex; gap: 10px; flex-wrap: wrap; }\n.periods { margin-bottom: 8px; }\n@media (min-width: 900px) {\n  .sess .x, .cmp .x { display: table-cell; }\n  .tkh .price { font-size: 60px; }\n  .bigdiv { font-size: 36px; }\n}\n@media (max-width: 380px) { .tkh .price { font-size: 40px; } }\n.stub h2 { margin-bottom: 6px; }\n.stub p { margin: 0; color: var(--muted); }\n.banner { display: flex; align-items: center; gap: 10px; background: var(--accent-soft); color: var(--text); border: 1px solid var(--line); border-radius: var(--r-sm); padding: 10px 14px; margin-bottom: 14px; font-size: 14px; }\n.banner b { color: var(--accent); white-space: nowrap; }\n.banner .scope { display: block; margin-top: 4px; }\n.banner .scope b { color: var(--text); white-space: normal; overflow-wrap: anywhere; }\n.sheet .opt > span:first-child { flex: none; width: 24px; text-align: center; font-size: 20px; line-height: 1; color: var(--accent); }\n.state { display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }\n.state h2 { margin: 0; }\n.state p { margin: 0; color: var(--muted); }\n.creation label { display: grid; gap: 6px; width: 100%; font-size: 13.5px; color: var(--muted); }\n.creation input { min-height: 44px; width: 100%; padding: 0 12px; border: 1px solid var(--line); border-radius: var(--r-sm); background: var(--card); color: var(--text); font: inherit; font-size: 16px; }\n.creation .pick { align-self: stretch; color: var(--text); position: relative; display: flex; justify-content: center; align-items: center; min-height: 56px; cursor: pointer; border: 1px solid var(--accent); background: var(--accent-soft); border-radius: 14px; font-weight: 700; font-size: 16px; margin: 12px 0 0; }\n.creation .pick input { position: absolute; inset: 0; width: 100%; height: 100%; min-height: 0; padding: 0; border: 0; opacity: 0; cursor: pointer; }\n.creation .pick:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }\n.creation .pick.busy { opacity: .6; cursor: default; }\n.creation .linkbtn { align-self: center; min-height: 44px; padding: 0 12px; border: 0; background: none; color: var(--muted); font: inherit; font-size: 14px; text-decoration: underline; cursor: pointer; }\n.creation .linkbtn:disabled { opacity: .6; cursor: default; }\n.skel { display: grid; gap: 14px; }\n.skel i { display: block; border-radius: var(--r-sm); background: var(--card-2); border: 1px solid var(--line); height: 18px; animation: pulse 1.4s ease-in-out infinite; }\n.skel i.big { height: 48px; width: 70%; } .skel i.card-sk { height: 120px; border-radius: var(--r-card); }\n@keyframes pulse { 50% { opacity: .55; } }\n.tab[hidden], .side .tab[hidden], .plus-wrap[hidden], .newop[hidden] { display: none; }\n.tabbar.reader { grid-template-columns: repeat(4, minmax(0, 1fr)); }\n.ouv { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; padding: 22px 0 14px; }\n.ouv-mascotte { width: 56px; height: 56px; display: block; }\n.ouv-mascotte[data-anim] { transform-origin: 50% 90%; will-change: transform; }\n.ouv-mascotte[data-anim=\"flotte\"], .ouv-mascotte[data-anim=\"rebond\"] { animation: ouv-flotte var(--anim-duree, 4s) ease-in-out infinite; }\n.ouv-mascotte[data-anim=\"rebond\"] { animation: ouv-saut .9s cubic-bezier(.3, 1.6, .5, 1) 1, ouv-flotte var(--anim-duree, 4s) ease-in-out .9s infinite; }\n.ouv-mascotte[data-anim][data-rebond=\"1\"]:not([data-anim=\"rebond\"]) { animation: ouv-saut .9s cubic-bezier(.3, 1.6, .5, 1) 1, ouv-flotte var(--anim-duree, 4s) ease-in-out .9s infinite; }\n@keyframes ouv-flotte { 0%, 100% { transform: translateY(0) rotate(calc(var(--anim-incl, 3deg) * -1)); } 50% { transform: translateY(calc(var(--anim-amp, 8px) * -1)) rotate(var(--anim-incl, 3deg)); } }\n@keyframes ouv-saut { 0% { transform: translateY(24px) scale(.92, 1.06); opacity: 0; } 55% { transform: translateY(-14px) scale(1.04, .97); opacity: 1; } 100% { transform: translateY(0) scale(1); opacity: 1; } }\n@media (prefers-reduced-motion: reduce) { .ouv-mascotte[data-anim] { animation: none !important; will-change: auto; } }\n.ouv-nom { margin: 6px 0 0; font-size: 36px; line-height: 1.05; font-weight: 700; letter-spacing: -.01em; color: var(--text); }\n.ouv-mot { line-height: 0; margin: 6px 0 2px; }\n.ouv-mot img { width: min(var(--ouv-mot-l, 240px), 72vw); height: auto; max-width: 100%; display: block; }\n.ouv-mot .ouv-mot-sombre { display: none; }\n:root[data-theme=\"dark\"] .ouv-mot .ouv-mot-clair { display: none; }\n:root[data-theme=\"dark\"] .ouv-mot .ouv-mot-sombre { display: block; }\n@media (prefers-color-scheme: dark) { :root:not([data-theme=\"light\"]) .ouv-mot .ouv-mot-clair { display: none; } :root:not([data-theme=\"light\"]) .ouv-mot .ouv-mot-sombre { display: block; } }\n.ouv-produit { margin: 0; font-size: 13px; font-weight: 700; letter-spacing: .34em; text-transform: uppercase; color: var(--accent); padding-left: .34em; }\n.ouv-accroche { margin: 2px 0 0; font-size: 14px; color: var(--muted); }\n.ouv-histoire { margin: 8px 0 0; max-width: 32ch; font-size: 14.5px; line-height: 1.45; color: var(--text); }\n.ouv-pastille { margin: 8px 0 0; padding: 3px 12px; border: 1px solid var(--accent); border-radius: 999px; font-size: 12px; font-weight: 700; letter-spacing: .06em; color: var(--accent); }\n.ouv-bouton { margin-top: 12px; min-height: 48px; min-width: 200px; }\n.fab { position: fixed; right: 16px; bottom: calc(16px + env(safe-area-inset-bottom)); z-index: 19; width: 56px; height: 56px; border-radius: 50%; background: var(--accent); color: var(--accent-ink); display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow); border: 1px solid var(--line); cursor: pointer; }\n.fab svg { width: 26px; height: 26px; } .fab.locked { opacity: .5; }\n.app:not(.barre-coque) .fab { bottom: calc(72px + env(safe-area-inset-bottom)); }\n@media (min-width: 900px) { .app:not(.barre-coque) .fab { display: none; } }\n.app.barre-coque .content { padding-bottom: 92px; }\n@media (min-width: 900px) { .app.barre-coque .content { margin-left: auto; margin-right: auto; max-width: 1120px; } }\n.tab[data-stone] svg { width: 30px; height: 30px; color: var(--accent); }\n.barre-attente button:disabled { opacity: .5; cursor: default; }\n.tabbar .tab, .barre-attente .tab { font-size: 10.5px; letter-spacing: -.01em; min-width: 0; padding-inline: 0; } .tabbar .tab span, .barre-attente .tab span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n@media (max-width: 350px) { .tabbar, .barre-attente { grid-template-columns: repeat(5, minmax(0, 1fr)); } .tabbar .tab, .barre-attente .tab { font-size: 9px; letter-spacing: -.03em; } }\n.content-in { min-width: 0; }\n.screen { display: contents; }\n.stat .s { white-space: normal; overflow-wrap: anywhere; }\n.btn svg { flex: none; }\n.btn:hover { filter: brightness(.97); }\n.link { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; font-size: 14px; }\n.periods { display: flex; flex-wrap: wrap; max-width: 100%; border-radius: var(--r-sm); }\n.periods button { padding: 0 12px; }\n.fnav { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }\n.fnav .fnavb { min-height: 44px; padding: 0 12px; }\n.fnav .fnavs { flex: 1 1 160px; margin: 0; min-width: 0; }\n.fnav .fres { flex-basis: 100%; list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }\n.fnav .fres[hidden] { display: none; }\n.fnav .fresb { width: 100%; min-height: 44px; justify-content: flex-start; text-align: left; }\n@media (max-width: 520px) { .fnav { justify-content: space-between; } .fnav .fnavs { flex-basis: 100%; order: 3; } .fnav .fres { order: 4; } }\n.vbtn { display: flex; width: 100%; min-height: 44px; align-items: center; justify-content: space-between; gap: 8px; background: none; border: 0; color: inherit; font: inherit; text-align: left; padding: 6px 0; cursor: pointer; }\n.vbtn:focus-visible { outline: 2px solid var(--accent, currentColor); outline-offset: 2px; }\n.vmore { color: var(--muted); font-weight: 700; }\n.why { padding: 0 0 10px; }\n.why p { margin: 4px 0; }\n.rank { margin-top: 8px; overflow-x: auto; }\n.rank tr.me td { font-weight: 700; background: var(--card-2); }\n.rank .sortb { min-height: 44px; font-weight: 700; padding: 0; }\n.periods button.short { color: var(--muted); font-style: italic; }\n.repbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 12px 0 4px; }\n.replist { list-style: none; margin: 6px 0 0; padding: 0; display: grid; grid-template-columns: 1fr; gap: 0; }\n.replist li { display: flex; align-items: center; justify-content: space-between; min-height: 44px; border-top: 1px solid var(--line); }\n.repck { display: flex; align-items: center; gap: 10px; min-height: 44px; flex: 1; cursor: pointer; font-size: 14px; font-weight: 600; }\n.repck input { width: 22px; height: 22px; accent-color: var(--accent); margin: 0; }\n.gloss { width: 44px; height: 44px; border: 0; background: none; cursor: pointer; color: var(--muted); font: inherit; font-weight: 800; font-size: 14px; }\n.gloss[aria-expanded=\"true\"] { color: var(--accent); }\n.replist li.gl-row { display: block; min-height: 0; border-top: 0; }\n.gnote { background: var(--card-2); border-radius: var(--r-sm); padding: 10px 12px; margin: 6px 0 0; font-size: 13.5px; line-height: 1.4; }\n.reading { margin: 10px 0 0; font-size: 15px; line-height: 1.45; font-weight: 600; }\n.repfacts { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--line); }\n.chart .lv { stroke: var(--muted); stroke-width: 1; stroke-dasharray: 5 4; }\n.chart .lv.up { stroke: var(--up); } .chart .lv.down { stroke: var(--down); }\n.chart .lv.y52 { stroke-dasharray: 2 4; } .chart .lv.ytd { stroke: var(--accent); stroke-dasharray: 7 3 1 3; } .chart .lv.fib { stroke-dasharray: 1 4; } .chart .lv.pru { stroke: var(--text); stroke-dasharray: 6 3; }\n.chart .lvl { fill: var(--muted); font-size: 12.5px; font-family: var(--font); paint-order: stroke; stroke: var(--card); stroke-width: 3px; }\n.chart .ov20 { fill: none; stroke: var(--text); stroke-width: 1.2; opacity: .75; } .chart .ov50 { fill: none; stroke: var(--muted); stroke-width: 2.2; }\n.chart .bol { fill: none; stroke: var(--accent); stroke-width: 1.2; stroke-dasharray: 4 3; opacity: .85; }\n.chart .mk { stroke: var(--card); stroke-width: 2; } .chart .mk.buy { fill: var(--up); } .chart .mk.sell { fill: var(--down); }\n.chart .vb { fill: var(--muted); opacity: .45; }\n.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }\n.pagehead-act { display: flex; gap: 8px; align-items: center; align-self: flex-start; flex: none; }\n@media (max-width: 420px) { .pagehead-act { gap: 4px; } }\n.blogbtn { position: relative; text-decoration: none; }\n.blog-point { position: absolute; top: 6px; right: 6px; width: 11px; height: 11px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 2px var(--card); }\n.chx-racine { position: fixed; inset: 0; z-index: 80; }\n.chx-voile { position: absolute; inset: 0; background: var(--scrim); opacity: 0; transition: opacity .2s; }\n.chx-feuille { position: absolute; left: 0; right: 0; bottom: 0; max-height: 88vh; max-height: 88dvh; display: flex; flex-direction: column; background: var(--card); color: var(--text); border: 1px solid var(--line); border-bottom: 0; border-radius: 20px 20px 0 0; padding-bottom: env(safe-area-inset-bottom); transform: translateY(100%); transition: transform .22s ease; }\n.chx-racine.on .chx-voile { opacity: 1; }\n.chx-racine.on .chx-feuille { transform: none; }\n@media (prefers-reduced-motion: reduce) { .chx-voile, .chx-feuille { transition: none; } }\n@media (min-width: 768px) { .chx-feuille { left: calc(50% - 240px); right: auto; width: 480px; } }\n.chx-tete { padding: 8px 16px 0; touch-action: none; }\n.chx-poignee { display: block; width: 40px; height: 4px; border-radius: 2px; background: var(--muted); opacity: .5; margin: 0 auto 6px; }\n.chx-ligne { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; }\n.chx-ligne h2 { margin: 0; font-size: 17px; font-family: var(--font-titre); }\n.chx-x { min-height: 44px; min-width: 44px; padding: 0 8px; border: 0; background: none; color: var(--muted); font: inherit; font-size: 13.5px; cursor: pointer; border-radius: var(--r-sm); }\n.chx-rech { display: flex; align-items: center; gap: 8px; margin: 4px 16px 8px; padding: 0 12px; min-height: 48px; border: 1px solid var(--line); border-radius: var(--r-sm); background: var(--card-2); }\n.chx-rech svg { width: 18px; height: 18px; color: var(--muted); flex: none; }\n.chx-rech input { flex: 1; min-width: 0; min-height: 44px; border: 0; background: none; color: var(--text); font: inherit; font-size: 16px; outline: none; }\n.chx-rech:focus-within { outline: 2px solid var(--accent); outline-offset: 1px; }\n.chx-liste { overflow-y: auto; overscroll-behavior: contain; padding: 0 8px 16px; }\n.chx-gt { display: flex; align-items: center; gap: 8px; padding: 12px 8px 6px; font-size: 13.5px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--muted); }\n.chx-drap { flex: none; width: 20px; height: 14px; display: block; color: var(--text); }\n.chx-opt { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 4px 8px; border-radius: 12px; cursor: pointer; }\n.chx-opt.on { background: var(--accent-soft); }\n.chx-opt.act { outline: 2px solid var(--accent); outline-offset: -2px; }\n.chx-code { display: inline-block; flex: none; min-width: 56px; padding: 4px 10px; border-radius: var(--r-pill); background: var(--accent); color: var(--accent-ink); font-weight: 800; font-size: 13.5px; letter-spacing: .04em; text-align: center; }\n.chx-nom { flex: 1; min-width: 0; overflow-wrap: anywhere; font-size: 15px; }\n.chx-coche { flex: none; display: inline-flex; color: var(--accent); }\n.chx-coche svg { width: 20px; height: 20px; }\n.chx-vide { margin: 0; padding: 24px 8px; text-align: center; color: var(--muted); }\n.chx-champ { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--line); border-radius: var(--r-sm); background: var(--card); color: var(--text); font: inherit; font-size: 16px; text-align: left; cursor: pointer; }\n.chx-champ .chx-code { min-width: 0; }\n.chx-inv { color: var(--muted); }\n.chx-chev { margin-left: auto; display: inline-flex; color: var(--muted); }\n.chx-chev svg { width: 18px; height: 18px; }\n.chx-champ:focus-visible, .chx-x:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n.fl-onglets { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; padding: 4px; margin: 0 0 12px; background: var(--card-2); border-radius: var(--r-card); }\n.fl-onglet { display: grid; justify-items: center; align-content: center; min-height: 56px; min-width: 0; padding: 6px 2px; border: 0; border-radius: var(--r-sm); background: none; color: var(--muted); font: inherit; font-size: 13.5px; font-weight: 600; letter-spacing: -.01em; cursor: pointer; }\n.fl-onglet .fl-n { font-size: 18px; line-height: 1.2; color: inherit; }\n.fl-onglet[aria-selected=\"true\"] { background: var(--accent); color: var(--accent-ink); font-weight: 700; }\n.fl-onglet:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n.fl-panneau { display: grid; gap: 12px; min-width: 0; }\n.fl-compacte .fl-alert { grid-template-columns: minmax(0, 1fr) 52px; gap: 0 4px; padding: 4px 0; align-items: center; border-radius: var(--r-sm); }\n.fl-alert.ouverte { background: var(--card-2); }\n.fl-ligne { display: flex; align-items: center; gap: 10px; width: 100%; min-width: 0; min-height: 56px; padding: 6px 4px; border: 0; background: none; color: var(--text); font: inherit; text-align: left; cursor: pointer; border-radius: var(--r-sm); }\n.fl-ligne:focus-visible, .fl-inter:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n.fl-ligne .chx-code { margin: 0; }\n.fl-txt { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 6px; min-width: 0; flex: 1; }\n.fl-txt .fl-s { margin: 0; font-size: 15px; font-weight: 700; color: var(--text); overflow-wrap: anywhere; }\n.fl-sens { font-size: 13.5px; font-weight: 700; }\n.fl-sub { flex-basis: 100%; font-size: 13.5px; color: var(--muted); overflow-wrap: anywhere; }\n.fl-sub .note { display: block; margin: 0; }\n.fl-txt { flex-wrap: nowrap; flex-direction: row; flex-wrap: wrap; }\n.fl-inter { width: 52px; min-height: 44px; border: 0; background: none; display: grid; place-items: center; cursor: pointer; }\n.fl-inter span { position: relative; width: 44px; height: 26px; border-radius: 13px; border: 2px solid var(--muted); background: var(--card-2); }\n.fl-inter span::after { content: \"\"; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: var(--muted); }\n.fl-inter[aria-checked=\"true\"] span { background: var(--accent); border-color: var(--accent); }\n.fl-inter[aria-checked=\"true\"] span::after { transform: translateX(18px); background: var(--accent-ink); }\n.fl-inter:disabled { opacity: .5; cursor: default; }\n.fl-detail { grid-column: 1 / -1; display: grid; gap: 8px; padding: 2px 4px 10px; }\n.fl-detail .fl-act { gap: 12px; }\n.fl-trash-mot { gap: 6px; padding: 0 8px; color: var(--down); }\n.fl-detail .fl-act .fl-trash-mot { margin-inline-start: auto; }\n.fl-nouvelle { width: 100%; }\n.fl-cal { grid-template-columns: 56px minmax(0, 1fr); align-items: start; gap: 12px; }\n.fl-date { display: grid; justify-items: center; align-content: center; min-height: 56px; padding: 4px 0; border-radius: var(--r-sm); background: var(--accent-soft); color: var(--text); }\n.fl-cal-passe .fl-date { background: var(--card-2); color: var(--muted); }\n.fl-cal-passe .fl-t, .fl-cal-passe .fl-s { color: var(--muted); }\n.fl-sous { margin: 14px 0 6px; font-size: 15px; color: var(--muted); }\n.fl-date b { font-size: 19px; line-height: 1.1; }\n.fl-date span { font-size: 13.5px; }\n.pastilles { display: flex; gap: 8px; flex-wrap: wrap; margin: 0 0 14px; }\n.pastille { min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--line); background: var(--card); color: var(--ink); font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; }\n.pastille[aria-current=\"page\"] { background: var(--nav-on-fond); color: var(--nav-on); border-color: var(--nav-on); }\n.pastille:focus-visible { outline: 2px solid var(--nav-on); outline-offset: 2px; }\n\n\nul.replist[data-k=\"rep-liste\"] { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 14px; animation: repOuvre .16s ease-out; }\nul.replist[data-k=\"rep-liste\"] li.gl-row { grid-column: 1 / -1; }\n@keyframes repOuvre { from { opacity: 0; } to { opacity: 1; } }\n@media (prefers-reduced-motion: reduce) { ul.replist[data-k=\"rep-liste\"] { animation: none; } }\n.vbtn .vmore { color: var(--muted); }\n.facts.repfacts { grid-template-columns: minmax(min(9.5rem, 54%), 1fr) auto; }\n\n\n.v2 { min-width: 0; max-width: 720px; margin: 0 auto; }\n.v2 button { font-family: inherit; }\n.v2 svg { fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }\n.v2 .up { color: var(--up); } .v2 .down { color: var(--down); }\n.v2-outils { margin: 0 auto 4px; max-width: 720px; }\n.v2-haut { display: flex; justify-content: space-between; align-items: center; gap: 10px; min-height: 44px; }\n.v2-haut > .btn { flex: none; padding: 0 16px 0 12px; gap: 5px; }\n.v2-pfb { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; max-width: 100%; padding: 0; border: 0; background: none; color: var(--text); font-size: 17px; font-weight: 700; cursor: pointer; text-align: left; overflow-wrap: anywhere; }\n.v2-pfb svg { width: 20px; height: 20px; flex: none; }\nspan.v2-pfb { cursor: default; }\n.v2 .pf-sel { min-width: 0; }\n.v2 .btn.locked { opacity: .5; }\n.v2-retour { display: grid; grid-template-columns: 44px 1fr 44px; align-items: center; gap: 8px; margin: 0 0 8px; }\n.v2-retour h2 { margin: 0; text-align: center; font-size: 18px; font-weight: 700; font-family: var(--font-titre); }\n.v2-h { padding: 6px 0 8px; }\n.v2-h .label { font-size: 14px; color: var(--muted); margin: 0 0 2px; }\n.v2-h .big { font-size: clamp(30px, 11vw, 40px); line-height: 1.1; font-weight: 800; letter-spacing: -.03em; margin: 0; font-family: var(--font-titre); display: flex; flex-wrap: wrap; align-items: center; gap: 0 6px; }\n.v2-oeil { flex: none; width: 44px; height: 44px; border: 0; background: none; color: var(--muted); cursor: pointer; display: grid; place-items: center; }\n.v2-oeil svg { width: 24px; height: 24px; }\n.v2-gain { display: flex; flex-wrap: wrap; align-items: center; gap: 0 6px; margin: 2px 0 0; font-size: 17px; min-height: 44px; padding: 0; border: 0; background: none; color: var(--text); cursor: pointer; text-align: left; }\nspan.v2-gain { cursor: default; }\n.v2-gain .v2-fin { font-size: 14.5px; color: var(--muted); }\n.v2-gain i { font-style: normal; font-size: .72em; }\n.v2-l2 { margin: 0; font-size: 13.5px; color: var(--muted); }\n.v2-l2 b { color: var(--text); }\n.v2-note { font-size: 12.5px; color: var(--muted); margin: 6px 0 0; }\n.v2-ch { width: 18px; height: 18px; flex: none; color: var(--muted); }\n.v2 .v2-ch { stroke: currentColor; }\n.v2-bleed { margin: 0 -16px; }\n.v2-gr { touch-action: pan-y; min-height: 236px; outline-offset: -2px; }\n.v2-gr svg { display: block; width: 100%; stroke: none; stroke-width: 1; }\n.v2-gr text { font: 500 11.5px var(--font); fill: var(--muted); }\n.v2-gr [hidden] { display: none; }\n.v2-bm { touch-action: pan-y; cursor: pointer; outline-offset: -2px; }\n.v2 .v2-bm svg { display: block; width: 100%; stroke: none; overflow: visible; }\n.v2-bm text { font-family: var(--font); font-weight: 600; fill: var(--muted); }\n.v2-bm text.v2-bm-axe { font-weight: 500; }\n.v2-bm text.v2-bm-lu { font-weight: 800; fill: var(--text); }\n.v2-bm path { fill: var(--up); opacity: .42; } .v2-bm path.v2-bm-bas { fill: var(--down); }\n@supports (color: color-mix(in srgb, currentColor, transparent)) { .v2-bm path { opacity: 1; fill: color-mix(in srgb, var(--up) 42%, var(--bg)); } .v2-bm path.v2-bm-bas { fill: color-mix(in srgb, var(--down) 42%, var(--bg)); } }\n.v2-bm path.v2-bm-lu, .v2-bm.v2-bm-tous path { opacity: 1; fill: var(--up); } .v2-bm path.v2-bm-bas.v2-bm-lu, .v2-bm.v2-bm-tous path.v2-bm-bas { fill: var(--down); }\n.v2-dt { display: flex; justify-content: space-between; padding: 2px 46px 8px 16px; font-size: 12px; color: var(--muted); }\n.v2-dt.v2-jours { display: block; position: relative; height: 18px; padding: 0; margin: 2px 0 8px; }\n.v2-dt.v2-jours span { position: absolute; top: 0; white-space: nowrap; }\n.v2-face { margin: 4px 0 2px; font-size: 13.5px; font-weight: 700; }\n.v2-leg { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 20px; font-size: 14px; color: var(--muted); margin: 0 0 8px; }\n.v2-leg b { color: var(--text); margin-left: 4px; }\n.v2-leg i { display: inline-block; width: 14px; height: 4px; border-radius: 3px; margin-right: 6px; vertical-align: middle; background: var(--muted); }\n.v2-i { margin-left: auto; width: 44px; height: 44px; border: 0; background: none; cursor: pointer; display: grid; place-items: center; padding: 0; }\n.v2-i span { width: 26px; height: 26px; border-radius: 50%; border: 1.5px solid var(--line); background: var(--card); color: var(--muted); font-weight: 700; font-size: 13px; display: grid; place-items: center; }\n.v2-seg { display: flex; width: 100%; margin: 0 0 14px; }\n.v2-seg button { flex: 1 1 auto; padding: 0 6px; }\n.v2-seg button:active, .v2-li:active, .v2-row:active, .v2-gain:active, .v2-pfb:active { opacity: .6; }\n.v2-dates { display: block; margin: -10px auto 8px; min-height: 44px; border: 0; background: none; color: var(--muted); font-size: 13.5px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }\n.v2-carte { margin: 0 0 14px; padding: 2px 16px; }\n.v2-carte.v2-bloc { padding: 16px 16px 4px; }\n.v2-carte.v2-bloc > .v2-li:first-child { margin-top: -8px; }\n.v2-carte h2 { font-size: 16px; margin: 0; }\n.v2-tete { display: flex; justify-content: space-between; align-items: center; gap: 8px; min-height: 32px; margin-bottom: 4px; }\n.v2-row .v2-n .v2-division { white-space: normal; overflow: visible; text-overflow: clip; line-height: 1.35; color: var(--text); }\n.btn.v2-prendre { display: block; width: 100%; margin: 10px 0 0; white-space: normal; line-height: 1.3; }\n.v2-tete small { font-size: 14px; color: var(--muted); }\n.v2-li { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; border: 0; border-bottom: 1px solid var(--line); background: none; padding: 4px 0; text-align: left; color: var(--text); font-size: 15px; cursor: pointer; }\n.v2-li:last-child { border-bottom: 0; }\nspan.v2-li { cursor: default; }\n.v2-att { display: inline-block; width: 64px; height: 10px; border-radius: 5px; background: var(--line); vertical-align: middle; }\n.v2-premier.creation label.v2-li { position: relative; display: flex; gap: 12px; margin: 0; font-size: 15px; font-weight: 400; color: var(--text); }\nlabel.v2-li input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }\nlabel.v2-li:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 10px; }\n.v2-premier .v2-pf { font-size: 17px; font-weight: 700; margin: 8px 0 56px; }\n.v2-premier h1 { font-size: 30px; line-height: 1.22; font-weight: 800; letter-spacing: -.01em; margin: 0 0 12px; }\n.v2-premier .v2-lead { font-size: 16px; line-height: 1.5; color: var(--muted); margin: 0 0 22px; }\n.v2-premier .v2-li { min-height: 60px; }\n.v2-premier[aria-busy=\"true\"] .v2-li { opacity: .5; }\n.v2-li .v2-t { flex: 1; min-width: 0; font-weight: 600; }\n.v2-li small { display: block; font-weight: 500; font-size: 12.5px; color: var(--muted); }\n.v2-li .v2-v { font-size: 14px; font-weight: 600; color: var(--muted); text-align: right; }\n.v2-li .v2-v.up { color: var(--up); } .v2-li .v2-v.down { color: var(--down); }\n.v2-an { display: grid; gap: 6px; width: 100%; border: 0; border-top: 1px solid var(--line); background: none; padding: 14px 0; text-align: left; color: var(--text); cursor: pointer; font-size: 15px; }\n.v2-ans > .v2-tete + .v2-an { border-top: 0; padding-top: 6px; } .v2-ans > .v2-an:last-child { padding-bottom: 4px; } .v2-an:active { opacity: .6; }\n.v2-anh { display: flex; align-items: center; flex-wrap: wrap; gap: 0 8px; } .v2-anh strong { font-size: 19px; font-weight: 700; letter-spacing: -.01em; } .v2-anh small { font-size: 12.5px; color: var(--muted); }\n.v2-anh > b { margin-left: auto; font-size: 17px; font-weight: 700; } .v2-anh .v2-ch { margin: 0 -4px 0 -4px; }\n.v2-anb { display: grid; grid-template-columns: 72px minmax(0, 1fr) 64px; align-items: center; gap: 8px; font-size: 13.5px; } .v2-anb em { font-style: normal; color: var(--muted); } .v2-anb > b { text-align: right; font-weight: 600; white-space: nowrap; }\n.v2-anb .v2-bar { display: block; height: 8px; border-radius: 4px; overflow: hidden; background: color-mix(in srgb, var(--line) 45%, transparent); } .v2-anb .v2-bar i { display: block; height: 100%; border-radius: 4px; background: var(--muted); opacity: .6; }\n.v2-anb.toi .v2-bar i { background: var(--up); opacity: 1; } .v2-anb.toi.down .v2-bar i { background: var(--down); } .v2-anb.toi em { color: var(--text); font-weight: 600; }\n.v2-anst { font-size: 15px; font-weight: 700; margin: 18px 0 2px; } .v2-andit { font-size: 15.5px; line-height: 1.45; margin: 4px 0 10px; }\n.v2-ic { width: 34px; height: 34px; border-radius: 10px; background: var(--accent-soft); color: var(--accent); display: grid; place-items: center; flex: none; }\n.v2-ic svg { width: 19px; height: 19px; }\n.v2-lo { box-sizing: border-box; display: inline-grid; place-items: center; flex: none; width: var(--lo); height: var(--lo); border-radius: calc(var(--lo) * var(--loA, .28)); background: #fff; overflow: hidden; box-shadow: inset 0 0 0 1px var(--line); vertical-align: middle; }\n.v2-lo img { display: block; width: 80%; height: 80%; object-fit: contain; } .v2-lo.plein { box-shadow: none; } .v2-lo.plein img { width: 100%; height: 100%; object-fit: cover; }\n.v2-lo.lettre { background: var(--accent-soft); color: var(--accent); font-size: calc(var(--lo) * .42); font-weight: 800; box-shadow: none; }\n.v2-av { display: flex; align-items: center; gap: 10px; min-width: 0; } .v2-av > .v2-avt { flex: 1; min-width: 0; } .v2-av.petit { gap: 7px; }\n.v2-row .v2-av .v2-avt b { white-space: normal; overflow: visible; text-overflow: clip; overflow-wrap: break-word; line-height: 1.2; }\n.v2-retour h2 .v2-av { display: flex; justify-content: center; gap: 10px; text-align: left; max-width: 100%; } .v2-retour h2 .v2-av > .v2-avt { flex: 0 1 auto; }\n@media (max-width: 360px) { .v2-lo { width: calc(var(--lo) * var(--loE, .86)); height: calc(var(--lo) * var(--loE, .86)); } .v2-av { gap: 8px; } }\n.v2-row { display: grid; grid-template-columns: minmax(0, 1fr) 64px auto; gap: 8px; align-items: center; width: 100%; min-height: 58px; border: 0; border-top: 1px solid var(--line); background: none; padding: 4px 0; text-align: left; color: var(--text); cursor: pointer; }\n.v2-row b { display: block; font-size: 15px; font-weight: 700; }\n.v2-row .v2-n b { font-size: 14.5px; }\n.v2-row small { display: block; font-size: 12.5px; color: var(--muted); }\n.v2-row .v2-n { min-width: 0; }\n.v2-row .v2-n b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .v2-row .v2-n small { overflow-wrap: anywhere; }\n.v2-row .v2-r { text-align: right; min-width: 90px; }\n.v2-row .v2-r small { font-weight: 700; font-size: 13px; }\n.v2-row .v2-r small.up { color: var(--up); } .v2-row .v2-r small.down { color: var(--down); }\n.v2 .v2-sp { width: 64px; height: 28px; stroke: var(--muted); stroke-width: 1.75; }\n.v2 .v2-sp.up { stroke: var(--up); } .v2 .v2-sp.down { stroke: var(--down); }\n@media (max-width: 360px) { .v2-row { grid-template-columns: minmax(0, 1fr) 48px auto; gap: 6px; } .v2 .v2-sp { width: 48px; } .v2-row .v2-r { min-width: 88px; } }\n.v2-anneau { display: flex; gap: 20px; align-items: center; padding: 4px 0 14px; }\n.v2-anneau > div { flex: 1; min-width: 0; }\n.v2 svg.v2-dn { display: block; flex: none; stroke-width: 0; }\n.v2-dn circle { fill: none; stroke-linecap: butt; }\n.v2-dn circle[data-v2-sec] { cursor: pointer; pointer-events: stroke; }\n.v2-dn text { stroke: none; fill: var(--text); font-family: var(--font); }\n.v2-dn text.v2-sous { fill: var(--muted); }\n.v2-lg { display: flex; align-items: center; gap: 9px; min-height: 26px; font-size: 13.5px; }\n.v2-lg > i { width: 11px; height: 11px; border-radius: 3.5px; flex: none; background: var(--accent); }\n.v2-lg > i.v2-cash { background: var(--muted); }\n.v2-lg > span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.v2-anneau .v2-lg > span { white-space: normal; overflow-wrap: anywhere; line-height: 1.2; }\n@media (max-width: 379px) { .v2-anneau { gap: 11px; } .v2-anneau svg { width: 92px; height: 92px; } }\n.v2-lg small { min-width: 92px; text-align: right; color: var(--muted); font-size: 13px; }\n.v2-lignes .v2-lg { min-height: 48px; border: 0; border-top: 1px solid var(--line); width: 100%; background: none; padding: 0; color: var(--text); font-size: 15px; text-align: left; }\n.v2-lignes > .v2-lg:first-child { border-top: 0; }\n.v2-lignes button.v2-lg { cursor: pointer; }\n.v2-dedans { padding: 0 0 6px 20px; font-size: 13.5px; color: var(--muted); }\n.v2-dedans div { display: flex; justify-content: space-between; gap: 8px; min-height: 28px; align-items: center; }\n.v2-centre { display: grid; place-items: center; padding: 8px 0 18px; }\n.v2-add { display: flex; justify-content: space-between; align-items: center; gap: 10px; min-height: 46px; border-top: 1px solid var(--line); font-size: 15px; }\n.v2-add:first-child { border-top: 0; }\n.v2-add.v2-li { border-bottom: 0; }\n.v2-add small { display: block; font-size: 13px; color: var(--muted); }\n.v2-k { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(40px, 1fr) auto; gap: 10px; align-items: center; min-height: 48px; width: 100%; border: 0; background: none; padding: 0; color: var(--text); text-align: left; font-size: 13.5px; font-weight: 600; cursor: pointer; }\n.v2-k small { display: block; font-size: 12.5px; font-weight: 500; color: var(--muted); }\n.v2-k > b:last-child { text-align: right; min-width: 92px; }\n.v2-bar { height: 10px; border-radius: 9px; background: var(--card-2); display: block; }\n.v2-bar i { display: block; height: 100%; border-radius: 9px; background: var(--up); }\n.v2-bar i.down { background: var(--down); }\n.v2-pied { font-size: 12.5px; color: var(--muted); text-align: center; margin: 2px 0 10px; }\n.v2 .asof { display: none; }\n.v2 .v2-sansdate .asof { display: block; font-size: 12.5px; color: var(--muted); text-align: center; }\n.v2-liens { display: flex; justify-content: center; flex-wrap: wrap; gap: 0 18px; }\n.v2-liens button { min-height: 44px; min-width: 44px; border: 0; background: none; padding: 0 6px; font-size: 13.5px; font-weight: 600; color: var(--muted); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }\n.v2 .asof-plus { font-size: 12.5px; color: var(--muted); text-align: center; }\n.v2-voile { position: fixed; inset: 0; background: var(--scrim); z-index: 40; }\n.v2-feuille { position: fixed; left: 0; right: 0; bottom: 0; z-index: 41; max-height: 86vh; overflow: auto; box-sizing: border-box; background: var(--card); border-radius: 24px 24px 0 0; padding: 12px 20px calc(20px + env(safe-area-inset-bottom)); max-width: 560px; margin: 0 auto; }\n.v2-feuille:focus, .v2-feuille:focus-visible { outline: none; }\n.v2-feuille h2 { font-size: 20px; margin: 14px 0 10px; }\n.v2-feuille p { font-size: 15.5px; margin: 0 0 12px; }\n.v2-feuille label { display: block; font-size: 13.5px; color: var(--muted); margin: 0 0 12px; }\n.v2-feuille select { display: block; width: 100%; min-height: 44px; margin-top: 4px; font: inherit; font-size: 16px; background: var(--card); color: var(--text); border: 1px solid var(--line); border-radius: 12px; padding: 0 10px; }\n.v2-feuille .btn { width: 100%; }\n.v2-feuille .btn.v2-large { margin: 14px 0 10px; }\n.v2-prise { touch-action: none; margin: -12px -20px 0; padding: 12px 20px 0; }\n.v2-poignee { display: block; width: 40px; height: 5px; border-radius: 9px; background: var(--line); margin: 0 auto; }\n\n\n.v2 .soc-etoile { justify-self: end; color: var(--muted); }\n.v2 .soc-etoile[aria-pressed=\"true\"] { color: var(--accent); } .v2 .soc-etoile[aria-pressed=\"true\"] svg { fill: currentColor; }\n.soc-ong { display: flex; border-bottom: 1px solid var(--line); margin: 0 0 12px; }\n.soc-ong button { flex: 1 1 0; min-width: 0; min-height: 46px; border: 0; background: none; padding: 0 2px; font-size: 14.5px; font-weight: 700; color: var(--muted); cursor: pointer; }\n.soc-ong button[aria-selected=\"true\"] { color: var(--accent); box-shadow: inset 0 -3px 0 var(--accent); }\n.soc-ong button:active, .soc-case:active, .soc-nav button:active { opacity: .6; }\n.v2 .v2-gr.soc-gr { min-height: 176px; margin: 0; }\n\n.v2 #socEvo { min-height: 32px; } .v2 .soc-pos .v2-tete { margin-bottom: 0; } #socPanneau > details.card { margin: 0 0 14px; }\n#socPanneau .v2-add, .v2[data-vue] .v2-add, .v2-feuille .v2-add { padding: 7px 0; box-sizing: border-box; } .v2 .v2-pied { text-wrap: balance; }\n.soc-tiret { stroke-dasharray: 5 5; }\n.v2 .soc-petit { margin: 0; } .v2 .soc-petit svg { display: block; width: 100%; stroke: none; } .soc-petit text { font: 500 11.5px var(--font); fill: var(--muted); stroke: none; }\n.soc-gr text.soc-niv { font-weight: 700; fill: var(--text); paint-order: stroke; stroke: var(--bg); stroke-width: 3px; }\n.v2-tete > button.soc-tete { display: flex; align-items: center; gap: 6px; width: 100%; min-height: 44px; border: 0; background: none; padding: 0; color: var(--text); text-align: left; cursor: pointer; margin: -8px 0 0; }\n.soc-tete h2 { flex: 1; white-space: nowrap; } .soc-tete small { text-align: right; white-space: normal; }\n.soc-cases { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin: 0 0 14px; }\n.soc-case { display: flex; flex-direction: column; background: var(--card); border: 1px solid var(--line); border-radius: var(--r-card); box-shadow: var(--shadow); padding: 12px; text-align: left; color: var(--text); cursor: pointer; min-width: 0; }\n.soc-case > small { display: flex; justify-content: space-between; gap: 4px; font-size: 12px; line-height: 1.5; color: var(--muted); min-height: 36px; }\n.soc-case > small i { display: block; font-style: normal; font-size: 10.5px; }\n.soc-case .v2-ch { width: 15px; height: 15px; }\n.soc-case > b { font-size: 21px; font-weight: 800; margin-top: auto; } .soc-case > b.soc-vide { font-size: 15px; color: var(--muted); }\n.soc-case > b.soc-phrase { font-size: 13.5px; font-weight: 600; line-height: 1.35; white-space: normal; overflow-wrap: anywhere; color: var(--text); }\n.soc-case em { font-style: normal; font-weight: 700; font-size: 12.5px; color: var(--muted); min-height: 19px; }\n.soc-case .soc-comptes { font-size: 12.5px; color: var(--muted); }\n.soc-piste { display: block; height: 5px; border-radius: 9px; background: var(--card-2); position: relative; margin: 9px 6px 8px; border: 1px solid var(--line); box-sizing: border-box; }\n.soc-piste i { position: absolute; top: -5px; width: 2.5px; height: 13px; margin-left: -1px; background: var(--muted); border-radius: 2px; }\n.soc-piste u { position: absolute; top: -5px; width: 12px; height: 12px; margin-left: -6px; border-radius: 50%; background: var(--accent); border: 2px solid var(--card); box-sizing: border-box; }\n.soc-b5 { display: flex; align-items: flex-end; gap: 6px; padding: 0 0 12px; }\n.soc-b5 > span { flex: 1 1 0; min-width: 0; text-align: center; font-size: 13px; line-height: 1.3; }\n.soc-b5 b { display: block; font-size: 13px; font-weight: 700; white-space: nowrap; } .soc-b5 b.soc-vide { font-weight: 500; font-size: 12px; line-height: 1.25; color: var(--muted); white-space: normal; }\n.v2 .soc-evo { margin: 0 0 12px; font-size: 14px; line-height: 1.45; color: var(--muted); } .soc-evo > span { white-space: nowrap; } .soc-evo b { font-weight: 700; } .soc-evo b.up { color: var(--up); } .soc-evo b.down { color: var(--down); }\n.soc-neg { position: relative; } .soc-neg > u { position: absolute; left: 0; right: 0; height: 1px; background: var(--muted); opacity: .7; } .soc-haut, .soc-bas { display: flex; flex-direction: column; } .soc-haut { justify-content: flex-end; } .soc-b5 .soc-haut i { margin-bottom: 0; } .soc-b5 .soc-bas i { margin-top: 1px; border-radius: 0 0 6px 6px; }\n.soc-b5 em { display: block; font-style: normal; font-size: 12px; font-weight: 600; line-height: 17px; color: var(--muted); } .soc-b5 em.up { color: var(--up); } .soc-b5 em.down { color: var(--down); } .soc-b5 em.soc-der { font-weight: 800; font-size: 13px; }\n@media (max-width: 359px) { .soc-b5 { gap: 4px; } .soc-b5 b, .soc-b5 em.soc-der { font-size: 12px; } .soc-b5 em, .soc-b5 b.soc-vide { font-size: 11.5px; } }\n.soc-b5 i { display: block; border-radius: 6px 6px 0 0; margin: 4px 0; background: var(--accent); }\n.soc-b5 i.up { background: var(--up); } .soc-b5 i.down { background: var(--down); }\n.soc-b5 small { color: var(--muted); font-size: 13px; }\n.v2-feuille .soc-b5 { margin: 4px 0 0; }\n.v2 .soc-methode { display: flex; align-items: center; justify-content: space-between; width: 100%; min-height: 48px; border: 0; background: none; padding: 0; margin: 4px 0 8px; color: var(--muted); font-size: 14px; font-weight: 600; text-align: left; cursor: pointer; } .soc-methode svg { width: 20px; height: 20px; } .soc-methode[aria-expanded=\"true\"] svg { transform: rotate(180deg); } .v2 .soc-note[hidden], .v2-feuille .soc-note[hidden] { display: none; } .v2 .soc-methode + .soc-note, .v2-feuille .soc-methode + .soc-note { margin-top: 0; } .v2-feuille .soc-methode { display: flex; align-items: center; justify-content: space-between; width: 100%; }\n.v2-feuille .soc-cause { font-size: 15px; color: var(--muted); margin: 12px 0 0; }\n.v2-feuille .soc-note, .v2 .soc-note { font-size: 13px; color: var(--muted); margin: 10px 0 12px; }\n.soc-nav { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: 8px; margin: 2px 0 14px; }\n.soc-nav button { min-height: 44px; border: 0; background: none; color: var(--muted); font-size: 13.5px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 2px; min-width: 0; padding: 0; }\n.soc-nav button span { line-height: 1.25; min-width: 0; text-wrap: balance; } .soc-nav .soc-apres span { text-align: right; }\n@media (max-width: 359px) { .soc-nav .soc-cherche { width: 44px; padding: 0; justify-content: center; } .soc-nav .soc-cherche > span { display: none; } .soc-ong button { font-size: 14px; } }\n.soc-nav button svg { width: 18px; height: 18px; flex: none; } .soc-nav .soc-avant svg { transform: scaleX(-1); } .soc-nav .soc-apres { justify-content: flex-end; }\n.soc-nav .soc-cherche { color: var(--text); border: 1px solid var(--line); border-radius: var(--r-pill); background: var(--card); padding: 0 14px 0 10px; gap: 5px; }\n.v2 a.v2-li { text-decoration: none; box-sizing: border-box; }\n.soc-jour { width: 100%; min-height: 52px; display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 14px; align-items: center; border: 0; border-top: 1px solid var(--line); background: none; padding: 0; color: var(--text); font-size: 15px; text-align: left; cursor: pointer; }\n.soc-lignes > .soc-jour:first-child { border-top: 0; }\n.soc-jour .chg { min-width: 76px; text-align: right; font-size: 14px; }\n.soc-puces { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 12px; }\n.soc-puces.soc-file button { flex: none; } .soc-puces.soc-deux { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; } .soc-puces.soc-deux button { line-height: 1.3; padding: 6px 12px; text-wrap: balance; } .soc-puces.soc-quatre { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); } .soc-puces.soc-quatre button { padding: 0 2px; }\n.soc-puces button { flex: 1 1 auto; min-height: 44px; padding: 0 12px; border: 0; border-radius: var(--r-pill); background: var(--card-2); color: var(--muted); font-size: 13px; font-weight: 600; cursor: pointer; }\n.soc-puces button[aria-pressed=\"true\"] { background: var(--accent); color: var(--accent-ink); }\n.soc-ch2 { display: flex; gap: 7px; margin: 0 0 14px; } .soc-ch2 button { flex: none; min-height: 44px; padding: 0 18px; border: 0; border-radius: var(--r-pill); background: var(--card-2); color: var(--muted); font-size: 14px; font-weight: 700; cursor: pointer; }\n.soc-ch2 button[aria-pressed=\"true\"] { background: var(--accent); color: var(--accent-ink); }\n.soc-rep { display: flex; align-items: center; gap: 8px; border-top: 1px solid var(--line); } .soc-rep:first-of-type { border-top: 0; }\n.soc-rep > button:first-child { flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px; min-height: 56px; border: 0; background: none; padding: 4px 0; text-align: left; color: var(--text); font-size: 15px; font-weight: 600; cursor: pointer; }\n.soc-rep small { display: block; white-space: normal; overflow-wrap: anywhere; font-size: 12.5px; font-weight: 500; color: var(--muted); }\n.soc-inter { flex: none; width: 40px; height: 24px; border-radius: 99px; background: var(--card-2); border: 1px solid var(--muted); position: relative; box-sizing: border-box; }\n.soc-inter::after { content: \"\"; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: var(--muted); }\n[aria-checked=\"true\"] > .soc-inter { background: var(--accent); border-color: var(--accent); } [aria-checked=\"true\"] > .soc-inter::after { left: 19px; background: var(--accent-ink); }\n.soc-rep .v2-i { margin: 0; flex: none; }\n.soc-k { grid-template-columns: minmax(0, 1.2fr) minmax(40px, 1fr) minmax(74px, auto); } .soc-k .v2-bar i { background: var(--accent); opacity: .55; } .soc-k .v2-bar i.down { background: var(--down); opacity: 1; }\n.v2 .soc-k > b:last-child { min-width: 74px; } .soc-k.soc-moi { font-weight: 800; } .soc-k.soc-moi .v2-bar i { opacity: 1; }\ndiv.soc-k { cursor: default; } .soc-an { grid-template-columns: 44px minmax(40px, 1fr) minmax(96px, auto); min-height: 38px; }\n.soc-pt { width: 11px; height: 11px; border-radius: 50%; flex: none; background: var(--muted); } .soc-pt.up { background: var(--up); } .soc-pt.down { background: var(--down); } .soc-pt.moyen { background: var(--warn); }\n.soc-classe { display: inline-flex; align-items: center; gap: 6px; padding: 4px 11px; border-radius: var(--r-pill); font-size: 13px; font-weight: 700; background: var(--card-2); color: var(--muted); }\n.soc-depuis { margin: 12px 0 4px; padding-top: 12px; border-top: 1px solid var(--line); } .soc-depuis p { margin: 0 0 4px; } .soc-depuis-v { font-size: 17px; font-weight: 700; } .soc-depuis-v.up { color: var(--up); } .soc-depuis-v.down { color: var(--down); }\n.soc-depuis-l { display: inline-flex; align-items: center; min-height: 44px; padding: 0; border: 0; background: none; color: var(--accent); font: inherit; font-weight: 700; text-decoration: underline; cursor: pointer; }\n.soc-verdict { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 10px; }\n.soc-classe.g-up { background: var(--up-soft); color: var(--up); } .soc-classe.g-dn { background: var(--down-soft); color: var(--down); } .soc-classe.g-mid { background: var(--warn-soft); color: var(--warn); }\n.soc-hist { display: flex; gap: 2px; height: 18px; margin: 6px 0 0; } .soc-histdates { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); margin: 4px 0 0; } .soc-hist i { flex: 1; border-radius: 3px; background: var(--line); } .soc-hist i.up { background: var(--up); } .soc-hist i.moyen { background: var(--warn); } .soc-hist i.down { background: var(--down); }\n.v2-feuille .soc-piste { margin: 14px 6px; } .soc-piste i.soc-sec { background: var(--accent); }\n.soc-gros { font-size: 17px; font-weight: 700; line-height: 1.4; margin: 10px 0 12px; } .soc-fort { font-size: 26px; font-weight: 800; margin: 2px 0; }\n.soc-txt { font-size: 14.5px; margin: 0 0 12px; overflow-wrap: anywhere; } .v2-feuille h3, .v2 .soc-h3 { font-size: 15px; margin: 14px 0 4px; }\n.soc-t { width: 100%; border-collapse: collapse; font-size: 14px; } .soc-t th { font-size: 12.5px; font-weight: 600; color: var(--muted); } .soc-t th, .soc-t td { text-align: right; padding: 10px 0 10px 8px; border-top: 1px solid var(--line); } .soc-t thead th { border-top: 0; } .soc-t th:first-child, .soc-t td:first-child { text-align: left; padding-left: 0; }\n.soc-tuile { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-top: 1px solid var(--line); font-size: 15px; } .soc-tuile:first-child, h2 + .soc-tuile, .v2-tete + .soc-tuile { border-top: 0; }\n.soc-tuile > span { min-width: 0; flex: 1 1 52%; } .soc-tuile > b { flex: 0 1 auto; text-align: right; overflow-wrap: anywhere; } .soc-tuile small { display: block; font-size: 12.5px; color: var(--muted); white-space: pre-line; overflow-wrap: anywhere; }\n.soc-noms { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 14px; } .soc-noms button { min-height: 44px; border: 1px solid var(--line); border-radius: var(--r-pill); background: var(--card); color: var(--text); padding: 0 12px; font-size: 13px; font-weight: 600; cursor: pointer; }\n.soc-fi { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 64px; padding: 11px 0; box-sizing: border-box; border-top: 1px solid var(--line); font-size: 14.5px; color: var(--muted); }\n.soc-fi:first-child { border-top: 0; } .soc-fi small { display: block; font-size: 12.5px; }\n.soc-fi > label, .soc-fi > span:first-child { flex: 1 1 0; min-width: 0; } .soc-fi small { white-space: normal; } .soc-fi > b, .soc-fi > button { color: var(--text); font-size: 15.5px; font-weight: 700; text-align: right; }\n.soc-fi > button { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; border: 0; background: none; padding: 0; cursor: pointer; }\n.soc-champ { display: inline-flex; align-items: center; gap: 4px; flex: none; min-height: 44px; border-radius: 12px; background: var(--card-2); border: 1px solid var(--line); padding: 0 12px; color: var(--text); font-weight: 700; box-sizing: border-box; }\n.soc-champ input { width: 88px; height: 42px; border: 0; background: none; color: var(--text); font: inherit; font-size: 16px; text-align: right; padding: 0; outline: none; min-width: 0; } .soc-champ input[type=\"date\"] { width: 132px; }\n.soc-champ:focus-within { outline: 2px solid var(--accent); outline-offset: 1px; }\n.soc-tot { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding: 2px 4px 14px; font-size: 17px; font-weight: 700; } .soc-tot small { display: block; font-size: 13px; font-weight: 500; color: var(--muted); } .soc-tot small.soc-alerte, .soc-alerte { color: var(--warn); font-weight: 700; }\n.soc-regles { display: grid; gap: 8px; padding: 0 0 12px; } .soc-regles .btn { width: 100%; white-space: normal; text-align: center; box-sizing: border-box; }\n.v2 .soc-large { width: 100%; margin: 0 0 10px; } .v2 .btn[hidden] { display: none; }\n@media (max-width: 350px) { .soc-b5 { gap: 6px; } .soc-b5 b, .soc-b5 small { font-size: 12px; } .soc-champ { padding: 0 8px; } .soc-champ input { width: 74px; } .soc-jour { gap: 8px; } }\n\n\n.v2 .cmp #chartC, #root .cmp #chartC:has(#v2mPfG) { max-width: none; }\n.v2m-tete { display: flex; align-items: center; justify-content: space-between; min-height: 48px; }\n.v2m-tete h2 { margin: 0; font-size: 26px; font-weight: 800; letter-spacing: -.02em; font-family: var(--font-titre); }\n.v2m-jour { padding: 6px 0 2px; }\n.v2m-jour .label { margin: 0; font-size: 14px; color: var(--muted); }\n.v2m-ligne { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 4px; }\n.v2m-gros { font-size: 26px; font-weight: 800; white-space: nowrap; font-family: var(--font-titre); } .v2m-gros i { font-style: normal; font-size: 17px; }\n.v2m-sens { font-size: 14px; color: var(--muted); white-space: nowrap; }\n.v2m-sens button { min-height: 44px; min-width: 44px; border: 0; background: none; padding: 0; font-size: 14px; font-weight: 500; color: var(--muted); cursor: pointer; text-decoration: underline; text-decoration-color: var(--line); text-underline-offset: 4px; white-space: nowrap; }\n.v2m-sens button:active, .v2m-idx:active, .v2m-tout:active, .v2m-puces button:active, .v2m-soc > button:active, .v2m-cp:active, .v2m-carte:active, .v2m-sect:active, .v2m-cr:active { opacity: .6; }\n.v2m-idx { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 44px; border: 0; background: none; padding: 0; color: var(--text); font-size: 14px; font-weight: 600; text-align: left; cursor: pointer; }\n.v2m-idx > span:first-child { flex: 1; min-width: 0; } .v2m-idx > b { font-size: 15px; }\nspan.v2m-idx { cursor: default; }\n.v2 .v2-gr.v2m-gr { min-height: 176px; }\n.v2 .v2m-date { margin: 0 0 10px; }\n.v2m-puces { display: flex; flex-wrap: wrap; gap: 0 7px; margin: 0 0 4px; }\n.v2m-puces button { min-height: 44px; min-width: 44px; padding: 0 12px; border: solid transparent; border-width: 4px 0; border-radius: 22px / 26px; background: var(--card-2); background-clip: padding-box; color: var(--muted); font-size: 13px; font-weight: 600; cursor: pointer; }\n.v2m-liste .v2m-puces button, .v2m-sect .v2-bar { background-color: color-mix(in srgb, var(--line) 45%, var(--card)); }\n.v2m-puces button[aria-pressed=\"true\"], .v2m-liste .v2m-puces button[aria-pressed=\"true\"] { background-color: var(--accent); color: var(--accent-ink); }\n.v2m-puces button.v2m-actif { background-color: var(--accent-soft); color: var(--accent); }\n.v2m-puces button.v2m-nu { background: none; color: var(--accent); }\n.v2-carte.v2m-liste { padding: 12px 16px 0; }\n.v2 .v2m-long .v2-n b { white-space: normal; overflow: visible; text-overflow: clip; line-height: 1.25; }\n.v2 .v2m-long .v2-n small, .v2 .v2m-nom .v2-n b, .v2 .v2m-nom .v2-n small { white-space: normal; overflow: visible; text-overflow: clip; line-height: 1.3; }\n.v2m-long.v2-row { grid-template-columns: minmax(0, 1fr) 52px auto; } .v2 .v2m-long .v2-sp { width: 52px; } .v2m-long.v2-row .v2-r { min-width: 78px; }\n.v2m-col { display: grid; grid-template-columns: minmax(0, 1fr) 52px auto; gap: 8px; align-items: end; padding: 6px 0; font-size: 12px; color: var(--muted); }\n.v2m-col > span:nth-child(2) { text-align: center; white-space: nowrap; margin: 0 -8px; } .v2m-col > span:last-child { min-width: 78px; text-align: right; }\n.v2m-tri { display: flex; align-items: center; justify-content: flex-end; gap: 8px; font-size: 13px; color: var(--muted); }\n.v2m-tri select { width: auto; max-width: 70%; min-height: 44px; border: 1px solid var(--line); border-radius: var(--r-pill); background: var(--card); color: var(--text); font: inherit; font-size: 14px; padding: 0 12px; }\n.v2m-tout { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 54px; border: 0; border-top: 1px solid var(--line); background: none; color: var(--accent); font-size: 14.5px; font-weight: 700; cursor: pointer; }\n.v2m-tout svg { width: 18px; height: 18px; } .v2m-tout.v2m-ouvert svg { transform: rotate(180deg); }\n.v2m-vide { margin: 0; padding: 18px 0; font-size: 14px; color: var(--muted); border-top: 1px solid var(--line); }\n.v2m-champ { position: relative; margin: 0 0 12px; }\n.v2m-champ input { box-sizing: border-box; width: 100%; min-height: 48px; border: 1px solid var(--line); border-radius: var(--r-pill); background: var(--card); color: var(--text); padding: 0 16px 0 44px; font: inherit; font-size: 16px; }\n.v2m-champ input::placeholder { color: var(--muted); }\n.v2m-champ svg { position: absolute; left: 15px; top: 14px; width: 20px; height: 20px; color: var(--muted); pointer-events: none; }\n.v2m-res { display: grid; grid-template-columns: minmax(0, 1fr) 44px; align-items: center; border-top: 1px solid var(--line); }\n.v2m-res > .v2-row { grid-template-columns: minmax(0, 1fr) auto; border-top: 0; } .v2 .v2m-res .v2-n b { white-space: normal; overflow: visible; text-overflow: clip; line-height: 1.25; }\n.v2m-res > .v2m-etoile { justify-self: end; width: 44px; height: 44px; border: 0; background: none; color: var(--muted); display: grid; place-items: center; cursor: pointer; padding: 0; }\n.v2m-etoile svg { width: 22px; height: 22px; } .v2m-etoile[aria-pressed=\"true\"] { color: var(--accent); } .v2m-etoile[aria-pressed=\"true\"] svg { fill: currentColor; }\n.v2m-res.v2m-seul { grid-template-columns: minmax(0, 1fr); }\n.v2m-ind.v2-li small { font-weight: 600; margin-top: 2px; } .v2 .v2m-ind { gap: 6px; } .v2 .v2m-ind .v2-t { font-weight: 500; font-size: 14px; } .v2 .v2m-ind .v2-ch { width: 15px; height: 15px; margin-right: -3px; } .v2 .v2m-ind .v2-v { font-size: 15.5px; font-weight: 700; } .v2 .v2m-ind .v2m-est { color: var(--muted); font-weight: 500; }\n.v2 .v2m-ind small.up { color: var(--up); } .v2 .v2m-ind small.down { color: var(--down); }\n.v2m-sect { display: grid; grid-template-columns: minmax(0, 150px) minmax(30px, 1fr) minmax(48px, auto) 14px; gap: 10px; align-items: center; width: 100%; min-height: 46px; border: 0; background: none; padding: 0; color: var(--text); font-size: 13.5px; font-weight: 600; text-align: left; cursor: pointer; }\n.v2m-sect > b { text-align: right; font-size: 14.5px; } .v2m-sect .v2-ch { width: 15px; height: 15px; margin-left: -4px; }\n.v2-tete > .v2m-droite { display: flex; align-items: center; gap: 4px; }\n.v2 .v2m-nom .v2m-etat, .v2 .v2m-res .v2m-etat { white-space: normal; overflow: visible; text-overflow: clip; line-height: 1.35; margin-top: 2px; }\n.v2m-aide { display: flex; align-items: center; gap: 4px; margin: 0 0 10px; min-height: 44px; font-size: 13px; color: var(--muted); }\n.v2m-aide > span { flex: 1; min-width: 0; } .v2m-aide .v2-i { margin: 0; flex: none; }\n.v2m-aide .btn { flex: none; padding: 0 14px; }\n.v2m-soc { display: grid; grid-template-columns: minmax(0, 1fr) 44px; align-items: center; border-top: 1px solid var(--line); }\n.v2m-soc.v2m-coche { grid-template-columns: 44px minmax(0, 1fr) 44px; }\n.v2m-soc > button { border: 0; background: none; padding: 0; color: var(--text); cursor: pointer; min-height: 58px; }\n.v2m-nom { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; align-items: center; text-align: left; }\n.v2m-nom b { font-size: 14.5px; font-weight: 700; } .v2m-nom .v2-n { min-width: 0; } .v2m-nom .v2-n b, .v2m-nom .v2-n small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.v2m-nom small { font-size: 12.5px; color: var(--muted); }\n.v2m-lettre { display: grid; place-items: center end; }\n.v2m-note { width: 32px; height: 32px; border-radius: 9px; box-sizing: border-box; display: grid; place-items: center; flex: none; font-size: 14px; font-weight: 800; font-style: normal; background: var(--card-2); color: var(--text); }\n.v2m-note.nA { background: var(--up); color: var(--bg); } .v2m-note.nB { background: var(--up-soft); color: var(--up); } .v2m-note.nC { box-shadow: inset 0 0 0 1px var(--line); }\n.v2m-note.nD { background: var(--down-soft); color: var(--down); } .v2m-note.nE { background: var(--down); color: var(--bg); } .v2m-note.nN { background: none; border: 1px dashed var(--muted); color: var(--muted); }\n.v2m-case { display: grid; place-items: center start; }\n.v2m-case i { width: 24px; height: 24px; box-sizing: border-box; border-radius: 7px; border: 2px solid var(--muted); display: grid; place-items: center; color: var(--accent-ink); }\n.v2m-case i svg { width: 16px; height: 16px; stroke-width: 3; visibility: hidden; }\n.v2m-case[aria-pressed=\"true\"] i { background: var(--accent); border-color: var(--accent); } .v2m-case[aria-pressed=\"true\"] i svg { visibility: visible; }\n.v2m-case[aria-disabled=\"true\"] { opacity: .4; }\n.v2m-suite { display: flex; align-items: center; gap: 10px; margin: 0 0 12px; } .v2m-suite .v2-note { flex: 1; margin: 0; } .v2m-suite .btn { flex: none; }\n.v2m-barre { position: sticky; bottom: calc(76px + env(safe-area-inset-bottom)); z-index: 5; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 12px; margin: 0 0 14px; border: 1px solid var(--line); border-radius: var(--r-card); background: var(--card); box-shadow: 0 -2px 0 var(--line); font-size: 13px; color: var(--muted); }\n.v2m-barre > span { flex: 1 1 110px; } .v2m-barre .btn.primary { flex: 1 1 100%; } .barre-coque .v2m-barre { bottom: 12px; }\n@media (min-width: 900px) { .v2m-barre { bottom: 12px; } }\n.v2-feuille[data-feuille=\"note\"] h2 { padding-right: 46px; }\n.v2-feuille > .v2m-grande { position: absolute; top: 28px; right: 20px; }\n.v2 .v2m-cr { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 60px; border: 0; border-bottom: 1px solid var(--line); background: none; padding: 4px 0; color: var(--text); font-size: 15px; font-weight: 600; text-align: left; cursor: pointer; }\n.v2m-cr > span:first-child { flex: 1; min-width: 0; } .v2m-cr small { display: block; margin-top: 2px; font-size: 12.5px; font-weight: 500; color: var(--muted); }\n.v2m-pt { display: flex; gap: 5px; flex: none; } .v2m-pt i { width: 14px; height: 9px; border-radius: 4px; background: var(--line); } .v2m-pt i.on { background: var(--accent); }\n.v2m-cr .v2m-note { width: 26px; height: 26px; border-radius: 8px; font-size: 13px; }\n.v2 .v2m-cr .v2-ch { width: 16px; height: 16px; transition: transform .15s; } .v2 .v2m-cr[aria-expanded=\"true\"] .v2-ch { transform: rotate(180deg); }\n.v2 .v2m-methode { border-bottom: 0; min-height: 48px; margin-top: 6px; font-size: 14px; color: var(--muted); }\n.v2m-cr[aria-expanded=\"true\"] { border-bottom-color: transparent; }\n.v2m-dt { padding: 0 0 12px; border-bottom: 1px solid var(--line); font-size: 13.5px; color: var(--muted); } .v2m-dt[hidden] { display: none; }\n.v2-feuille .v2m-dt p { font-size: 13.5px; margin: 0 0 8px; } .v2-feuille .v2m-dt p.v2m-dit { color: var(--text); font-weight: 600; }\n.v2m-me { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0 12px; padding: 7px 0 0; color: var(--text); } .v2m-me b { text-align: right; margin-left: auto; }\n.v2m-dt small { display: block; font-size: 12.5px; line-height: 1.45; }\n.v2m-piste { display: block; position: relative; height: 26px; margin: 8px 6px 4px; } .v2m-piste::before { content: \"\"; position: absolute; left: 0; right: 0; top: 12px; height: 2px; background: var(--line); }\n.v2m-piste i, .v2m-piste u, .v2m-piste s { position: absolute; top: 13px; transform: translate(-50%, -50%); }\n.v2m-piste i { width: 7px; height: 7px; border-radius: 50%; background: var(--muted); opacity: .45; } .v2m-piste s { width: 3px; height: 20px; border-radius: 2px; background: var(--muted); }\n.v2m-piste u { width: 16px; height: 16px; border-radius: 50%; background: var(--accent); border: 3px solid var(--card); box-sizing: border-box; box-shadow: 0 0 0 1px var(--accent); }\n.v2-feuille p.v2m-m { font-size: 13.5px; color: var(--muted); margin: 10px 0; }\n.v2-feuille .btn + .btn, .v2-feuille .v2m-large { margin-top: 10px; }\n.v2-feuille[data-feuille=\"note\"] #v2Compris { margin-top: 6px; background: none; border-color: transparent; color: var(--muted); }\n.v2m-ech { display: flex; align-items: center; gap: 10px; min-height: 38px; font-size: 14px; }\n.v2m-def { border-top: 1px solid var(--line); padding: 9px 0; font-size: 14px; } .v2m-def small { display: block; font-size: 13px; color: var(--muted); }\n:is([data-feuille=\"note\"], [data-feuille=\"legende\"], [data-feuille=\"calcul\"], [data-feuille=\"mot\"], [data-feuille=\"filtres\"]) h3 { font-size: 15px; margin: 16px 0 6px; }\n.v2-feuille input.v2m-montant { box-sizing: border-box; display: block; width: 100%; min-height: 44px; margin-top: 4px; font: inherit; font-size: 16px; background: var(--card); color: var(--text); border: 1px solid var(--line); border-radius: 12px; padding: 0 12px; }\n.v2m-duo { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin: 0 0 8px; }\n.v2m-carte { position: relative; display: grid; grid-template-columns: 18px auto minmax(0, 1fr); gap: 0 8px; align-items: center; min-height: 56px; box-sizing: border-box; padding: 7px 12px; border: 1px solid var(--line); border-radius: 14px; background: var(--card); color: var(--text); text-align: left; cursor: pointer; width: 100%; }\n.v2m-carte b { grid-column: 2 / -1; font-size: 15px; font-weight: 700; line-height: 1.25; }\n.v2m-carte small { grid-column: 2; font-size: 13px; font-weight: 700; color: var(--muted); } .v2 .v2m-carte small.up { color: var(--up); } .v2 .v2m-carte small.down { color: var(--down); }\n.v2m-carte.v2m-libre { grid-template-columns: 18px minmax(0, 1fr); border-style: dashed; border-color: var(--muted); color: var(--accent); font-weight: 700; font-size: 14px; } .v2m-libre svg { width: 18px; height: 18px; }\n.v2 svg.v2m-trait { width: 18px; height: 10px; }\n.v2m-place { position: relative; min-width: 0; display: grid; } .v2m-place.v2m-otable .v2m-carte { padding-right: 40px; }\n.v2m-oter { position: absolute; right: 0; top: 50%; transform: translateY(-50%); width: 44px; height: 44px; border: 0; background: none; color: var(--muted); font-size: 20px; cursor: pointer; padding: 0; }\n.v2m-tirets { stroke-dasharray: 8 6; } .v2m-points { stroke-dasharray: 1.5 6; } .v2m-fin { stroke-dasharray: 3 5; }\n.v2m-sous { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; font-size: 13.5px; font-weight: 600; }\n.v2m-liens { display: flex; align-items: center; gap: 14px; } .v2 .v2m-liens .v2-i { width: 32px; margin-right: -3px; text-decoration: none; } .v2m-sous > span:first-child { white-space: nowrap; } .v2m-sous button { min-height: 44px; border: 0; background: none; padding: 0; white-space: nowrap; color: var(--muted); font-size: 13.5px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }\n.v2-carte.v2m-tab { padding: 4px 14px; }\n.v2m-cp { display: grid; grid-template-columns: minmax(60px, auto) minmax(0, 1fr) minmax(60px, auto); gap: 4px; align-items: center; width: 100%; min-height: 50px; border: 0; border-top: 1px solid var(--line); background: none; padding: 4px 0; text-align: center; font-size: 13.5px; color: var(--muted); cursor: pointer; }\n.v2m-cp:first-child { border-top: 0; } div.v2m-cp { cursor: default; }\n.v2m-cp b { color: var(--text); font-size: 15px; justify-self: center; padding: 3px 8px; border-radius: var(--r-pill); } .v2m-cp b.v2m-top { font-weight: 800; background: var(--accent-soft); } .v2m-cp b.v2m-autre { font-weight: 600; color: var(--muted); } .v2m-cp b.v2m-nd { font-size: 12.5px; font-weight: 500; color: var(--muted); } .v2 .v2m-cp[data-ligne=\"depuis\"] b.num { white-space: normal; font-size: 12.5px; line-height: 1.35; } .v2m-cp b small { display: block; font-size: 11px; line-height: 1.2; font-weight: 500; color: var(--muted); white-space: normal; }\n.v2m-cp > em { font-style: normal; text-decoration: underline; text-decoration-color: var(--line); text-underline-offset: 4px; } div.v2m-cp > em { text-decoration: none; }\n.v2m-cp.v2m-lg { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 8px 0; } .v2m-cp.v2m-lg > em { grid-column: 1 / -1; } .v2m-cp.v2m-n3 { grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 8px 0; } .v2m-cp.v2m-n4 { grid-template-columns: repeat(4, minmax(0, 1fr)); padding: 8px 0; }\n.v2m-n3 > em, .v2m-n4 > em { grid-column: 1 / -1; order: -1; } .v2m-n4 b { font-size: 13.5px; }\n.v2m-n3.v2m-noms b, .v2m-n4.v2m-noms b { font-size: 12.5px; line-height: 1.2; padding: 0; align-self: start; }\n.v2m-lb { border: 0; background: none; min-height: 44px; min-width: 44px; padding: 0; display: grid; place-items: center; justify-self: center; cursor: pointer; }\n.v2 .cmp .v2-bleed { margin: 0; } .v2 .cmp .chart { overflow: visible; }\n.v2 .cmp .seg { display: flex; } .v2 .cmp .seg button { flex: 1 1 auto; padding: 0 4px; white-space: nowrap; }\n@media (max-width: 360px) { .v2 .v2m-carte .v2-av { flex-direction: column; align-items: flex-start; gap: 4px; } .v2 .v2m-carte .v2-avt { width: 100%; flex: none; } .v2 .v2m-nom { gap: 6px; } .v2 .v2m-nom .v2-av { gap: 6px; } .v2 .v2m-nom .v2-lo { width: 26px; height: 26px; } .v2 .v2m-nom .v2-n b { font-size: 13.5px; } .v2 .v2m-coche .v2-lo { display: none; } }\n@media (max-width: 360px) { .v2m-col { font-size: 11px; } .v2m-carte b { font-size: 14px; } .v2m-cp.v2m-n4 { gap: 4px 2px; } .v2m-n4 b { font-size: 11.5px; } .v2m-n4.v2m-noms b { font-size: 11px; } .v2m-long.v2-row, .v2m-col { grid-template-columns: minmax(0, 1fr) 40px auto; gap: 6px; } .v2 .v2m-long .v2-sp { width: 40px; } .v2m-col > span:nth-child(2) { margin: 0 -8px; } .v2m-sect { grid-template-columns: minmax(0, 118px) minmax(24px, 1fr) minmax(46px, auto) 12px; gap: 7px; } .v2m-pt i { width: 10px; } .v2m-pt { gap: 3px; } .v2m-carte { padding: 7px 9px; } }\n";document.head.appendChild(s)})();
(function () {
  'use strict';
  var P = window.STONE_PUBLIC, copie = function (x) { return x === undefined ? null : JSON.parse(JSON.stringify(x)); };
  window.STONE_VISITEUR = true;
  function avancer(s) {
    if (!s || !(s.date > P.date) || !s.cours) return;
    var marche = P.boot.market, k, q, c, avant, ref;
    for (var t in s.cours) {
      c = s.cours[t]; if (!(c && c[0] > 0)) continue;
      q = marche.quotes.filter(function (x) { return x.ticker === t; })[0];
      if (!q) { k = (marche.connus || []).filter(function (x) { return x.ticker === t; })[0]; if (!k || !(c[2] > 0)) continue; marche.connus.splice(marche.connus.indexOf(k), 1); q = { ticker: t, name: k.name, close: k.close }; marche.quotes.push(q); }
      avant = q.close; ref = c[0] / (1 + (c[1] || 0) / 100);
      var f = ref / avant, r = f < 0.6 || f > 1.6 ? f : 1, suite = P.minis && P.minis[t];
      if (r !== 1) { if (suite) suite = P.minis[t] = suite.map(function (x) { return x * r; }); if (t === P.ticker) P.cours.forEach(function (x) { x.c = x.c * r; }); }
      if (suite) { suite.push(c[0]); if (suite.length > 30) suite.shift(); }
      if (t === P.ticker) P.cours.push({ d: s.date, c: c[0], v: c[2] || 0 });
      q.close = c[0]; q.variationPct = c[1] || 0; q.volume = c[2] || 0; q.date = s.date;
      (P.vue.titres || []).forEach(function (x) { if (x.t !== t || !x.cours) return; var m = c[0] / (avant * r); if (x.per) x.per *= m; if (x.rdt) x.rdt /= m; x.cours.v = c[0]; x.cours.date = s.date; });
    }
    if (P.indices && s.indices) {
      P.indices.jours.push(s.date);
      P.indices.liste.forEach(function (x) { var n = s.indices[x.symbol], d = x.v.filter(function (v) { return v > 0; }).pop(); x.v.push(n && d && Math.abs(n[0] / d - 1) < 0.15 ? n[0] : null); });
    }
    P.date = s.date;
  }
  var prix = new Promise(function (ok) {
    setTimeout(ok, 2500);
    (window.STONE_PRIX || Promise.reject()).then(function (j) { (j.suite || []).slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).forEach(avancer); ok(); }).catch(ok);
  });
  window.STONE_DEPART = function () { if (P.ticker) window.NEXT.openFiche(P.ticker); else window.NEXT.go('market'); };
  var ROUTES = {
    stoneStarterBootstrap: function () { return prix.then(function () { return Object.assign({}, P.boot, { theme: '' }); }); },
    stoneStarterMarketIndices: function () { return { ok: true, indices: !P.indices ? [] : P.indices.liste.map(function (x) { return { symbol: x.symbol, label: x.label, points: P.indices.jours.map(function (d, i) { return { d: d, v: x.v[i] }; }).filter(function (p) { return p.v > 0; }) }; }) }; },
    stoneStarterMarketSparks: function () { return { ok: true, generatedAt: '', sparks: P.minis || {} }; },
    stoneStarterMarketHistory: function (a) { return { ok: true, ticker: a.ticker, points: a.ticker === P.ticker ? P.cours : [] }; },
    stoneStarterPublishedDocuments: function (a) { return a.ticker === P.ticker ? P.documents : { ok: true, ticker: a.ticker, total: 0, sections: [] }; },
    stoneInvestFicheRun: function (a) { return a.ticker === P.ticker ? P.carte : { ok: false, code: 'FICHE_UNKNOWN_TICKER' }; },
    stoneStarterDividendEvents: function () { return P.dividendes; },
    stoneStarterComptesDonnees: function () { return { ok: true, vue: P.vue }; }
  };
  window.__appels = [];
  window.google = { script: { run: { withSuccessHandler: function (ok) { return { withFailureHandler: function (ko) {
    return new Proxy({}, { get: function (_t, nom) { return function (arg) {
      window.__appels.push(nom);
      setTimeout(function () { var f = ROUTES[nom]; Promise.resolve().then(function () { return f ? f(arg || {}) : { ok: false, code: 'VISITEUR' }; }).then(function (r) { ok(copie(r)); }, ko); }, 0);
    }; } });
  } }; } } } };
  window.STONE_COMPTES_VISITEUR = function () {
    var N = window.NEXT, V = P.vue;
    N.compareListe = N.compareAvec = null;
    var titre = function (t) { for (var i = 0; i < V.titres.length; i++) if (V.titres[i].t === t) return V.titres[i]; return null; };
    var vide = function () { return ''; };
    N.comptes = { model: { etat: function () { return { phase: 'ready' }; } },
      api: { vue: function () { return V; }, titre: titre, nom: function (n) { return n; }, charger: function () {}, reessayer: function () {},
        classe: vide, court: vide, critere: function () { return null; }, groupe: vide, symbole: vide, temps: vide, verdict: vide } };
  };
})();
;
(function () {
  var NATURES = { lecture: {}, envoi: { write: true, timeoutMs: 0 }, ecriture: { write: true } };
  var table = {};
  function copie(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b || {}) o[k] = b[k]; return o; }
  function declarer(cle, serveur, nature, reglage) {
    if (table[cle]) throw new Error("APPEL_DEJA_DECLARE:" + cle);
    if (!NATURES[nature]) throw new Error("APPEL_NATURE_INCONNUE:" + cle);
    var opts = copie(NATURES[nature], reglage), rejouableMs = opts.rejouableMs || 0;
    delete opts.rejouableMs;
    table[cle] = { serveur: serveur, opts: opts, rejouableMs: rejouableMs };
  }
  var ATTENTE_MAX_MS = 6000, BASSES_MAX = 2, normaux = 0, basses = 0, file = [], minuterie = null;
  function pomper() {
    if (minuterie) { clearTimeout(minuterie); minuterie = null; }
    while (file.length && basses < BASSES_MAX && (normaux === 0 || Date.now() - file[0].t0 >= ATTENTE_MAX_MS)) {
      (function (e) {
        basses += 1;
        var r; try { r = e.go(); } catch (x) { r = Promise.reject(x); }
        r.then(function (v) { basses -= 1; e.ok(v); pomper(); }, function (x) { basses -= 1; e.ko(x); pomper(); });
      })(file.shift());
    }
    if (file.length && typeof setTimeout === "function") minuterie = setTimeout(pomper, 400);
  }
  function appeler(cle, charge, ponctuel) {
    var a = table[cle];
    if (!a) return Promise.reject(new Error("APPEL_INCONNU:" + cle));
    var o = copie(a.opts);
    if (a.rejouableMs && charge && typeof charge.requestId === "string") { o.requestId = charge.requestId; o.idempotent = true; o.timeoutMs = a.rejouableMs; }
    var p = copie(ponctuel);
    delete p.write; delete p.idempotent; delete p.requestId;
    var basse = p.basse === true; delete p.basse;
    function partir() { return window.stoneNetCall(a.serveur, charge, copie(o, p)); }
    if (basse) return new Promise(function (ok, ko) { file.push({ t0: Date.now(), go: partir, ok: ok, ko: ko }); pomper(); });
    normaux += 1;
    var r = partir();
    r.then(function () { normaux -= 1; pomper(); }, function () { normaux -= 1; pomper(); });
    return r;
  }
  window.stoneAppels = Object.freeze({
    declarer: declarer,
    appeler: appeler,
    serveur: function (cle) { return table[cle] ? table[cle].serveur : ""; },
    cles: function () { return Object.keys(table); }
  });

  declarer("demarrage.lire", "stoneStarterBootstrap", "lecture");
  declarer("demarrage.creer", "stoneStarterInitialize", "envoi");
  declarer("demarrage.theme", "stoneStarterSetTheme", "ecriture");
  declarer("demarrage.nom", "stoneStarterSetSpaceName", "ecriture");
  declarer("demarrage.habillage", "stoneStarterSetHabillage", "ecriture");
  declarer("demarrage.principal", "stoneStarterSetHabillagePrincipal", "ecriture");
  declarer("patrimoine.instantane", "stoneStarterWealthSnapshot", "lecture");
  declarer("portefeuille.lire", "stoneStarterPortfolioPayload", "lecture");
  declarer("portefeuille.historique", "stoneStarterPortfolioHistory", "lecture");
  declarer("portefeuille.fractionnements", "stoneStarterSyncOfficialSplits", "envoi");
  declarer("portefeuille.creer", "stoneStarterCreatePortfolio", "envoi", { rejouableMs: 60000 });
  declarer("portefeuille.renommer", "stoneStarterRenamePortfolio", "envoi");
  declarer("portefeuille.sgi", "stoneStarterSetPortfolioSgi", "envoi");
  declarer("portefeuille.totaux", "stoneStarterSetPortfolioTotals", "envoi");
  declarer("portefeuille.archiver", "stoneStarterArchivePortfolio", "envoi");
  declarer("portefeuille.restaurer", "stoneStarterRestorePortfolio", "envoi");
  declarer("portefeuille.supprimer", "stoneStarterDeletePortfolio", "envoi");
  declarer("portefeuille.objectif", "stoneStarterSaveGoal", "ecriture");
  declarer("portefeuille.regles", "stoneStarterSaveRules", "ecriture");
  declarer("monplan.lire", "stoneStarterMesVersementsLire", "lecture");
  declarer("monplan.enregistrer", "stoneStarterMesVersementsEnregistrer", "ecriture");
  declarer("marche.indices", "stoneStarterMarketIndices", "lecture");
  declarer("marche.historique", "stoneStarterMarketHistory", "lecture");
  declarer("marche.historiquegroupe", "stoneStarterMarketHistoryLast", "lecture");
  declarer("marche.courbes", "stoneStarterMarketSparks", "lecture");
  declarer("portefeuille.historiquelignes", "stoneStarterLinesHistory", "lecture");
  declarer("marche.favori", "stoneStarterSetFavorite", "ecriture", { idempotent: true });
  declarer("titre.documents", "stoneStarterPublishedDocuments", "lecture");
  declarer("comptes.donnees", "stoneStarterComptesDonnees", "lecture");
  declarer("titre.comptes", "stoneInvestFicheRun", "lecture");
  declarer("dividendes.calendrier", "stoneStarterDividendEvents", "lecture");
  declarer("operations.page", "stoneStarterTransactionsPage", "lecture");
  declarer("operations.annulees", "stoneStarterCancelledTransactions", "lecture");
  declarer("operations.export", "stoneStarterExportTransactionsCsv", "lecture");
  declarer("operations.ajouter", "stoneStarterAddTransaction", "envoi", { rejouableMs: 60000 });
  declarer("operations.annuler", "stoneStarterRollbackRequest", "envoi");
  declarer("operations.retablir", "stoneStarterRestoreTransaction", "envoi");
  declarer("import.verifier", "stoneInvestImportReview", "envoi");
  declarer("import.extraire", "stoneInvestImportExtract", "envoi");
  declarer("import.appliquer", "stoneInvestImportApply", "envoi", { rejouableMs: 120000 });
  declarer("import.liste", "stoneInvestImportList", "lecture");
  declarer("import.defaire", "stoneInvestImportUndo", "envoi", { rejouableMs: 120000 });
  declarer("import.frais", "stoneInvestImportUpdateFees", "envoi", { rejouableMs: 120000 });
  declarer("alertes.liste", "stoneStarterListAlerts", "lecture");
  declarer("alertes.creer", "stoneStarterCreateAlert", "ecriture");
  declarer("alertes.statut", "stoneStarterSetAlertStatus", "ecriture");
  declarer("alertes.modifier", "stoneStarterUpdateAlert", "ecriture");
  declarer("alertes.supprimer", "stoneStarterDeleteAlert", "ecriture");
  declarer("alertes.mailetat", "stoneStarterAlertesMailEtat", "lecture");
  declarer("alertes.mailreglage", "stoneStarterAlertesMailReglage", "ecriture");
  declarer("partage.accepter", "stoneStarterAcceptShare", "lecture");
  declarer("partage.liste", "stoneStarterShareList", "lecture");
  declarer("partage.creer", "stoneStarterShareCreate", "envoi");
  declarer("partage.actualiser", "stoneStarterShareRefresh", "envoi");
  declarer("partage.retirer", "stoneStarterShareRevoke", "envoi");
  declarer("compte.reglages", "stoneStarterSetupReport", "lecture");
  declarer("compte.effacer", "stoneStarterDeleteMySpace", "envoi");
  declarer("push.etat", "stoneStarterPushStatus", "lecture");
  declarer("push.abonner", "stoneStarterPushSubscribe", "envoi");
  declarer("push.couper", "stoneStarterPushUnsubscribe", "envoi");
  declarer("push.essai", "stoneStarterPushTest", "envoi");
  declarer("push.contenus", "stoneStarterPushContenus", "envoi");
  declarer("push.publications", "stoneStarterPushPublications", "envoi");
  declarer("notifs.lire", "stoneStarterNotifsLire", "lecture");
  declarer("notifs.marquer", "stoneStarterNotifsMarquer", "ecriture");
  declarer("notifs.reglages", "stoneStarterNotifsReglages", "ecriture");
  declarer("notifs.publier", "stoneStarterNotifsPublier", "envoi");
  declarer("notifs.retirer", "stoneStarterNotifsRetirer", "envoi");
  declarer("notifs.pause", "stoneStarterNotifsPause", "envoi");
  declarer("push.creer", "stoneStarterPushCreateKeys", "envoi");
  declarer("annonce.lire", "stoneStarterAnnonceLire", "lecture");
  declarer("annonce.fermer", "stoneStarterAnnonceFermer", "envoi");
  declarer("parcours.synchroniser", "stoneStarterParcoursSynchroniser", "ecriture");
  declarer("parcours.annuler", "stoneStarterParcoursAnnuler", "ecriture");
  declarer("annonce.publier", "stoneStarterAnnoncePublier", "envoi");
  declarer("jeton.poser", "stoneInvestJetonDonneesPoser", "envoi");
  declarer("jeton.retirer", "stoneInvestJetonDonneesRetirer", "envoi");
  declarer("usage.noter", "stoneStarterUsageNoter", "envoi");
  declarer("usage.lire", "stoneStarterUsageLire", "lecture");
  declarer("assistee.etat", "stoneInvestAiStatus", "lecture");
  declarer("assistee.consentement", "stoneInvestAiSetConsent", "envoi");
  declarer("assistee.analyser", "stoneInvestAiAnalyze", "envoi");
})();
;
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.STONE_NET = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var REQUEST_ID_RE = /^REQ-[A-Za-z0-9-]{8,64}$/;
  var READ = { timeoutMs: 45000, retries: 3, backoffMs: [1500, 4000, 9000], jitter: 0.2, serverTimeoutRetries: 1, offlineWaitMs: 15000 };
  var WRITE = { timeoutMs: 60000, retries: 2, backoffMs: [2000, 5000], jitter: 0.2, serverTimeoutRetries: 1, offlineWaitMs: 120000 };
  var OFFLINE_POLL_MS = 2000;
  var MEMORY_MAX = 50;

  function classify(error) {
    if (error && error.stoneNetTimeout === true) return { kind: "timeout", retryable: true };
    var text = String(error && error.message !== undefined ? error.message : error || "");
    if (/Dur[ée]e d.ex[ée]cution|Exceeded maximum execution time|Execution time/i.test(text)) return { kind: "server_timeout", retryable: true };
    if (/HTTP 0|NetworkError|Failed to fetch|Network request failed|ERR_INTERNET|Load failed/i.test(text)) return { kind: "network", retryable: true };
    if (/HTTP (429|50[0-9])|too many times|Service unavailable|temporarily/i.test(text)) return { kind: "server", retryable: true };
    return { kind: "app", retryable: false };
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function clock(ms) {
    var d = new Date(ms);
    return pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + " à " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  function message(info, lastKnownAt) {
    var kind = info && info.kind || "network", write = info && info.write === true, uncertain = info && info.uncertain === true;
    var known = lastKnownAt ? " Dernier état connu : " + clock(lastKnownAt) + "." : "";
    var out;
    if (write && uncertain) {
      out = info.safeRetry === true
        ? { title: "Connexion coupée pendant l’enregistrement", text: "On ne sait pas si l’opération est passée. Touche « Réessayer » : si elle était déjà enregistrée, elle ne sera pas ajoutée une seconde fois.", canRetry: true }
        : { title: "Connexion coupée pendant l’enregistrement", text: "On ne sait pas si c’est enregistré. Ne la ressaisis pas tout de suite : ouvre Activité › Opérations pour vérifier d’abord.", canRetry: false };
    } else if (kind === "offline") {
      out = { title: "Pas de connexion", text: (write ? "Rien n’a été enregistré. " : "") + "Reconnecte-toi au réseau, puis touche « Réessayer »." + known, canRetry: true };
    } else if (kind === "timeout") {
      out = { title: "Le serveur est lent à répondre", text: "Il se réveille peut-être. Patiente quelques secondes puis touche « Réessayer »." + known, canRetry: true };
    } else if (kind === "server_timeout") {
      out = { title: "Le calcul a été trop long", text: "Touche « Réessayer ». Si cela recommence, signale-le avec le code d’incident." + known, canRetry: true };
    } else if (kind === "cancelled") {
      out = { title: "Annulé", text: "", canRetry: true };
    } else if (kind === "app") {
      out = { title: "Une erreur est survenue", text: "Touche « Réessayer ». Si elle revient, signale-la avec le code d’incident." + known, canRetry: true };
    } else {
      out = { title: "La connexion est instable", text: (write ? "Rien n’est perdu côté écran. " : "") + "Touche « Réessayer » quand le réseau est meilleur." + known, canRetry: true };
    }
    return out;
  }

  function stable(value) {
    try { return JSON.stringify(value === undefined ? null : value); } catch (error) { return String(Math.random()); }
  }

  function createNet(env) {
    env = env || {};
    var now = env.now || function () { return Date.now(); };
    var setTimer = env.setTimer || function (fn, ms) { return setTimeout(fn, ms); };
    var clearTimer = env.clearTimer || function (id) { clearTimeout(id); };
    var random = env.random || Math.random;
    var isOnline = env.isOnline || function () { return typeof navigator === "undefined" || navigator.onLine !== false; };
    var run = env.run || function (name, payload) {
      return new Promise(function (resolve, reject) {
        var runner = google.script.run.withSuccessHandler(resolve).withFailureHandler(reject);
        if (payload === undefined) runner[name](); else runner[name](payload);
      });
    };

    var inflight = {}, memory = {}, memoryOrder = [], listeners = [];
    var stats = { lastOkAt: 0, lastFailAt: 0, calls: 0 };

    function broadcast(state) {
      listeners.slice().forEach(function (fn) { try { fn(state); } catch (ignored) {  } });
    }

    function call(name, payload, opts) {
      opts = opts || {};
      var write = opts.write === true;
      var snapshot = payload === undefined ? undefined : JSON.parse(stable(payload));
      var key = opts.key || name + "|" + stable(snapshot);
      var existing = inflight[key];
      if (existing) {
        if (typeof opts.onState === "function") existing.listeners.push(opts.onState);
        return existing.promise;
      }
      var cfg = write ? WRITE : READ;
      var requestId = opts.requestId === undefined ? "" : String(opts.requestId);
      var safeRetry = write && opts.idempotent === true && REQUEST_ID_RE.test(requestId) && snapshot && snapshot.requestId === requestId;
      var retryable = !write || safeRetry;
      var maxTries = retryable ? (opts.retries === undefined ? cfg.retries : Math.max(0, Number(opts.retries) || 0)) + 1 : 1;
      var timeoutMs = opts.timeoutMs === 0 ? 0 : Number(opts.timeoutMs) > 0 ? Number(opts.timeoutMs) : cfg.timeoutMs;

      var entry = { listeners: opts.onState ? [opts.onState] : [], promise: null };
      var tries = 0, serverTimeouts = 0, settled = false, everSent = false, failedTry = {};
      var unknownSent = false, timers = [], retryTimer = null, offlineSince = 0, waitingOffline = false, outcome = "", resolveFn, rejectFn;
      stats.calls += 1;

      function emit(extra) {
        var state = { phase: extra.phase, name: name, write: write, attempt: tries, maxAttempts: maxTries, kind: extra.kind || "", retryInMs: extra.retryInMs || 0, uncertain: extra.uncertain === true, safeRetry: safeRetry };
        entry.listeners.slice().forEach(function (fn) { try { fn(state); } catch (ignored) {  } });
        broadcast(state);
      }
      function clearAll() {
        timers.forEach(function (id) { clearTimer(id); });
        timers = [];
        if (retryTimer !== null) { clearTimer(retryTimer); retryTimer = null; }
        if (inflight[key] === entry) delete inflight[key];
      }
      function succeed(value) {
        if (settled) return;
        settled = true; outcome = "ok"; clearAll(); stats.lastOkAt = now();
        emit({ phase: "ok" });
        resolveFn(value);
      }
      function fail(kind, original, uncertain) {
        if (settled) return;
        settled = true; outcome = "fail"; clearAll(); stats.lastFailAt = now();
        var error = new Error(original && original.message ? original.message : "NET_" + String(kind).toUpperCase());
        error.kind = kind; error.write = write; error.uncertain = uncertain === true; error.safeRetry = safeRetry === true && uncertain === true;
        error.attempts = tries; error.original = original || null;
        emit({ phase: uncertain ? "uncertain" : "failed", kind: kind, uncertain: uncertain });
        rejectFn(error);
      }
      function late(value) {
        if (typeof opts.onLate === "function") { try { opts.onLate(value); } catch (ignored) {  } }
      }

      function onTryFailed(mine, cls, original) {
        if (settled || failedTry[mine]) return;
        failedTry[mine] = true;
        var unknownOutcome = write && (cls.kind === "network" || cls.kind === "timeout" || cls.kind === "server_timeout" || cls.kind === "server");
        if (unknownOutcome) unknownSent = true;
        if (cls.kind === "server_timeout") serverTimeouts += 1;
        if (!cls.retryable || !retryable) { fail(cls.kind, original, unknownSent); return; }
        if (tries >= maxTries || serverTimeouts > cfg.serverTimeoutRetries) { fail(cls.kind, original, unknownSent); return; }
        var base = cfg.backoffMs[Math.min(tries - 1, cfg.backoffMs.length - 1)];
        var wait = Math.round(base * (1 + cfg.jitter * random()));
        emit({ phase: "waiting", kind: cls.kind, retryInMs: wait });
        retryTimer = setTimer(function () { retryTimer = null; launch(); }, wait);
      }

      function launch() {
        if (settled) return;
        if (!isOnline()) {
          if (!offlineSince) offlineSince = now();
          if (now() - offlineSince >= cfg.offlineWaitMs) { fail("offline", null, write && unknownSent); return; }
          emit({ phase: "offline", kind: "offline", retryInMs: OFFLINE_POLL_MS });
          waitingOffline = true;
          retryTimer = setTimer(function () { retryTimer = null; launch(); }, OFFLINE_POLL_MS);
          return;
        }
        offlineSince = 0; waitingOffline = false;
        tries += 1; everSent = true;
        var mine = tries;
        emit({ phase: mine === 1 ? "loading" : "retrying", kind: "" });
        if (timeoutMs > 0) {
          timers.push(setTimer(function () {
            var timeout = new Error("TIMEOUT"); timeout.stoneNetTimeout = true;
            onTryFailed(mine, classify(timeout), timeout);
          }, timeoutMs));
        }
        var started;
        try { started = run(name, snapshot); } catch (thrown) { onTryFailed(mine, classify(thrown), thrown); return; }
        Promise.resolve(started).then(function (value) {
          if (settled) { if (outcome === "fail") late(value); return; }
          succeed(value);
        }, function (error) { onTryFailed(mine, classify(error), error); });
      }

      entry.promise = new Promise(function (resolve, reject) { resolveFn = resolve; rejectFn = reject; });
      entry.cancel = function () {
        if (settled) return;
        settled = true; outcome = "cancel"; clearAll();
        var error = new Error("NET_CANCELLED"); error.kind = "cancelled"; error.write = write; error.uncertain = write && everSent; error.attempts = tries;
        rejectFn(error);
      };
      entry.promise.cancel = entry.cancel;
      entry.wake = function (force) {
        if (settled || retryTimer === null || (!waitingOffline && force !== true)) return;
        clearTimer(retryTimer); retryTimer = null; launch();
      };
      inflight[key] = entry;
      launch();
      return entry.promise;
    }

    function online() {
      Object.keys(inflight).forEach(function (key) {
        var entry = inflight[key];
        if (entry && entry.wake) entry.wake();
      });
    }

    function retryNow() {
      Object.keys(inflight).forEach(function (key) {
        var entry = inflight[key];
        if (entry && entry.wake) entry.wake(true);
      });
    }

    function remember(key, value) {
      var name = String(key);
      if (!Object.prototype.hasOwnProperty.call(memory, name)) {
        memoryOrder.push(name);
        if (memoryOrder.length > MEMORY_MAX) delete memory[memoryOrder.shift()];
      }
      memory[name] = { value: value, at: now() };
    }
    function recall(key) {
      var name = String(key);
      return Object.prototype.hasOwnProperty.call(memory, name) ? memory[name] : null;
    }
    function forget() { memory = {}; memoryOrder = []; }

    function status() {
      var pending = Object.keys(inflight).length;
      var unstable = stats.lastFailAt > stats.lastOkAt;
      return {
        online: isOnline(), pending: pending, lastOkAt: stats.lastOkAt, lastFailAt: stats.lastFailAt,
        label: !isOnline() ? "Hors connexion" : unstable ? "Connexion instable" : pending > 0 ? "Chargement" : "En ligne"
      };
    }
    function subscribe(fn) {
      listeners.push(fn);
      return function () { listeners = listeners.filter(function (item) { return item !== fn; }); };
    }

    return { call: call, online: online, retryNow: retryNow, remember: remember, recall: recall, forget: forget, status: status, subscribe: subscribe, _inflight: function () { return Object.keys(inflight).length; } };
  }

  return { createNet: createNet, classify: classify, message: message, REQUEST_ID_RE: REQUEST_ID_RE, READ: READ, WRITE: WRITE };
});
;
(function () {
  "use strict";
  var api = window.STONE_NET;
  if (!api || window.stoneNetCall) return;
  var net = api.createNet({});
  window.stoneNetCall = function (name, payload, opts) { return net.call(name, payload, opts); };
  window.stoneNet = net;
  window.addEventListener("online", function () { net.online(); });
})();
;
(function () {
  "use strict";
  var CFG = window.STONE_NEXT_CONFIG = Object.freeze({
    devise: Object.freeze({ symbole: "F" }),
    v2: (function () { var o = {}; try { (JSON.parse(document.querySelector('meta[name="stone-frame"]').getAttribute("content")).v2 || []).forEach(function (n) { o[String(n)] = true; }); } catch (e) { } return Object.freeze(o); })(),
    locale: "fr-FR",
    seuils: Object.freeze({ ecartJours: 5, variationNulle: 0.005, dividendeProcheJours: 45, dividendeFenetreJours: 120, objectifsMax: 10 }),
    comparateur: Object.freeze({ min: 2, max: 4 }),
    saisonnalite: Object.freeze({ neutre: 0.005, fort: 0.06, delaiChoixMs: 500 }),
    plafondsSaisie: Object.freeze({ montant: 1000000000000, quantite: 1000000000 }),
    fraisEleves: Object.freeze({ part: 0.03, minimum: 1500 }),
    prixLoin: Object.freeze({ fois: 10 }),
    question: Object.freeze({ delaiMs: 500 }),
    defile: "Fais défiler le tableau vers la droite pour voir les autres colonnes.",
    tableauxPublies: Object.freeze({ etagesSous: 430 }),
    dividendesPublies: Object.freeze({ titre: "Dividendes", exercice: "Exercice", detachement: "Détachement", detache: "Détaché le", brut: "Brut", net: "Net",
      note: "Montants par action, ajustés des divisions d’actions.", noteBrut: "Le brut n’est affiché que s’il est publié, jamais déduit.", aucun: "Aucun dividende connu depuis 2015." }),
    titre: Object.freeze({ ouverture: "Ouverture", modele: "{ecran} · {marque}", marque: "STONE"  }),
    apprendre: Object.freeze({ nom: "Apprendre", adresse: "https://stoneinvest.ci/formation/", icone: "book" }),
    ouverture: {"animation":{"style":"salue","duree":4,"amplitude":8,"inclinaison":3,"rebond":true,"salue":{"duree":2.4,"angle":16,"clignement":4.8,"svg":"\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2 46 244 190\" width=\"244\" height=\"190\"\u003e\u003cstyle\u003e\n.st-bras,.st-yeux,.st-ondes{transform-box:view-box}\n.st-bras{transform-origin:160px 132px}\n.st-yeux{transform-origin:100px 124px}\n.st-anime .st-bras{animation:st-salue var(--st-duree,2.4s) ease-in-out var(--st-retard,0s) infinite}\n.st-anime .st-ondes{animation:st-ondes var(--st-duree,2.4s) ease-in-out var(--st-retard,0s) infinite}\n.st-anime .st-yeux{animation:st-cligne var(--st-clignement,4.8s) ease-in-out var(--st-retard,0s) infinite}\n@keyframes st-salue{0%,62%,100%{transform:rotate(0)}8%{transform:rotate(calc(var(--st-angle,16deg)*-1))}20%{transform:rotate(var(--st-angle,16deg))}32%{transform:rotate(calc(var(--st-angle,16deg)*-1))}44%{transform:rotate(var(--st-angle,16deg))}54%{transform:rotate(calc(var(--st-angle,16deg)*-.5))}}\n@keyframes st-ondes{0%,62%,100%{opacity:.35}10%,50%{opacity:1}}\n@keyframes st-cligne{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}}\n@media (prefers-reduced-motion:reduce){.st-anime .st-bras,.st-anime .st-ondes,.st-anime .st-yeux{animation:none}}\n\u003c/style\u003e\u003cg class=\"st-corps\"\u003e\u003cpath d=\"M84 188V208M120 188V208\" stroke-width=\"11\" stroke-linecap=\"round\" stroke=\"#a8843f\"/\u003e\u003cellipse cx=\"76\" cy=\"217\" rx=\"16\" ry=\"8\" fill=\"#a8843f\"/\u003e\u003cellipse cx=\"128\" cy=\"217\" rx=\"16\" ry=\"8\" fill=\"#a8843f\"/\u003e\u003cpath d=\"M44 82Q42 62 64 60L136 57Q160 57 160 80L164 166Q164 190 140 190L64 192Q42 192 42 168Z\" fill=\"#c9a567\"/\u003e\u003cpath d=\"M44 82Q42 62 64 60L136 57Q160 57 160 80L161 98Q102 110 43 100Z\" fill=\"#fff\" opacity=\".24\"/\u003e\u003cpath d=\"M146 60Q160 62 160 80L164 166Q164 190 140 190L128 191Q150 178 148 150Z\" fill=\"#000\" opacity=\".12\"/\u003e\u003cpath d=\"M56 152l12-5M62 166l16-6M138 132l9-3M52 134l7-2\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\".6\" stroke=\"#a8843f\"/\u003e\u003cpath d=\"M44 100Q102 112 161 98\" stroke-width=\"2\" fill=\"none\" opacity=\".45\" stroke=\"#a8843f\"/\u003e\u003cg class=\"st-yeux\"\u003e\u003cellipse cx=\"82\" cy=\"124\" rx=\"7\" ry=\"9\" fill=\"#1a1008\"/\u003e\u003cellipse cx=\"118\" cy=\"124\" rx=\"7\" ry=\"9\" fill=\"#1a1008\"/\u003e\u003ccircle cx=\"84.5\" cy=\"120.5\" r=\"2.6\" fill=\"#fff\"/\u003e\u003ccircle cx=\"120.5\" cy=\"120.5\" r=\"2.6\" fill=\"#fff\"/\u003e\u003c/g\u003e\u003cpath d=\"M70 106Q82 100 94 105M106 105Q118 100 130 106\" stroke=\"#1a1008\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/\u003e\u003ccircle cx=\"66\" cy=\"146\" r=\"7\" opacity=\".4\" fill=\"#a8843f\"/\u003e\u003ccircle cx=\"134\" cy=\"146\" r=\"7\" opacity=\".4\" fill=\"#a8843f\"/\u003e\u003cpath d=\"M89 145Q100 158 111 145\" stroke=\"#1a1008\" stroke-width=\"3.8\" fill=\"none\" stroke-linecap=\"round\"/\u003e\u003c/g\u003e\u003cg class=\"st-bras-gauche\"\u003e\u003cpath d=\"M44 132Q14 146 12 176\" fill=\"none\" stroke-width=\"11\" stroke-linecap=\"round\" stroke=\"#a8843f\"/\u003e\u003ccircle cx=\"12\" cy=\"178\" r=\"10\" fill=\"#a8843f\"/\u003e\u003c/g\u003e\u003cg class=\"st-bras\"\u003e\u003cpath d=\"M160 132Q198 128 196 88\" fill=\"none\" stroke-width=\"11\" stroke-linecap=\"round\" stroke=\"#a8843f\"/\u003e\u003ccircle cx=\"196\" cy=\"80\" r=\"10\" fill=\"#a8843f\"/\u003e\u003cg class=\"st-ondes\"\u003e\u003cpath d=\"M212 66Q221 80 214 95M220 59Q234 80 222 101\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\" stroke=\"#c9a567\"/\u003e\u003c/g\u003e\u003c/g\u003e\u003c/svg\u003e"}},"nom":"Stone","produit":"","mot":{"clair":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNzYwIDczNCIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsPSJTdG9uZSI+PHRpdGxlPlN0b25lPC90aXRsZT48cGF0aCBmaWxsPSIjMTQxNjFjIiBkPSJNMjM0IDczNEMxNzQuNjcgNzM0IDEyNy44MyA3MjYuODMgOTMuNSA3MTIuNUM1OS4xNyA2OTguMTcgMzUgNjgwLjMzIDIxIDY1OUM3IDYzNy42NyAwIDYxNiAwIDU5NEMwIDU2MCAxMC42NyA1MzYgMzIgNTIyQzUzLjMzIDUwOCA3OC4zMyA1MDEgMTA3IDUwMUMxMDguMzMgNTU3LjY3IDEyMi42NyA2MDAuNjcgMTUwIDYzMEMxNzcuMzMgNjU5LjMzIDIxMSA2NzQgMjUxIDY3NEMyODkuNjcgNjc0IDMxOS44MyA2NjMuNSAzNDEuNSA2NDIuNUMzNjMuMTcgNjIxLjUgMzc0IDU5NiAzNzQgNTY2QzM3NCA1MzIgMzYwLjE3IDUwNC44MyAzMzIuNSA0ODQuNUMzMDQuODMgNDY0LjE3IDI2MyA0NDIuMzMgMjA3IDQxOUMxMzcgMzkwLjMzIDg3LjgzIDM1OC4xNyA1OS41IDMyMi41QzMxLjE3IDI4Ni44MyAxNyAyNDQuMzMgMTcgMTk1QzE3IDE1NC4zMyAyOCAxMTkuNSA1MCA5MC41QzcyIDYxLjUgMTAxLjY3IDM5LjE3IDEzOSAyMy41QzE3Ni4zMyA3LjgzIDIxOC4zMyAwIDI2NSAwQzMxMyAwIDM1Mi44MyA1LjgzIDM4NC41IDE3LjVDNDE2LjE3IDI5LjE3IDQzOS44MyA0NC4xNyA0NTUuNSA2Mi41QzQ3MS4xNyA4MC44MyA0NzkgMTAwIDQ3OSAxMjBDNDc5IDE0My4zMyA0NjkuNjcgMTYyLjMzIDQ1MSAxNzdDNDMyLjMzIDE5MS42NyA0MDIuMzMgMTk5IDM2MSAxOTlDMzYxIDE3Ny42NyAzNTcgMTU2LjMzIDM0OSAxMzVDMzQxIDExMy42NyAzMjguODMgOTYgMzEyLjUgODJDMjk2LjE3IDY4IDI3NS4zMyA2MSAyNTAgNjFDMjE5LjMzIDYxIDE5NC42NyA2OC44MyAxNzYgODQuNUMxNTcuMzMgMTAwLjE3IDE0OCAxMjMgMTQ4IDE1M0MxNDggMTcxLjY3IDE1Mi41IDE4OSAxNjEuNSAyMDVDMTcwLjUgMjIxIDE4Ny4xNyAyMzYuODMgMjExLjUgMjUyLjVDMjM1LjgzIDI2OC4xNyAyNzAuMzMgMjg1IDMxNSAzMDNDMzgzLjY3IDMzMC4zMyA0MzIuODMgMzYxLjE3IDQ2Mi41IDM5NS41QzQ5Mi4xNyA0MjkuODMgNTA3IDQ3MS42NyA1MDcgNTIxQzUwNyA1NjMuNjcgNDk1LjgzIDYwMSA0NzMuNSA2MzNDNDUxLjE3IDY2NSA0MTkuNjcgNjg5LjgzIDM3OSA3MDcuNUMzMzguMzMgNzI1LjE3IDI5MCA3MzQgMjM0IDczNFpNNzk5IDczNEM3NDcuNjcgNzM0IDcwOC41IDcyMi4zMyA2ODEuNSA2OTlDNjU0LjUgNjc1LjY3IDY0MSA2MzQuNjcgNjQxIDU3Nkw2NDEgMjU2TDU2NiAyNTZMNTY2IDIwNUM1ODcuMzMgMjA1IDYwNi41IDIwMC44MyA2MjMuNSAxOTIuNUM2NDAuNSAxODQuMTcgNjU0IDE3NC4zMyA2NjQgMTYzQzY4NC42NyAxNDEgNzAwIDEwOCA3MTAgNjRMNzkzIDY0TDc5MyAxODhMOTIxIDE4OEw5MjEgMjU2TDc5MyAyNTZMNzkzIDU2NkM3OTMgNTk2IDc5OC4xNyA2MTggODA4LjUgNjMyQzgxOC44MyA2NDYgODM1LjY3IDY1MyA4NTkgNjUzQzg3Mi4zMyA2NTMgODg1IDY1Mi4xNyA4OTcgNjUwLjVDOTA5IDY0OC44MyA5MjAgNjQ2LjY3IDkzMCA2NDRMOTMwIDcwOUM5MTkuMzMgNzEzLjY3IDkwMi41IDcxOSA4NzkuNSA3MjVDODU2LjUgNzMxIDgyOS42NyA3MzQgNzk5IDczNFpNMTU4NCA3MjRMMTU4NCA2NzFMMTU5MCA2NzFDMTYxMiA2NzEgMTYyOS44MyA2NjcgMTY0My41IDY1OUMxNjU3LjE3IDY1MSAxNjY0IDYzMiAxNjY0IDYwMkwxNjY0IDMwNkMxNjY0IDI3OCAxNjU3LjY3IDI2MC4xNyAxNjQ1IDI1Mi41QzE2MzIuMzMgMjQ0LjgzIDE2MTUgMjQxIDE1OTMgMjQxTDE1ODkgMjQxTDE1ODkgMTg4TDE4MDAgMTg4TDE4MTMgMjU5TDE4MTggMjU5QzE4MzMuMzMgMjMxLjY3IDE4NTIuODMgMjEwLjgzIDE4NzYuNSAxOTYuNUMxOTAwLjE3IDE4Mi4xNyAxOTMxLjY3IDE3NSAxOTcxIDE3NUMyMDIzLjY3IDE3NSAyMDY0LjE3IDE5MC4zMyAyMDkyLjUgMjIxQzIxMjAuODMgMjUxLjY3IDIxMzUgMzAwLjY3IDIxMzUgMzY4TDIxMzUgNjAwQzIxMzUgNjMxLjMzIDIxNDAuMzMgNjUxIDIxNTEgNjU5QzIxNjEuNjcgNjY3IDIxNzguMzMgNjcxIDIyMDEgNjcxTDIyMDUgNjcxTDIyMDUgNzI0TDE5ODMgNzI0TDE5ODMgMzk1QzE5ODMgMzUyLjMzIDE5NzcuNSAzMTkuMTcgMTk2Ni41IDI5NS41QzE5NTUuNSAyNzEuODMgMTkzNS4zMyAyNjAgMTkwNiAyNjBDMTg4My4zMyAyNjAgMTg2NS41IDI2Ny4xNyAxODUyLjUgMjgxLjVDMTgzOS41IDI5NS44MyAxODMwLjMzIDMxNC44MyAxODI1IDMzOC41QzE4MTkuNjcgMzYyLjE3IDE4MTcgMzg3LjY3IDE4MTcgNDE1TDE4MTcgNjA2QzE4MTcgNjM0IDE4MjMuMTcgNjUxLjgzIDE4MzUuNSA2NTkuNUMxODQ3LjgzIDY2Ny4xNyAxODY1IDY3MSAxODg3IDY3MUwxODkxIDY3MUwxODkxIDcyNFpNMjUzNyA3MzRDMjQ1MS42NyA3MzQgMjM4Ny4xNyA3MDkuODMgMjM0My41IDY2MS41QzIyOTkuODMgNjEzLjE3IDIyNzggNTQ1LjY3IDIyNzggNDU5QzIyNzggMzY1IDIyOTkuNSAyOTQuMTcgMjM0Mi41IDI0Ni41QzIzODUuNSAxOTguODMgMjQ0Ni42NyAxNzUgMjUyNiAxNzVDMjU5OC42NyAxNzUgMjY1NS44MyAxOTUuMzMgMjY5Ny41IDIzNkMyNzM5LjE3IDI3Ni42NyAyNzYwIDMzNi42NyAyNzYwIDQxNkwyNzYwIDQ2N0wyNDMyIDQ2N0MyNDM0IDUzMy42NyAyNDQ2LjUgNTgyLjMzIDI0NjkuNSA2MTNDMjQ5Mi41IDY0My42NyAyNTI2LjY3IDY1OSAyNTcyIDY1OUMyNjA2IDY1OSAyNjM0IDY1MC44MyAyNjU2IDYzNC41QzI2NzggNjE4LjE3IDI2OTQuNjcgNTk4LjY3IDI3MDYgNTc2QzI3MTUuMzMgNTc4LjY3IDI3MjMuMzMgNTgzLjgzIDI3MzAgNTkxLjVDMjczNi42NyA1OTkuMTcgMjc0MCA2MDguNjcgMjc0MCA2MjBDMjc0MCA2MzcuMzMgMjczMyA2NTQuNjcgMjcxOSA2NzJDMjcwNSA2ODkuMzMgMjY4My4xNyA3MDQgMjY1My41IDcxNkMyNjIzLjgzIDcyOCAyNTg1IDczNCAyNTM3IDczNFpNMjYwNyA0MDNDMjYwNyAzNTIuMzMgMjYwMSAzMTIuNSAyNTg5IDI4My41QzI1NzcgMjU0LjUgMjU1Ni42NyAyNDAgMjUyOCAyNDBDMjUwMCAyNDAgMjQ3Ny44MyAyNTMuODMgMjQ2MS41IDI4MS41QzI0NDUuMTcgMzA5LjE3IDI0MzYgMzQ5LjY3IDI0MzQgNDAzWiIvPjxwYXRoIGZpbGw9IiNhODg0M2YiIGQ9Ik0xMTEzLjUgNzI0TDE0MDAuNSA3MjRDMTQ4OS4xNyA3MjQgMTUzMy41IDY3OS42NyAxNTMzLjUgNTkxTDE1MzMuNSAzMTNDMTUzMy41IDIyNC4zMyAxNDg5LjE3IDE4MCAxNDAwLjUgMTgwTDExMTMuNSAxODBDMTAyNC44MyAxODAgOTgwLjUgMjI0LjMzIDk4MC41IDMxM0w5ODAuNSA1OTFDOTgwLjUgNjc5LjY3IDEwMjQuODMgNzI0IDExMTMuNSA3MjRaTTEzODQgNDYyLjg4QzEzODQgNTQ2LjgzIDEzMjcuMTQgNjE0Ljg4IDEyNTcgNjE0Ljg4QzExODYuODYgNjE0Ljg4IDExMzAgNTQ2LjgzIDExMzAgNDYyLjg4QzExMzAgMzc4LjkzIDExODYuODYgMzEwLjg4IDEyNTcgMzEwLjg4QzEzMjcuMTQgMzEwLjg4IDEzODQgMzc4LjkzIDEzODQgNDYyLjg4WiIvPjwvc3ZnPg0K","sombre":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNzYwIDczNCIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsPSJTdG9uZSI+PHRpdGxlPlN0b25lPC90aXRsZT48cGF0aCBmaWxsPSIjZjRlZmU2IiBkPSJNMjM0IDczNEMxNzQuNjcgNzM0IDEyNy44MyA3MjYuODMgOTMuNSA3MTIuNUM1OS4xNyA2OTguMTcgMzUgNjgwLjMzIDIxIDY1OUM3IDYzNy42NyAwIDYxNiAwIDU5NEMwIDU2MCAxMC42NyA1MzYgMzIgNTIyQzUzLjMzIDUwOCA3OC4zMyA1MDEgMTA3IDUwMUMxMDguMzMgNTU3LjY3IDEyMi42NyA2MDAuNjcgMTUwIDYzMEMxNzcuMzMgNjU5LjMzIDIxMSA2NzQgMjUxIDY3NEMyODkuNjcgNjc0IDMxOS44MyA2NjMuNSAzNDEuNSA2NDIuNUMzNjMuMTcgNjIxLjUgMzc0IDU5NiAzNzQgNTY2QzM3NCA1MzIgMzYwLjE3IDUwNC44MyAzMzIuNSA0ODQuNUMzMDQuODMgNDY0LjE3IDI2MyA0NDIuMzMgMjA3IDQxOUMxMzcgMzkwLjMzIDg3LjgzIDM1OC4xNyA1OS41IDMyMi41QzMxLjE3IDI4Ni44MyAxNyAyNDQuMzMgMTcgMTk1QzE3IDE1NC4zMyAyOCAxMTkuNSA1MCA5MC41QzcyIDYxLjUgMTAxLjY3IDM5LjE3IDEzOSAyMy41QzE3Ni4zMyA3LjgzIDIxOC4zMyAwIDI2NSAwQzMxMyAwIDM1Mi44MyA1LjgzIDM4NC41IDE3LjVDNDE2LjE3IDI5LjE3IDQzOS44MyA0NC4xNyA0NTUuNSA2Mi41QzQ3MS4xNyA4MC44MyA0NzkgMTAwIDQ3OSAxMjBDNDc5IDE0My4zMyA0NjkuNjcgMTYyLjMzIDQ1MSAxNzdDNDMyLjMzIDE5MS42NyA0MDIuMzMgMTk5IDM2MSAxOTlDMzYxIDE3Ny42NyAzNTcgMTU2LjMzIDM0OSAxMzVDMzQxIDExMy42NyAzMjguODMgOTYgMzEyLjUgODJDMjk2LjE3IDY4IDI3NS4zMyA2MSAyNTAgNjFDMjE5LjMzIDYxIDE5NC42NyA2OC44MyAxNzYgODQuNUMxNTcuMzMgMTAwLjE3IDE0OCAxMjMgMTQ4IDE1M0MxNDggMTcxLjY3IDE1Mi41IDE4OSAxNjEuNSAyMDVDMTcwLjUgMjIxIDE4Ny4xNyAyMzYuODMgMjExLjUgMjUyLjVDMjM1LjgzIDI2OC4xNyAyNzAuMzMgMjg1IDMxNSAzMDNDMzgzLjY3IDMzMC4zMyA0MzIuODMgMzYxLjE3IDQ2Mi41IDM5NS41QzQ5Mi4xNyA0MjkuODMgNTA3IDQ3MS42NyA1MDcgNTIxQzUwNyA1NjMuNjcgNDk1LjgzIDYwMSA0NzMuNSA2MzNDNDUxLjE3IDY2NSA0MTkuNjcgNjg5LjgzIDM3OSA3MDcuNUMzMzguMzMgNzI1LjE3IDI5MCA3MzQgMjM0IDczNFpNNzk5IDczNEM3NDcuNjcgNzM0IDcwOC41IDcyMi4zMyA2ODEuNSA2OTlDNjU0LjUgNjc1LjY3IDY0MSA2MzQuNjcgNjQxIDU3Nkw2NDEgMjU2TDU2NiAyNTZMNTY2IDIwNUM1ODcuMzMgMjA1IDYwNi41IDIwMC44MyA2MjMuNSAxOTIuNUM2NDAuNSAxODQuMTcgNjU0IDE3NC4zMyA2NjQgMTYzQzY4NC42NyAxNDEgNzAwIDEwOCA3MTAgNjRMNzkzIDY0TDc5MyAxODhMOTIxIDE4OEw5MjEgMjU2TDc5MyAyNTZMNzkzIDU2NkM3OTMgNTk2IDc5OC4xNyA2MTggODA4LjUgNjMyQzgxOC44MyA2NDYgODM1LjY3IDY1MyA4NTkgNjUzQzg3Mi4zMyA2NTMgODg1IDY1Mi4xNyA4OTcgNjUwLjVDOTA5IDY0OC44MyA5MjAgNjQ2LjY3IDkzMCA2NDRMOTMwIDcwOUM5MTkuMzMgNzEzLjY3IDkwMi41IDcxOSA4NzkuNSA3MjVDODU2LjUgNzMxIDgyOS42NyA3MzQgNzk5IDczNFpNMTU4NCA3MjRMMTU4NCA2NzFMMTU5MCA2NzFDMTYxMiA2NzEgMTYyOS44MyA2NjcgMTY0My41IDY1OUMxNjU3LjE3IDY1MSAxNjY0IDYzMiAxNjY0IDYwMkwxNjY0IDMwNkMxNjY0IDI3OCAxNjU3LjY3IDI2MC4xNyAxNjQ1IDI1Mi41QzE2MzIuMzMgMjQ0LjgzIDE2MTUgMjQxIDE1OTMgMjQxTDE1ODkgMjQxTDE1ODkgMTg4TDE4MDAgMTg4TDE4MTMgMjU5TDE4MTggMjU5QzE4MzMuMzMgMjMxLjY3IDE4NTIuODMgMjEwLjgzIDE4NzYuNSAxOTYuNUMxOTAwLjE3IDE4Mi4xNyAxOTMxLjY3IDE3NSAxOTcxIDE3NUMyMDIzLjY3IDE3NSAyMDY0LjE3IDE5MC4zMyAyMDkyLjUgMjIxQzIxMjAuODMgMjUxLjY3IDIxMzUgMzAwLjY3IDIxMzUgMzY4TDIxMzUgNjAwQzIxMzUgNjMxLjMzIDIxNDAuMzMgNjUxIDIxNTEgNjU5QzIxNjEuNjcgNjY3IDIxNzguMzMgNjcxIDIyMDEgNjcxTDIyMDUgNjcxTDIyMDUgNzI0TDE5ODMgNzI0TDE5ODMgMzk1QzE5ODMgMzUyLjMzIDE5NzcuNSAzMTkuMTcgMTk2Ni41IDI5NS41QzE5NTUuNSAyNzEuODMgMTkzNS4zMyAyNjAgMTkwNiAyNjBDMTg4My4zMyAyNjAgMTg2NS41IDI2Ny4xNyAxODUyLjUgMjgxLjVDMTgzOS41IDI5NS44MyAxODMwLjMzIDMxNC44MyAxODI1IDMzOC41QzE4MTkuNjcgMzYyLjE3IDE4MTcgMzg3LjY3IDE4MTcgNDE1TDE4MTcgNjA2QzE4MTcgNjM0IDE4MjMuMTcgNjUxLjgzIDE4MzUuNSA2NTkuNUMxODQ3LjgzIDY2Ny4xNyAxODY1IDY3MSAxODg3IDY3MUwxODkxIDY3MUwxODkxIDcyNFpNMjUzNyA3MzRDMjQ1MS42NyA3MzQgMjM4Ny4xNyA3MDkuODMgMjM0My41IDY2MS41QzIyOTkuODMgNjEzLjE3IDIyNzggNTQ1LjY3IDIyNzggNDU5QzIyNzggMzY1IDIyOTkuNSAyOTQuMTcgMjM0Mi41IDI0Ni41QzIzODUuNSAxOTguODMgMjQ0Ni42NyAxNzUgMjUyNiAxNzVDMjU5OC42NyAxNzUgMjY1NS44MyAxOTUuMzMgMjY5Ny41IDIzNkMyNzM5LjE3IDI3Ni42NyAyNzYwIDMzNi42NyAyNzYwIDQxNkwyNzYwIDQ2N0wyNDMyIDQ2N0MyNDM0IDUzMy42NyAyNDQ2LjUgNTgyLjMzIDI0NjkuNSA2MTNDMjQ5Mi41IDY0My42NyAyNTI2LjY3IDY1OSAyNTcyIDY1OUMyNjA2IDY1OSAyNjM0IDY1MC44MyAyNjU2IDYzNC41QzI2NzggNjE4LjE3IDI2OTQuNjcgNTk4LjY3IDI3MDYgNTc2QzI3MTUuMzMgNTc4LjY3IDI3MjMuMzMgNTgzLjgzIDI3MzAgNTkxLjVDMjczNi42NyA1OTkuMTcgMjc0MCA2MDguNjcgMjc0MCA2MjBDMjc0MCA2MzcuMzMgMjczMyA2NTQuNjcgMjcxOSA2NzJDMjcwNSA2ODkuMzMgMjY4My4xNyA3MDQgMjY1My41IDcxNkMyNjIzLjgzIDcyOCAyNTg1IDczNCAyNTM3IDczNFpNMjYwNyA0MDNDMjYwNyAzNTIuMzMgMjYwMSAzMTIuNSAyNTg5IDI4My41QzI1NzcgMjU0LjUgMjU1Ni42NyAyNDAgMjUyOCAyNDBDMjUwMCAyNDAgMjQ3Ny44MyAyNTMuODMgMjQ2MS41IDI4MS41QzI0NDUuMTcgMzA5LjE3IDI0MzYgMzQ5LjY3IDI0MzQgNDAzWiIvPjxwYXRoIGZpbGw9IiNjOWE1NjciIGQ9Ik0xMTEzLjUgNzI0TDE0MDAuNSA3MjRDMTQ4OS4xNyA3MjQgMTUzMy41IDY3OS42NyAxNTMzLjUgNTkxTDE1MzMuNSAzMTNDMTUzMy41IDIyNC4zMyAxNDg5LjE3IDE4MCAxNDAwLjUgMTgwTDExMTMuNSAxODBDMTAyNC44MyAxODAgOTgwLjUgMjI0LjMzIDk4MC41IDMxM0w5ODAuNSA1OTFDOTgwLjUgNjc5LjY3IDEwMjQuODMgNzI0IDExMTMuNSA3MjRaTTEzODQgNDYyLjg4QzEzODQgNTQ2LjgzIDEzMjcuMTQgNjE0Ljg4IDEyNTcgNjE0Ljg4QzExODYuODYgNjE0Ljg4IDExMzAgNTQ2LjgzIDExMzAgNDYyLjg4QzExMzAgMzc4LjkzIDExODYuODYgMzEwLjg4IDEyNTcgMzEwLjg4QzEzMjcuMTQgMzEwLjg4IDEzODQgMzc4LjkzIDEzODQgNDYyLjg4WiIvPjwvc3ZnPg0K"},"accroche":"La Bourse, pierre après pierre","histoire":"","pastille":"","bouton":"Commencer","police":"Georgia, 'Times New Roman', serif","mascotte":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yIDQ2IDI0NCAxOTAiIHdpZHRoPSIyNDQiIGhlaWdodD0iMTkwIj48cGF0aCBkPSJNODQgMTg4VjIwOE0xMjAgMTg4VjIwOCIgc3Ryb2tlLXdpZHRoPSIxMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2U9IiNhODg0M2YiLz48ZWxsaXBzZSBjeD0iNzYiIGN5PSIyMTciIHJ4PSIxNiIgcnk9IjgiIGZpbGw9IiNhODg0M2YiLz48ZWxsaXBzZSBjeD0iMTI4IiBjeT0iMjE3IiByeD0iMTYiIHJ5PSI4IiBmaWxsPSIjYTg4NDNmIi8+PHBhdGggZD0iTTQ0IDgyUTQyIDYyIDY0IDYwTDEzNiA1N1ExNjAgNTcgMTYwIDgwTDE2NCAxNjZRMTY0IDE5MCAxNDAgMTkwTDY0IDE5MlE0MiAxOTIgNDIgMTY4WiIgZmlsbD0iI2M5YTU2NyIvPjxwYXRoIGQ9Ik00NCA4MlE0MiA2MiA2NCA2MEwxMzYgNTdRMTYwIDU3IDE2MCA4MEwxNjEgOThRMTAyIDExMCA0MyAxMDBaIiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIuMjQiLz48cGF0aCBkPSJNMTQ2IDYwUTE2MCA2MiAxNjAgODBMMTY0IDE2NlExNjQgMTkwIDE0MCAxOTBMMTI4IDE5MVExNTAgMTc4IDE0OCAxNTBaIiBmaWxsPSIjMDAwIiBvcGFjaXR5PSIuMTIiLz48cGF0aCBkPSJNNTYgMTUybDEyLTVNNjIgMTY2bDE2LTZNMTM4IDEzMmw5LTNNNTIgMTM0bDctMiIgc3Ryb2tlLXdpZHRoPSIyLjgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iLjYiIHN0cm9rZT0iI2E4ODQzZiIvPjxwYXRoIGQ9Ik00NCAxMDBRMTAyIDExMiAxNjEgOTgiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iLjQ1IiBzdHJva2U9IiNhODg0M2YiLz48ZWxsaXBzZSBjeD0iODIiIGN5PSIxMjQiIHJ4PSI3IiByeT0iOSIgZmlsbD0iIzFhMTAwOCIvPjxlbGxpcHNlIGN4PSIxMTgiIGN5PSIxMjQiIHJ4PSI3IiByeT0iOSIgZmlsbD0iIzFhMTAwOCIvPjxjaXJjbGUgY3g9Ijg0LjUiIGN5PSIxMjAuNSIgcj0iMi42IiBmaWxsPSIjZmZmIi8+PGNpcmNsZSBjeD0iMTIwLjUiIGN5PSIxMjAuNSIgcj0iMi42IiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTcwIDEwNlE4MiAxMDAgOTQgMTA1TTEwNiAxMDVRMTE4IDEwMCAxMzAgMTA2IiBzdHJva2U9IiMxYTEwMDgiIHN0cm9rZS13aWR0aD0iMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PGNpcmNsZSBjeD0iNjYiIGN5PSIxNDYiIHI9IjciIG9wYWNpdHk9Ii40IiBmaWxsPSIjYTg4NDNmIi8+PGNpcmNsZSBjeD0iMTM0IiBjeT0iMTQ2IiByPSI3IiBvcGFjaXR5PSIuNCIgZmlsbD0iI2E4ODQzZiIvPjxwYXRoIGQ9Ik04OSAxNDVRMTAwIDE1OCAxMTEgMTQ1IiBzdHJva2U9IiMxYTEwMDgiIHN0cm9rZS13aWR0aD0iMy44IiBmaWxsPSJub25lIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNNDQgMTMyUTE0IDE0NiAxMiAxNzYiIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iMTEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlPSIjYTg4NDNmIi8+PGNpcmNsZSBjeD0iMTIiIGN5PSIxNzgiIHI9IjEwIiBmaWxsPSIjYTg4NDNmIi8+PHBhdGggZD0iTTE2MCAxMzJRMTk4IDEyOCAxOTYgODgiIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iMTEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlPSIjYTg4NDNmIi8+PGNpcmNsZSBjeD0iMTk2IiBjeT0iODAiIHI9IjEwIiBmaWxsPSIjYTg4NDNmIi8+PHBhdGggZD0iTTIxMiA2NlEyMjEgODAgMjE0IDk1TTIyMCA1OVEyMzQgODAgMjIyIDEwMSIgc3Ryb2tlLXdpZHRoPSIzLjIiIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlPSIjYzlhNTY3Ii8+PC9zdmc+DQo=","tailles":{"mascotteLargeur":220,"mascotteHauteur":172,"nom":56,"motLargeur":240}},
    versMoi: Object.freeze({ texte: "Ma progression est dans Moi" }),
    graphe: Object.freeze({ aide: "Touche ou glisse sur la courbe pour lire une autre date (flèches au clavier).", seances: "séances", bornes: "Sur la période, au plus haut {haut}, au plus bas {bas}.", coursDepuis: "Cours depuis le {date}", coursSeances: "Cours, {n} séances", poids: "Poids", enHausse: "en hausse", enBaisse: "en baisse", stable: "stable", douzeMois: "12 derniers mois", indice: "Indice", valeur: "Valeur", verse: "Versé", ecart: "Écart", cloture: "Clôture", depuisDebut: "Depuis le début de la période", debut: "Début de la période" }),
    progression: Object.freeze({ relie: "La progression de cet appareil est dans ton compte.", aJour: "Ta progression est à jour dans ton compte.", annuler: "Annuler", fermer: "Fermer", question: "Cet appareil porte une autre progression que celle de ton compte.",
      compte: "Garder celle de mon compte", reunir: "Réunir les deux", tard: "Plus tard", relier: "Relier cette progression", nonRelie: "Cet appareil n’est pas relié à ton compte.",
      annule: "Annulé. Cet appareil n’est plus relié à ton compte.", nonGardee: "Ton compte n’a pas pu garder ta progression. Elle reste sur cet appareil.", tropTard: "Trop tard pour annuler : ton compte a changé depuis." }),
    barre: Object.freeze({
      reglage: {"entrees":[{"id":"parcours","mot":"Apprendre","court":"Apprendre","icone":"assise","chemin":"/formation/","svg":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"\u003e\u003crect x=\"2\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/\u003e\u003crect x=\"9\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/\u003e\u003crect x=\"16\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/\u003e\u003crect x=\"5.5\" y=\"10\" width=\"6\" height=\"5\" rx=\"1\"/\u003e\u003crect x=\"12.5\" y=\"10\" width=\"6\" height=\"5\" rx=\"1\"/\u003e\u003crect x=\"9\" y=\"4\" width=\"6\" height=\"5\" rx=\"1\"/\u003e\u003c/svg\u003e"},{"id":"marche","mot":"Marché","court":"Marché","icone":"marche","chemin":"/invest/?u=invest\u0026go=market","svg":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"\u003e\u003cpath d=\"M5 20V11M12 20V5M19 20v-7\"/\u003e\u003c/svg\u003e"},{"id":"stone","mot":"Guide","court":"Guide","icone":"pierre","chemin":"/","svg":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"\u003e\u003cpath d=\"M7.2 20c-1.7 0-2.8-1.2-2.7-2.8l.6-8.4C5.3 6.3 6.8 4.5 9 4.2l3.6-.4c2.1-.2 3.9 1.2 4.3 3.3l1.5 9.5c.3 1.8-.8 3.2-2.6 3.4z\"/\u003e\u003cpath d=\"M9.8 11.2v1.1M14.2 11.2v1.1M10.2 15c1.1.7 2.5.7 3.6 0\"/\u003e\u003c/svg\u003e"},{"id":"portefeuille","mot":"Portefeuille","court":"Portefeuille","icone":"portefeuille","chemin":"/invest/?u=invest\u0026go=portfolio","svg":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"\u003e\u003cpath d=\"M4 7h15a1 1 0 0 1 1 1v11H5a1 1 0 0 1-1-1z\"/\u003e\u003cpath d=\"M4 7V6a1 1 0 0 1 1-1h11\"/\u003e\u003ccircle cx=\"16\" cy=\"13.5\" r=\"1\"/\u003e\u003c/svg\u003e"},{"id":"espace","mot":"Moi","court":"Moi","icone":"silhouette","chemin":"/moi/","svg":"\u003csvg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"\u003e\u003ccircle cx=\"12\" cy=\"8.4\" r=\"3.7\"/\u003e\u003cpath d=\"M4.6 20c.8-4 3.7-6.1 7.4-6.1s6.6 2.1 7.4 6.1\"/\u003e\u003c/svg\u003e"}]},
      secours: Object.freeze({ entrees: Object.freeze([
        Object.freeze({ id: "accueil", mot: "Accueil", court: "Accueil", icone: "maison", chemin: "/" }),
        Object.freeze({ id: "parcours", mot: "Apprendre", court: "Apprendre", icone: "assise", chemin: "/formation/" }),
        Object.freeze({ id: "portefeuille", mot: "Portefeuille", court: "Portefeuille", icone: "portefeuille", chemin: "/?u=invest&go=portfolio" }),
        Object.freeze({ id: "marche", mot: "Marché", court: "Marché", icone: "marche", chemin: "/?u=invest&go=market" }),
        Object.freeze({ id: "espace", mot: "Moi", court: "Moi", icone: "clevoute", chemin: "/moi/" })
      ]) }),
      site: "https://stoneinvest.ci",
      donnees: Object.freeze({ phrase: "Tes portefeuilles sont enregistrés dans un tableau Google Sheets à toi. Le peu que Stone garde de son côté est écrit dans la page {lien}.", mot: "Confidentialité", chemin: "/guides/confidentialite-invest.html" }),
      liaison: Object.freeze({ accueil: "sortie", parcours: "sortie", stone: "sortie", portefeuille: "ecran", marche: "ecran", espace: "sortie" }),
      ecrans: Object.freeze({ portefeuille: Object.freeze(["portfolio", "follow", "me"]), marche: Object.freeze(["market", "analyse"]), espace: Object.freeze([]) }),
      
      nomsPastilles: Object.freeze({ me: "Réglages" }),
      lecteurMasque: Object.freeze(["espace"]),
      pastilles: "Les écrans de cette rubrique"
    }),
    themeCoque: Object.freeze({ recu: "STONE_STARTER_PWA_THEME", envoye: "STONE_STARTER_PWA_THEME_SET", navigue: "STONE_STARTER_PWA_NAVIGATE", titre: "STONE_STARTER_PWA_TITLE", sorties: Object.freeze(["/", "/formation/", "/blog/", "/moi/"]) }),
    blog: Object.freeze({ nom: "Blog Stone", adresse: "https://stoneinvest.ci/blog/", flux: "https://stoneinvest.ci/blog/feed.xml", parutions: "https://stoneinvest.ci/blog/parutions.json", parutionsJours: 30, nouveautes: Object.freeze({ fil: "https://stoneinvest.ci/nouveautes.json", reglage: "https://stoneinvest.ci/nouveautes-reglage.json", origine: "https://stoneinvest.ci", max: 12 }), cle: "stone.blog.derniere-ouverture", delaiMs: 6000, nouveau: "Nouveau contenu" }),
    choix: Object.freeze({ recentsMax: 5, cleRecents: "stone.choix.recents", titre: "Choisir une société", recherche: "Cherche un nom ou un code", recents: "Récents", autres: "Autres pays", vide: "Aucune société ne correspond à cette recherche.", aucune: "Choisir une société",
      pays: Object.freeze([["CI", "Côte d’Ivoire", "C"], ["BJ", "Bénin", "B"], ["BF", "Burkina Faso", "BF"], ["GW", "Guinée-Bissau", "G"], ["ML", "Mali", "M"], ["NE", "Niger", "N"], ["SN", "Sénégal", "S"], ["TG", "Togo", "T"]]) }),
    absent: String.fromCharCode(8212),
    unites: Object.freeze({ milliard: Object.freeze({ seuil: 1e9, libelle: "Md" }), million: Object.freeze({ seuil: 1e6, libelle: "M" }) }),
    aliasTitres: Object.freeze({"SONATEL":"SNTS","SGBCI":"SGBC","SOCIETE GENERALE CI":"SGBC","SAPH":"SPHC","BOA COTE D IVOIRE":"BOAC","NSIA BANQUE COTE D IVOIRE":"NSBC","NSIA BANQUE CI":"NSBC","CORIS BANK INTERNATIONAL BF":"CBIBF","CORIS BANK INTERNATIONAL":"CBIBF","TOTAL CI":"TTLC","SMB":"SMBC","BOLLORE AFRICA LOGISTICS CI":"SDSC","BRIDGE BANK CI":"BBGC","BRIDGE BANK GROUP CI":"BBGC","ORANGE CI":"ORAC","ORANGE COTE D IVOIRE":"ORAC","ECOBANK CI":"ECOC","ECOBANK COTE D IVOIRE":"ECOC","SIB":"SIBC","SODECI":"SDCC","CIE CI":"CIEC","SITAB":"STBC","SOLIBRA":"SLBC","SOGB":"SOGC","PALM CI":"PALC","UNIWAX":"UNXC","NESTLE CI":"NTLC","TOTAL SENEGAL":"TTLS","BICI CI":"BICC","VIVO ENERGY CI":"SHEC","ONATEL BF":"ONTBF","ORANGE BURKINA FASO":"ONTBF"}),
    exportCouleurs: Object.freeze({ fond: "#FFFFFF" })
  });
  var ICON = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/></svg>',
    market: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-6"/></svg>',
    follow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a5 5 0 0 0-5 5v3l-2 4h14l-2-4V9a5 5 0 0 0-5-5zM10 19a2 2 0 0 0 4 0"/></svg>',
    analyse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 12V4M12 12l5.6 5.6"/></svg>',
    me: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7h6M9 10.5h4"/></svg>',
    loupe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg>',
    coche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><path d="M4 7.5V17a2 2 0 0 0 2 2h12a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5z"/><circle cx="15.5" cy="13.5" r="1.1"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 10l5 5 5-5"/></svg>'
  };
  var NAV = [
    { id: "portfolio", label: "Mon portefeuille", short: "Portefeuille", icon: "home", reader: true, lot: 1, text: "Ton portefeuille, tes lignes et ce qui a bougé arrivent au lot 1." },
    { id: "market", label: "Marché", short: "Marché", icon: "market", reader: true, lot: 3, text: "La séance, les indices et la liste des titres arrivent au lot 3." },
    { id: "follow", label: "À suivre", short: "À suivre", icon: "follow", reader: false, lot: 5, text: "Alertes, calendrier, objectifs et règles arrivent au lot 5." },
    { id: "analyse", label: "Analyse", short: "Analyse", icon: "analyse", reader: false, lot: 6, text: "Conseiller, points de revue, radar et lecture IA arrivent au lot 6." },
    { id: "me", label: "Réglages", short: "Réglages", icon: "me", reader: false, lot: 7, text: "Tes portefeuilles, le partage et l’affichage arrivent au lot 7." }
  ];
  var S = { phase: "loading", tab: "portfolio", theme: "", reader: false, data: null, error: null, sheetOpen: false, sub: null };
  var root = document.getElementById("root");
  var NEXT = window.NEXT = { state: S, nav: NAV, screens: {}, refresh: function () { refresh(); }, redessiner: function () { if (S.phase === "onboarding") render(); else refresh(); }, toast: function (m) { toast(m); } };
  NEXT.clean = function (s) { var B = String.fromCharCode(92), D = "[" + String.fromCharCode(8212) + String.fromCharCode(8211) + "]", L = "A-Za-z" + String.fromCharCode(192) + "-" + String.fromCharCode(255), spaced = new RegExp("([^" + B + "s:(])" + B + "s" + D + B + "s(?!F(?:" + B + "s|$|[.,)])|%|[).,])", "g"), glued = new RegExp("([" + L + "])" + D + "(?=[" + L + "])", "g"), W = new RegExp(B + "bof" + "ficiel(le)?(s)?" + B + "b", "gi"); return String(s == null ? "" : s).replace(spaced, "$1, ").replace(glued, "$1, ").replace(W, function (m, f, p) { return (m.charAt(0) === "O" ? "P" : "p") + "ubli" + String.fromCharCode(233) + (f ? "e" : "") + (p ? "s" : ""); }).replace(new RegExp(B + "s+([,.])", "g"), "$1").replace(/export privé du /g, "relevé du ").replace(/export du (?=\d)/g, "relevé du ").replace(/export privé/g, "relevé").replace(/\bPayout de /g, "Part distribuée de ").replace(/\(le payout\)/g, "(la part distribuée)").replace(/date d’export non connue/g, "date du relevé non connue").replace(/Le coffre de fondamentaux est introuvable ou n’est pas partagé/g, "Les données de fondamentaux sont introuvables ou ne sont pas partagées").replace(/ Coffre : /g, " Données : ").replace(/PAS_DE_DIVIDENDE/g, "pas de dividende versé").replace(/EXERCICE_ANCIEN/g, "comptes trop anciens").replace(/COUSSIN_MANQUANT/g, "réserves pas encore dans Stone"); };
  NEXT.MOTS = [["Cours", "le prix d’une action au dernier échange."], ["Séance", "une journée de bourse, de l’ouverture à la clôture."], ["Clôture", "le dernier prix de la séance."], ["PRU", "le prix de revient unitaire : ce qu’une action a coûté en moyenne, frais compris."], ["Plus-value latente", "le gain sur le papier, tant que la ligne n’est pas vendue."], ["Rendement", "ce que le dividende rapporte par an, en pourcentage du prix de l’action. Brut : avant l’impôt sur le dividende. Net : après."], ["PER", "le prix divisé par le bénéfice par action : à peu près le nombre d’années de bénéfices payées."], ["ROE", "ce que la société gagne pour 100 F de ses fonds propres (l’argent mis par ses actionnaires)."], ["Indice", "un chiffre qui résume la bourse, par exemple le BRVM Composite."], ["Liquidités", "l’argent disponible, pas encore placé en titres."], ["ROA", "ce que la société gagne pour 100 F de tout ce qu’elle possède."], ["MM 20 / MM 50", "moyenne des 20 (ou 50) derniers cours de clôture : elle lisse la courbe."], ["RSI", "un chiffre de 0 à 100 : au-dessus de 70, beaucoup de hausse récente ; sous 30, beaucoup de baisse."], ["Support", "un prix sous lequel le cours s’est souvent arrêté de baisser."], ["Résistance", "un prix que le cours a souvent eu du mal à dépasser."], ["Fibonacci", "des niveaux de repère entre un plus bas et un plus haut (38,2 %, 50 %, 61,8 %), pas des prévisions."], ["Bollinger", "une bande autour de la moyenne mobile : large quand le cours bouge beaucoup, serrée quand il est calme."], ["Part distribuée", "la part du bénéfice que la société verse en dividende aux actionnaires."], ["Avis d’opéré", "le document de la SGI qui confirme un achat ou une vente : titre, quantité, prix, frais."]];
  NEXT.motsOuvert = false;
  NEXT.nomSociete = function (n) {
    var t = String(n == null ? "" : n).replace(/\s+/g, " ").trim(); if (!t) return "";
    t = t.replace(/\s*_\s*ex\s+(.+)$/i, " (ex $1)").replace(/\(\s*ex\s+([^)]*?)\s*\)/i, "(ex $1)").replace(/\s*_\s*/g, " - ").replace(/\s+/g, " ").trim();
    t = t.replace(/^BANK OF AFRICA ML\b/i, "BANK OF AFRICA MALI").replace(/^BANK OF AFRICA BN\b/i, "BANK OF AFRICA BENIN");
    var cap = t.replace(/\(ex /g, "(EX ");
    if (cap === cap.toUpperCase() && /[A-Z]{3,}/.test(cap)) {
      var ACC = { COTE: "Côte", BENIN: "Bénin", SENEGAL: "Sénégal", NESTLE: "Nestlé", BERNABE: "Bernabé", BOLLORE: "Bolloré", SOCIETE: "Société", GENERALE: "Générale", ELECTRICITE: "Électricité", ENERGIE: "Énergie" };
      var KEEP = { CI: 1, BOA: 1, NSIA: 1, SGB: 1, SIB: 1, SMB: 1, BICI: 1, BIIC: 1, CFAO: 1, CIE: 1, SOGB: 1, SAPH: 1, SA: 1, SAS: 1, SGBCI: 1, BRVM: 1, UEMOA: 1, BF: 1, BN: 1, NEI: 1, CEDA: 1, SITAB: 1, SODECI: 1 };
      var SMALL = { DE: 1, DU: 1, DES: 1, ET: 1, LA: 1, LE: 1, LES: 1, OF: 1, EX: 1, D: 1, L: 1 };
      t = cap.replace(/[A-Z0-9ÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ]+/g, function (w, off) { if (KEEP[w] || /[0-9]/.test(w)) return w; if (ACC[w]) return ACC[w]; if (SMALL[w] && off > 0) return w.toLowerCase(); return w.charAt(0) + w.slice(1).toLowerCase(); }).replace(/'/g, "’");
    }
    return t;
  };
  NEXT.motsCarte = function () {
    var e = function (x) { return String(x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
    return '<details class="card mots" data-k="mots-comprendre"' + (NEXT.motsOuvert ? " open" : "") + '><summary>Mots pour comprendre</summary><dl class="mots-l">' + NEXT.MOTS.map(function (m) { var DP = window.STONE_PARCOURS_DONNEES, lien = DP && DP.mots && DP.mots[m[0]] ? '<a class="btn lien comprendre" href="' + e(DP.mots[m[0]]) + '" target="_top" data-comprendre="' + e(m[0]) + '">' + e(DP.libelles.comprendre) + '</a>' : ""; return '<div><dt>' + e(m[0]) + '</dt><dd>' + e(m[1]) + '</dd>' + lien + '</div>'; }).join("") + '</dl></details>';
  };
  document.addEventListener("toggle", function (ev) { var t = ev.target; if (t && t.getAttribute && t.getAttribute("data-k") === "mots-comprendre") NEXT.motsOuvert = !!t.open; }, true);
  NEXT.aideOuverte = {};
  NEXT.aide = function (cle, texte, titre, kTexte) {
    var e = function (x) { return String(x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
    return '<details class="aide" data-k="aide-' + e(cle) + '" data-aide="' + e(cle) + '"' + (NEXT.aideOuverte[cle] ? " open" : "") + '><summary><span class="aide-q" aria-hidden="true">?</span><span>' + e(titre || NEXT.txt.aide) + '</span></summary><p class="aide-t"' + (kTexte ? ' data-k="' + e(kTexte) + '"' : "") + '>' + e(texte) + '</p></details>';
  };
  document.addEventListener("toggle", function (ev) { var t = ev.target; if (t && t.getAttribute && t.getAttribute("data-aide")) NEXT.aideOuverte[t.getAttribute("data-aide")] = !!t.open; }, true);
  NEXT.regles = function () { var d = NEXT.state.data || {}; return Array.isArray(d.rules) ? d.rules : null; };
  NEXT.recevoirRegles = function (d, id, reponse) {
    if (reponse && Array.isArray(reponse.rules)) d.rules = reponse.rules.slice(); else if (id === "ALL") d.rules = []; else if (String(d.portfolioId || "") !== id) d.rules = null;
  };
  NEXT.localDay = function () { var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); };
  NEXT.division = function (t, jour) {
    var l = (((NEXT.state || {}).data || {}).portfolio || {}).positions || [], x = l.filter(function (p) { return p && p.divisionAPrendre && String(p.ticker).toUpperCase() === String(t || "").toUpperCase(); })[0], d = x ? x.divisionAPrendre : null;
    return d && (!jour || String(jour) >= String(d.date)) ? d : null;
  };
  NEXT.divisions = function () { return ((((NEXT.state || {}).data || {}).portfolio || {}).positions || []).filter(function (p) { return p && p.divisionAPrendre && Number(p.quantity) > 0; }); };
  NEXT.sessionGain = function (q, qty, pts, prevReal) {
    if (!q) return null; var c = Number(q.close);
    if (!(c > 0)) return null;
    var v = q.variationPct, prev = 0, pct = null;
    if (v !== null && v !== undefined && v !== "" && isFinite(Number(v)) && Number(v) > -100) { pct = Number(v); prev = c / (1 + pct / 100);
      if (Number(prevReal) > 0 && Math.abs((c / Number(prevReal) - 1) * 100 - pct) <= 0.006) prev = Number(prevReal); }
    else if (pts && pts.length > 1 && q.date && pts[pts.length - 1].d === q.date && Number(pts[pts.length - 2].c) > 0) { prev = Number(pts[pts.length - 2].c); pct = (c / prev - 1) * 100; }
    if (!(prev > 0)) return null;
    var n = Number(qty) > 0 ? Number(qty) : 0;
    var gap = Math.round(c - prev);
    return { pct: pct, prev: prev, close: c, gap: gap, total: n * gap, base: n * prev, qty: n };
  };

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function net(cle, payload) { return window.stoneAppels.appeler(cle, payload); }

  function fromServer(v) { return v === "nuit" ? "dark" : v === "clair" || v === "sable" ? "light" : ""; }
  function systemTheme() { return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
  function currentTheme() { return document.documentElement.getAttribute("data-theme") || systemTheme(); }
  function applyTheme(t) { if (t === "dark" || t === "light") { S.theme = t; document.documentElement.setAttribute("data-theme", t); } }

  NEXT.recevoirTheme = function (t) { var avant = document.documentElement.getAttribute("data-theme"); applyTheme(t); if (avant !== t && S.phase === "ready") render(); };
  NEXT.ongletOuvert = function () { var n = NAV.filter(function (x) { return x.id === S.tab; })[0] || NAV[0]; return n.id === "portfolio" ? "mon portefeuille" : n.label; };

  function barreEntrees() {
    var B = CFG.barre, R = B.reglage && typeof B.reglage === "object" ? B.reglage : B.secours;
    return R.entrees.filter(function (e) { return B.liaison[e.id]; });
  }
  function entreeDeEcran(tab) {
    var B = CFG.barre, es = barreEntrees();
    for (var i = 0; i < es.length; i++) { var l = B.ecrans[es[i].id]; if (l && l.indexOf(tab) >= 0) return es[i].id; }
    return "";
  }
  function ecranNav(id) { return NAV.filter(function (n) { return n.id === id; })[0]; }
  function adresseSite(chemin) { try { return new URL(chemin, CFG.barre.site).href; } catch (e) { return CFG.barre.site; } }
  NEXT.motsProgression = function () { return CFG.progression; };
  NEXT.motsGraphe = function () { return CFG.graphe; };
  NEXT.graphe = (function () {
    var reg = {}, fabr = {}, appui = null;
    function obj(c) { var k = c.getAttribute("data-graphe"); return fabr[k] ? c.__g || (c.__g = fabr[k](c)) : reg[k]; }
    function vers(c, i) { var o = obj(c); if (!o) return; var k = Math.max(0, Math.min(o.n - 1, i)); o.cur = k; o.montre(k); }
    function graduer(lo, hi) {
      var brut = (hi - lo) / 3 || 1, k = Math.pow(10, Math.floor(Math.log(brut) / Math.LN10)), pas = [1, 2, 2.5, 5, 10].map(function (z) { return z * k; }).filter(function (z) { return z >= brut * 0.999; })[0];
      var a = Math.floor(lo / pas + 1e-9) * pas, b = Math.ceil(hi / pas - 1e-9) * pas, l = [], v; for (v = a; v <= b + pas / 2; v += pas) l.push(Math.abs(v) < pas / 1e6 ? 0 : v); return { lo: a, hi: b, l: l };
    }
    function cible(e) { return e.target && e.target.closest ? e.target.closest("[data-graphe]") : null; }
    function doigt(c, e) { var o = obj(c); if (o) vers(c, o.index(e.clientX, c, e)); }
    document.addEventListener("pointerdown", function (e) { var c = cible(e); if (c) { appui = c; doigt(c, e); } });
    document.addEventListener("pointermove", function (e) { var c = cible(e); if (c && (e.pointerType === "mouse" || appui === c)) doigt(c, e); });
    ["pointerup", "pointercancel"].forEach(function (t) { document.addEventListener(t, function () { appui = null; }); });
    document.addEventListener("keydown", function (e) {
      var c = cible(e); if (!c) return; var o = obj(c); if (!o) return;
      var k = e.key, pas = Math.max(1, Math.round(o.n / 20)), i = o.cur;
      if (k === "ArrowLeft" || k === "ArrowDown") i -= 1; else if (k === "ArrowRight" || k === "ArrowUp") i += 1; else if (k === "PageUp") i -= pas; else if (k === "PageDown") i += pas; else if (k === "Home") i = 0; else if (k === "End" || k === "Escape") i = o.n - 1; else return;
      e.preventDefault(); vers(c, i);
    });
    return { graduer: graduer, type: function (nom, f) { fabr[nom] = f; }, pose: function (conteneur, o) { o.cur = o.depart >= 0 ? o.depart : o.n - 1; reg[conteneur.getAttribute("data-graphe")] = o; o.montre(o.cur); } };
  })();
  NEXT.versMoi = function () { var m = barreEntrees().filter(function (x) { return x.id === "espace"; })[0]; return { texte: CFG.versMoi.texte, adresse: adresseSite(m ? m.chemin : "/moi/") }; };
  function membre() { try { return localStorage.getItem("STONE_PWA_MEMBRE") === "1"; } catch (x) { return false; } }
  function barreHtml(e, long) {
    var B = CFG.barre, mot = long ? e.mot : e.court, ico = e.svg ? e.svg.replace("<svg", '<svg aria-hidden="true"') : ICON.home, role = B.liaison[e.id];
    if (role === "sortie" || window.STONE_VISITEUR) {
      if (S.reader && B.lecteurMasque.indexOf(e.id) >= 0) return "";
      var attr = e.id === "accueil" ? "data-accueil" : e.id === "espace" ? "data-moi" : e.id === "stone" ? "data-stone" : e.id === "parcours" ? "data-apprendre" : e.id === "marche" ? "data-sortie aria-current=\"page\"" : "data-sortie";
      return '<a class="tab tab-sortie" ' + attr + ' data-barre="' + esc(e.id) + '" href="' + esc(window.STONE_VISITEUR && e.id === "marche" && !membre() ? window.STONE_PUBLIC.adresses.marche : adresseSite(e.chemin)) + '" target="_top" aria-label="' + esc(e.mot) + '">' + ico + '<span>' + esc(mot) + '</span></a>';
    }
    var ec = (B.ecrans[e.id] || []).map(ecranNav).filter(Boolean), ok = ec.filter(function (n) { return !S.reader || n.reader; });
    if (!ec.length) return "";
    var cur = ec.some(function (n) { return n.id === S.tab; }) ? ' aria-current="page"' : "";
    return '<button type="button" class="tab" data-nav="' + ec[0].id + '" data-barre="' + esc(e.id) + '"' + cur + (ok.length ? "" : " hidden") + '>' + ico + '<span>' + esc(mot) + '</span></button>';
  }
  function pastillesHtml() {
    var id = entreeDeEcran(S.tab); if (!id) return "";
    var ec = (CFG.barre.ecrans[id] || []).map(ecranNav).filter(function (n) { return n && (!S.reader || n.reader); });
    if (ec.length < 2) return "";
    return '<div class="pastilles" role="group" aria-label="' + esc(CFG.barre.pastilles) + '">' + ec.map(function (n) { return '<button type="button" class="pastille" data-nav="' + n.id + '"' + (S.tab === n.id ? ' aria-current="page"' : "") + '>' + esc(CFG.barre.nomsPastilles[n.id] || n.short) + '</button>'; }).join("") + '</div>';
  }
  NEXT.sortir = function (adresse) {
    var p = window.STONE_STARTER_PWA_EMBED === true && window.STONE_STARTER_FRAME && window.STONE_STARTER_FRAME.envoyer, chemin = "";
    try { chemin = new URL(adresse, "https://x.invalid/").pathname; } catch (e) { return false; }
    if (!p || !CFG.themeCoque.sorties.some(function (s) { return s === "/" ? chemin === "/" : chemin.indexOf(s) === 0; })) return false;
    return window.STONE_STARTER_FRAME.envoyer(CFG.themeCoque.navigue, { vers: adresse });
  };

  function barreAttente() {
    if (barreCoque) return "";
    var es = barreEntrees();
    var eteint = function (h) { return h.replace(/<button type="button" class="(tab|plus)/g, '<button type="button" disabled class="$1'); };
    return '<nav class="barre-attente" aria-label="Navigation principale">' + eteint(es.map(function (e) { return barreHtml(e, false); }).join("")) + '</nav>';
  }
  function animAttr(A) {
    if (!A || !A.style || A.style === "aucune") return "";
    return ' data-anim="' + esc(A.style) + '" data-rebond="' + (A.rebond ? "1" : "0") + '"';
  }
  function animVars(A) {
    if (!A || !A.style || A.style === "aucune") return "";
    if (A.style === "salue" && A.salue) return ' style="--st-duree:' + Number(A.salue.duree) + 's;--st-angle:' + Number(A.salue.angle) + 'deg;--st-clignement:' + Number(A.salue.clignement) + 's"';
    return ' style="--anim-duree:' + Number(A.duree) + 's;--anim-amp:' + Number(A.amplitude) + 'px;--anim-incl:' + Number(A.inclinaison) + 'deg"';
  }
  function mascotteHtml(O) {
    var t = O.tailles, st = t ? ' style="width:' + t.mascotteLargeur + 'px;height:' + t.mascotteHauteur + 'px;max-width:100%"' : "";
    if (O.animation && O.animation.style === "salue" && O.animation.salue && O.animation.salue.svg) return O.animation.salue.svg.replace("<svg ", '<svg class="ouv-mascotte st-anime" aria-hidden="true" focusable="false"' + st + " ");
    return '<img class="ouv-mascotte"' + animAttr(O.animation) + ' src="' + esc(O.mascotte) + '" width="' + (t ? t.mascotteLargeur : 56) + '" height="' + (t ? t.mascotteHauteur : 56) + '"' + st + ' alt="">';
  }
  function ouvertureHtml(avecBouton) {
    var O = CFG.ouverture; if (!O || typeof O !== "object") return "";
    return '<section class="ouv" data-ouverture' + animVars(O.animation) + ' aria-label="' + esc(O.nom) + '">' + mascotteHtml(O) +
      (O.mot ? '<h1 class="ouv-nom ouv-mot"' + (O.tailles && O.tailles.motLargeur ? ' style="--ouv-mot-l:' + O.tailles.motLargeur + 'px"' : "") + '><img class="ouv-mot-clair" src="' + esc(O.mot.clair) + '" alt="' + esc(O.nom) + '"><img class="ouv-mot-sombre" src="' + esc(O.mot.sombre) + '" alt="' + esc(O.nom) + '"></h1>' : '<h1 class="ouv-nom" style="font-family:' + esc(O.police) + (O.tailles ? ";font-size:" + O.tailles.nom + "px" : "") + '">' + esc(O.nom) + '</h1>') + (O.produit ? '<p class="ouv-produit">' + esc(O.produit) + '</p>' : "") + '<p class="ouv-accroche">' + esc(O.accroche) + '</p>' +
      (O.histoire ? '<p class="ouv-histoire">' + esc(O.histoire) + '</p>' : "") + (O.pastille ? '<p class="ouv-pastille">' + esc(O.pastille) + '</p>' : "") +
      (avecBouton ? '<button type="button" class="btn primary ouv-bouton" data-ouverture-bouton>' + esc(O.bouton) + '</button>' : "") + '</section>';
  }
  function skeleton() {
    return '<div class="app"><div class="content"><div class="content-in">' + ouvertureHtml(false) + '<div data-attente="ecran">' + (window.STONEAttente ? window.STONEAttente.squelette("ecran") : '<div class="skel" role="status" aria-label="Chargement en cours"></div>') + '</div></div></div>' + barreAttente() + '</div>';
  }

  var ACCES = Object.freeze({
    titre: "Accès indisponible", reference: "Référence : ",
    sansReessai: /^SHARE_(?!UNAVAILABLE)/,
    codes: Object.freeze({
      AUTH_REQUIRED: "Ta session Google a expiré ou n’est pas active. Reconnecte-toi, puis réessaie.",
      STORAGE_UNAVAILABLE: "Ton espace privé ne répond pas pour le moment.",
      STORAGE_MISSING: "Ton espace privé est introuvable.",
      SCHEMA_INVALID: "Ton espace privé n’a pas le format attendu.",
      SPACE_DELETING: "La suppression de ton espace n’est pas finie. Réessaie dans une minute, Stone la termine.",
      FORBIDDEN: "Ce compte Google n’a pas accès à cet espace.",
      SHARE_UNAVAILABLE: "Ce portefeuille ne t’est pas encore accessible. Demande à la personne qui le gère de le partager avec ton compte Google dans Google Drive, puis rouvre le lien.",
      SHARE_NOT_FOR_YOU: "Ce portefeuille a été partagé avec un autre compte Google. Connecte-toi avec le compte auquel il est destiné.",
      SHARE_REVOKED: "Le partage de ce portefeuille a été retiré.",
      SHARE_INVALID: "Lien de partage invalide.",
      SHARE_OWN_SPACE_EXISTS: "Tu as déjà ton propre espace Stone sur ce compte : le partage en lecture n’y est pas encore proposé."
    })
  });
  function errorView(err) {
    var m = window.STONE_NET.message(err || { kind: "network" }, 0);
    var connu = err && ACCES.codes[err.code], ref = err && /^[A-Za-z0-9_-]{4,40}$/.test(String(err.incident || "")) ? ACCES.reference + err.incident + "." : "";
    if (connu) m = { title: ACCES.titre, text: connu, canRetry: !ACCES.sansReessai.test(err.code) };
    var retry = m.canRetry ? '<button type="button" class="btn primary" data-retry>'+NEXT.txt.reessayer+'</button>' : "";
    return '<div class="app"><div class="content"><div class="content-in"><section class="card state" role="alert"><h2>' + esc(m.title) + '</h2><p>' + esc(m.text || "") + '</p>' + (ref ? '<p data-incident>' + esc(ref) + '</p>' : "") + retry + '</section></div></div></div>';
  }

  function donneesHtml() { var d = CFG.barre.donnees; return esc(d.phrase).replace("{lien}", '<a href="' + esc(adresseSite(d.chemin)) + '" target="_blank" rel="noopener" data-k="confidentialite">' + esc(d.mot) + '</a>'); }
  var CREATION = Object.freeze({
    surtitre: "Bienvenue", titre: "Bienvenue",
    nomDefaut: "Mon espace", portefeuilleDefaut: "Mon portefeuille", longueurMax: 80,
    bouton: "Envoie ton relevé", sansReleve: "Je n’ai pas mon relevé", fichiers: "application/pdf,image/*,.csv,.xls,.xlsx,.txt,text/csv,application/vnd.ms-excel",
    attente: "Création de ton espace privé… cela peut prendre une minute.",
    suppressionFinie: "Ton ancien espace est effacé. Pour finir, supprime le fichier vidé dans ton Google Drive.", suppressionReste: "Ton ancien espace est fermé, mais tout n’est pas effacé.", ouvrirFichier: "Ouvrir le fichier",
    nomRequis: "Écris ton prénom ou ton nom.", echec: "Création impossible. Réessaie dans un instant : si ton espace a déjà été créé, il s’ouvrira.", delaiMs: 90000
  });
  var C = { nom: CREATION.nomDefaut, portefeuille: CREATION.portefeuilleDefaut, occupe: false, message: "", apres: null };
  function avisSuppression() {
    var x = (S.data || {}).suppression, lien = function (u) { return /^https:\/\/docs\.google\.com\/spreadsheets\/d\//.test(String(u || "")) ? ' <a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(CREATION.ouvrirFichier) + '</a>' : ""; }; if (!x) return "";
    var l = Array.isArray(x.reste) ? x.reste : [];
    return '<section class="card" role="status" data-k="suppression-finie"><p>' + esc(l.length ? CREATION.suppressionReste : CREATION.suppressionFinie) + (l.length ? "" : lien(x.url)) + '</p>' + l.map(function (r) { return '<p data-reste="' + esc(r.id) + '">' + esc(r.texte) + lien(r.url) + '</p>'; }).join("") + '</section>';
  }
  function onboardingView() {
    if (NEXT.v2 && NEXT.v2.premiere) return '<div class="app' + (barreCoque ? " barre-coque" : "") + '"><div class="content"><div class="content-in">' + avisSuppression() + (window.stoneProgression ? window.stoneProgression.bandeau() : "") +
      NEXT.v2.premiere({ occupe: C.occupe, message: C.occupe ? CREATION.attente : C.message, fichiers: CREATION.fichiers, priveHtml: donneesHtml() }) + '</div></div>' + barreAttente() + '</div>';
    return '<div class="app"><div class="content"><div class="content-in">' + ouvertureHtml(true) + avisSuppression() + (window.stoneProgression ? window.stoneProgression.bandeau() : "") + '<section class="card state creation"><h2>' + esc(CREATION.titre) + '</h2><p>' + donneesHtml() + '</p>' +
      '<label class="pick' + (C.occupe ? " busy" : "") + '"><input id="premierFichier" type="file" data-premier accept="' + esc(CREATION.fichiers) + '"' + (C.occupe ? " disabled" : "") + '><span>' + esc(CREATION.bouton) + '</span></label>' +
      '<button type="button" class="linkbtn" data-sans-releve' + (C.occupe ? " disabled" : "") + '>' + esc(CREATION.sansReleve) + '</button><p class="status" role="status" aria-live="polite">' + esc(C.occupe ? CREATION.attente : C.message) + '</p></section></div></div>' + barreAttente() + '</div>';
  }
  function creer(apres) {
    if (C.occupe || S.phase !== "onboarding") return;
    C.apres = apres || null; C.occupe = true; C.message = ""; render();
    window.stoneAppels.appeler("demarrage.creer", { displayName: CREATION.nomDefaut, portfolioName: CREATION.portefeuilleDefaut }, { timeoutMs: CREATION.delaiMs }).then(function (data) {
      C.occupe = false;
      if (!data || data.ok !== true || data.mode === "ONBOARDING") { C.apres = null; C.message = CREATION.echec; render(); return; }
      var suite = C.apres; C.apres = null; recevoir(data);
      if (suite) setTimeout(function () { if (suite.fichier && NEXT.importerFichier) NEXT.importerFichier(suite.fichier); else if (NEXT.openSheet) NEXT.openSheet(); }, 0);
    }, function () { C.occupe = false; C.apres = null; C.message = CREATION.echec; render(); });
  }

  function totalsScopeHtml(p) {
    var t = p && p.totalsScope; if (!t || !Array.isArray(t.counted)) return "";
    var noms = function (l) { return l.map(function (x) { return esc(x.name); }).join(", "); };
    return '<span class="scope" data-k="portee">' + (t.counted.length ? "Compté" + (t.counted.length > 1 ? "s" : "") + " : <b>" + noms(t.counted) + "</b>." : "Aucun portefeuille compté.") +
      (Array.isArray(t.apart) && t.apart.length ? " À part, hors de tes totaux : <b>" + noms(t.apart) + "</b>." : "") + '</span>';
  }
  NEXT.pfMenuOuvert = false;
  function selecteurPf(d, name) {
    var list = Array.isArray(d.portfolios) ? d.portfolios : [], act = list.filter(function (p) { return p && p.status === "ACTIVE"; }), cur = String(d.portfolioId || "");
    var all = cur === "ALL", lab = all ? NEXT.txt.tousPortefeuilles : name;
    if (!lab) return "";
    var plain = '<span class="eyebrow" data-k="pf-actuel">' + esc(NEXT.txt.portefeuille) + " : " + esc(lab) + '</span>';
    if (S.reader || act.length < 2 || !NEXT.screens.me || typeof NEXT.screens.me.switchTo !== "function") return plain;
    var rows = act.map(function (p) { var on = p.portfolioId === cur; return '<button type="button" role="option" class="pf-opt" data-pf-pick="' + esc(p.portfolioId) + '" aria-selected="' + on + '">' + esc(p.name) + (on ? '<span aria-hidden="true"> ✓</span>' : "") + '</button>'; });
    rows.push('<button type="button" role="option" class="pf-opt" data-pf-pick="ALL" aria-selected="' + all + '">' + esc(NEXT.txt.tousPortefeuilles) + (all ? '<span aria-hidden="true"> ✓</span>' : "") + '</button>');
    var open = NEXT.pfMenuOuvert;
    return '<div class="pf-sel" data-k="pf-selecteur"><button type="button" class="pf-btn" id="pfBtn" data-pf-menu aria-haspopup="listbox" aria-expanded="' + open + '" aria-label="' + esc(NEXT.txt.changerPortefeuille) + ' : ' + esc(lab) + '"><span>' + esc(NEXT.txt.portefeuille) + " : <b>" + esc(lab) + '</b></span><span class="pf-chev" aria-hidden="true"></span></button>' +
      (open ? '<div class="pf-list" role="listbox" aria-label="' + esc(NEXT.txt.changerPortefeuille) + '" data-k="pf-liste">' + rows.join("") + '</div>' : "") + '</div>';
  }
  function blogBtn() {
    var B = CFG.blog, nv = NEXT.blogNouveau === true;
    return '<a class="iconbtn blogbtn" data-blog href="' + esc(B.adresse + "?depuis=appli&theme=" + (currentTheme() === "dark" ? "nuit" : "clair")) + '" target="_top" aria-label="' + esc(B.nom) + '" title="' + esc(B.nom) + '"' + (nv ? ' aria-describedby="blogNeuf"' : "") + '>' + ICON.book + (nv ? '<span class="blog-point" data-blog-point aria-hidden="true"></span><span class="sr-only" id="blogNeuf">' + esc(B.nouveau) + '</span>' : "") + '</a>';
  }
  function blogLire() { try { var v = window.localStorage.getItem(CFG.blog.cle); return v ? Number(v) : 0; } catch (e) { return 0; } }
  function blogEcrire(t) { try { window.localStorage.setItem(CFG.blog.cle, String(t)); } catch (e) { } }
  function blogMontrer(oui) {
    NEXT.blogNouveau = oui === true;
    var l = document.querySelector("[data-blog]"); if (!l) return;
    var pt = l.querySelector("[data-blog-point]"), sr = document.getElementById("blogNeuf");
    if (!oui) { if (pt) pt.remove(); if (sr) sr.remove(); l.removeAttribute("aria-describedby"); return; }
    if (pt) return;
    l.insertAdjacentHTML("beforeend", '<span class="blog-point" data-blog-point aria-hidden="true"></span><span class="sr-only" id="blogNeuf">' + esc(CFG.blog.nouveau) + '</span>'); l.setAttribute("aria-describedby", "blogNeuf");
  }
  function blogVerifier() {
    if (NEXT.blogVerifie || typeof fetch !== "function") return; NEXT.blogVerifie = true;
    var deja = blogLire(); if (!deja) { blogEcrire(Date.now()); return; }
    var ctl = typeof AbortController === "function" ? new AbortController() : null, t = ctl ? setTimeout(function () { ctl.abort(); }, CFG.blog.delaiMs) : 0;
    fetch(CFG.blog.flux, ctl ? { signal: ctl.signal, credentials: "omit" } : { credentials: "omit" }).then(function (r) { return r && r.ok ? r.text() : ""; }).then(function (x) {
      clearTimeout(t); var plus = 0, re = /<pubDate>([^<]+)<\/pubDate>/g, m;
      while ((m = re.exec(String(x)))) { var d = Date.parse(m[1]); if (d > plus) plus = d; }
      if (plus > blogLire()) blogMontrer(true);
    }).catch(function () { clearTimeout(t); });
  }
  document.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest("[data-blog]")) { blogEcrire(Date.now()); blogMontrer(false); } });
  NEXT.blogVerifier = blogVerifier; NEXT.blogMontrer = blogMontrer;
  function shellView() {
    var cur = NAV.filter(function (n) { return n.id === S.tab; })[0] || NAV[0];
    var d = S.data || {}, list = Array.isArray(d.portfolios) ? d.portfolios : [];
    var meta = list.filter(function (p) { return p && p.portfolioId === d.portfolioId; })[0];
    var name = meta && meta.name ? meta.name : d.portfolio && d.portfolio.name && d.portfolio.name !== d.portfolioId ? d.portfolio.name : "";
    var dark = currentTheme() === "dark";
    var hide = S.reader ? " hidden" : "";
    var allView = !window.STONE_VISITEUR && !S.reader && (!NEXT.ops || String((S.data || {}).portfolioId || "") === "ALL");
    var side = '<aside class="side"><span class="brand">' + esc(CFG.titre.marque) + '</span>' + barreEntrees().map(function (e) { return barreHtml(e, true); }).join("") +
      '<button type="button" class="btn primary newop' + (allView ? " locked" : "") + '" data-plus' + (allView ? ' aria-disabled="true"' : "") + hide + '>' + ICON.plus.replace("<svg", '<svg width="18" height="18" aria-hidden="true"') + 'Ajouter une opération</button></aside>';
    var es = barreEntrees();
    var bar = '<nav class="tabbar' + (S.reader ? " reader" : "") + '" aria-label="Navigation principale">' + es.map(function (e) { return barreHtml(e, false); }).join("") + '</nav>';
    var fab = !S.reader && S.tab === "portfolio" && !S.sub && list.length ? '<button type="button" class="fab' + (allView ? " locked" : "") + '" data-plus' + (allView ? ' aria-disabled="true"' : "") + ' aria-label="Ajouter une opération">' + ICON.plus + '</button>' : "", fabHtml = fab;
    if (barreCoque) { side = ""; bar = ""; }
    bar += fab;
    var banner = allView ? '<div class="banner" id="allBanner" role="status"><b>Lecture seule</b> <span>Vue d’ensemble : ouvre un seul portefeuille pour ajouter ou annuler une opération.' + totalsScopeHtml(d.portfolio) + '</span></div>' : S.reader ? '<div class="banner" id="readerBanner" role="status"><b>Lecture seule</b> Tu consultes ce portefeuille, tu ne peux pas le modifier.</div>' : "";
    var label = dark ? "Passer au mode clair" : "Passer au mode sombre";
    var fiche = S.sub && S.sub.kind === "fiche" && NEXT.screens.fiche ? S.sub.ticker : "", act = !fiche && S.sub && S.sub.kind === "activite" && NEXT.screens.activite, cmp = !fiche && !act && S.sub && S.sub.kind === "compare" && NEXT.screens.compare;
    var v2 = !!NEXT.v2 && !!NEXT.v2.courant();
    if (v2) fab = "", bar = bar.replace(fabHtml, "");
    var ailleurs = !!NEXT.v2 && !v2 && !S.reader && (["follow", "me"].indexOf(S.tab) >= 0 || S.tab === "analyse" && !outilOuvert()) && S.revenir === true;
    var back = fiche || act || cmp || ailleurs ? '<button type="button" class="iconbtn" data-back aria-label="Retour" title="Retour" style="margin-right:12px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>' : "";
    var clocheIci = window.stoneCentre && !S.reader && !clocheSite ? window.stoneCentre.cloche() : "";
    var outils = clocheIci + '<button type="button" class="iconbtn" id="themeBtn" aria-label="' + label + '" title="' + label + '">' + (dark ? ICON.sun : ICON.moon) + '</button>' + blogBtn();
    var head = '<div class="pagehead"><div style="display:flex;align-items:center;min-width:0">' + back + '<div style="min-width:0">' + (fiche || act || cmp ? (name ? '<span class="eyebrow">' + esc(cur.label) + '</span>' : "") : cur.id === "portfolio" ? selecteurPf(d, name) : name ? '<span class="eyebrow">' + esc(NEXT.txt.portefeuille + " : " + name) + '</span>' : "") + '<h1 id="pageTitle">' + esc(fiche ? "Fiche " + fiche : act ? "Activité" : cmp ? "Comparer" : cur.label) + '</h1></div></div>' +
      '<div class="pagehead-act">' + outils + '</div></div>';
    var scr = NEXT.screens[cur.id];
    if (v2) head = '<h1 id="pageTitle" class="sr-only">' + esc(NEXT.v2.titre()) + '</h1>' + (barreCoque && !clocheIci ? "" : '<div class="pagehead v2-outils"><span></span><div class="pagehead-act">' + (barreCoque ? clocheIci : outils) + '</div></div>');
    var stub = v2 ? '<div class="screen" data-screen="' + esc(fiche ? "fiche" : act ? "activite" : cmp ? "compare" : cur.id) + '"' + (fiche ? ' data-ticker="' + esc(fiche) + '"' : "") + '>' + NEXT.v2.html() + '</div>'
      : fiche ? '<div class="screen" data-screen="fiche" data-ticker="' + esc(fiche) + '">' + NEXT.screens.fiche.html(fiche) + '</div>' : act ? '<div class="screen" data-screen="activite">' + NEXT.screens.activite.html() + '</div>' : cmp ? '<div class="screen" data-screen="compare">' + NEXT.screens.compare.html() + '</div>' : scr ? '<div class="screen" data-screen="' + cur.id + '">' + scr.html() + '</div>'
      : '<section class="card stub" data-screen="' + cur.id + '"><h2>' + esc(cur.label) + '</h2><p>' + esc(cur.text) + '</p></section>';
    var ops = NEXT.ops, body = ops ? ops.sheetBody() : '<h2 id="sheetT">Ajouter</h2><button type="button" class="btn" id="sheetClose" style="width:100%">'+NEXT.txt.fermer+'</button>';
    var sheet = '<div class="scrim' + (S.sheetOpen ? " on" : "") + '" id="scrim"></div><div class="sheet' + (S.sheetOpen ? " on" : "") + (ops && ops.big() ? " big" : "") + '" id="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetT">' + body + '</div><div class="toast" id="toast" role="status"></div>';
    return '<div class="app' + (barreCoque ? " barre-coque" : "") + '"><button type="button" class="evitement" data-evitement>Aller au contenu</button>' + side + '<div class="content"><div class="content-in">' + head + banner + splitBanner() + (window.stoneProgression && !S.reader ? window.stoneProgression.bandeau() : "") + (window.stoneAnnonce && !S.reader ? window.stoneAnnonce.bandeau() : "") + '<main id="main">' + (fiche || act || cmp || v2 ? "" : pastillesHtml()) + stub + '</main></div></div>' + bar + '</div>' + sheet + (S.feuille && NEXT.v2 ? NEXT.v2.feuilleHtml() : "");
  }

  document.addEventListener("click", function (e) {
    if (!(e.target && e.target.closest && e.target.closest("[data-evitement]"))) return;
    var m = document.getElementById("main"); if (m) { m.setAttribute("tabindex", "-1"); m.focus(); }
  });

  var afficheDit = false;
  function direAffiche() {
    if (afficheDit || S.phase === "loading" || !window.STONE_STARTER_FRAME) return; afficheDit = true;
    setTimeout(function () { window.STONE_STARTER_FRAME.envoyer("STONE_STARTER_PWA_AFFICHE", {}); }, 0);
  }
  function render() {
    var cleEcran = S.tab + "|" + (S.sub ? S.sub.kind + ":" + (S.sub.ticker || "") : ""); if (NEXT.motsEcran !== undefined && NEXT.motsEcran !== cleEcran) NEXT.motsOuvert = !1; NEXT.motsEcran = cleEcran;
    var html = S.phase === "loading" ? skeleton() : S.phase === "error" ? errorView(S.error) : S.phase === "onboarding" ? onboardingView() : shellView();
    var oldSheet = document.getElementById("sheet"), keepScroll = oldSheet && S.sheetOpen ? oldSheet.scrollTop : 0;
    var surTitre = document.activeElement && document.activeElement.id === "pageTitle";
    if (NEXT.themes) NEXT.themes.appliquer();
    root.innerHTML = html; direAffiche();
    if (NEXT.themes) NEXT.themes.composer();
    if (keepScroll) { var ns = document.getElementById("sheet"); if (ns) ns.scrollTop = keepScroll; }
    var ecran = S.phase === "ready" && S.sub && (S.sub.kind === "fiche" || S.sub.kind === "activite" || S.sub.kind === "compare" || S.sub.kind === "v2") ? S.sub.kind + (S.sub.ticker ? ":" + S.sub.ticker : "") : "";
    var titreEcran = S.phase === "ready" ? (S.sub && S.sub.kind === "fiche" && S.sub.ticker ? "Fiche " + S.sub.ticker : S.sub && S.sub.kind === "activite" ? "Activité" : S.sub && S.sub.kind === "compare" ? "Comparer" : "") : "";
    if (S.phase === "ready" && NEXT.v2 && NEXT.v2.courant()) titreEcran = NEXT.v2.titre();
    var nomEcran = S.phase === "ready" ? (titreEcran || (NAV.filter(function (n) { return n.id === S.tab; })[0] || NAV[0]).label) : CFG.titre.ouverture;
    document.title = CFG.titre.modele.replace("{ecran}", nomEcran).replace("{marque}", CFG.titre.marque);
    if (window.STONE_STARTER_FRAME && window.STONE_STARTER_FRAME.envoyer && NEXT.titreEnvoye !== nomEcran) { NEXT.titreEnvoye = nomEcran; window.STONE_STARTER_FRAME.envoyer(CFG.themeCoque.titre, { ecran: nomEcran }); }
    if (S.sheetOpen && S.focusSheet) { S.focusSheet = false; var o = root.querySelector(".sheet [data-first], .sheet .opt, .sheet button, .sheet input, .sheet select"); if (o) o.focus(); }
    var cur = S.phase === "ready" && (NEXT.v2 && NEXT.v2.courant() ? NEXT.v2 : S.sub && S.sub.kind === "fiche" && NEXT.screens.fiche ? { mount: function () { NEXT.screens.fiche.mount(S.sub.ticker); } } : S.sub && S.sub.kind === "activite" && NEXT.screens.activite ? NEXT.screens.activite : S.sub && S.sub.kind === "compare" && NEXT.screens.compare ? NEXT.screens.compare : NEXT.screens[S.tab]);
    if (cur && cur.mount) cur.mount();
    if (S.phase === "ready") blogVerifier();
    annoncerCoque();
    if (S.ecranVu !== undefined && S.ecranVu !== ecran && S.phase === "ready") { var h1 = document.getElementById("pageTitle"); if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); } }
    else if (surTitre) { var h2 = document.getElementById("pageTitle"); if (h2) { h2.setAttribute("tabindex", "-1"); h2.focus({ preventScroll: true }); } }
    S.ecranVu = ecran;
  }
  function refresh() {
    if (S.phase !== "ready") return;
    var y = window.pageYOffset, a = document.activeElement, h = a && a.id, cur = null;
    try { if (h && typeof a.selectionStart === "number") cur = [a.selectionStart, a.selectionEnd, a.selectionDirection || "none", String(a.value)]; } catch (e) { cur = null; }
    render(); window.scrollTo(0, y);
    if (h) { var again = document.getElementById(h); if (again) { again.focus(); if (cur) memeNombre(again, cur); if (cur && String(again.value) === cur[3]) { try { again.setSelectionRange(cur[0], cur[1], cur[2]); } catch (e) { } } } }
  }

  function go(id) {
    var n = NAV.filter(function (x) { return x.id === id; })[0];
    if (!n || (S.reader && !n.reader)) return false;
    noterPlace(); if (S.tab !== id || S.sub) S.revenir = true; if (id === "analyse" && analyse()) analyse().sub = analyse().from = ""; S.tab = id; S.sub = null; S.sheetOpen = false; NEXT.pfMenuOuvert = false; render(); window.scrollTo(0, 0); navPush(); return true;
  }
  function navSnap() { var s = { stoneNav: 1, tab: S.tab, sub: S.sub ? { kind: S.sub.kind, ticker: S.sub.ticker || "" } : null }; if (S.feuille) s.f = S.feuille; if (outilOuvert()) s.o = outilOuvert(); return s; }
  function analyse() { return NEXT.v2 && NEXT.screens.analyse ? NEXT.screens.analyse.model.A : null; }
  function outilOuvert() { var a = S.tab === "analyse" && !S.sub ? analyse() : null; return a ? a.sub || "" : ""; }
  function noterPlace() {
    var place = navCle === JSON.stringify(navSnap()); S.feuille = "";
    if (!NEXT.v2 || !place) return;
    if (!S.sub) S.retourY = window.pageYOffset;
    try { var avant = history.state, st = {}; if (!avant || avant.stoneNav !== 1) return; Object.keys(avant).forEach(function (k) { st[k] = avant[k]; }); st.y = window.pageYOffset; st.t = nomEcran(); st.d = replis(); history.replaceState(st, ""); RANGS[st.p || 0] = st; } catch (e) { }
  }
  function nomEcran() { if (NEXT.v2.courant()) return NEXT.v2.titre(); var n = NAV.filter(function (x) { return x.id === S.tab; })[0]; return n ? n.short : ""; }
  NEXT.dOuVient = function () { var st = history.state; if (!st || st.stoneNav !== 1) return ""; return (st.o === outilOuvert() && st.tab === "analyse" ? (RANGS[st.r] || {}).t : st.t) || ""; };
  NEXT.noterPlace = noterPlace; NEXT.noterEcran = function () { navPush(); }; NEXT.peutRevenir = function () { var st = history.state; return !!(NEXT.v2 && st && st.stoneNav === 1 && st.p > 0); };
  var navCle = "", RANGS = {}, attente = 0;
  function navPush() {
    if (S.phase !== "ready") return;
    var snap = navSnap(), cle = JSON.stringify(snap); if (cle === navCle) return;
    var av = history.state && history.state.stoneNav === 1 ? history.state : {}, fc = function (x) { return !!(x.sub && x.sub.kind === "fiche" && !x.f); };
    snap.p = (av.p || 0) + 1; snap.r = fc(snap) && fc(av) && typeof av.r === "number" ? av.r : av.p || 0;
    if (!RANGS[av.p || 0]) RANGS[av.p || 0] = av; RANGS[snap.p] = snap;
    try { history.pushState(snap, ""); navCle = cle; } catch (e) { }
  }
  window.addEventListener("popstate", function (ev) {
    if (NEXT.choixPopstate && NEXT.choixPopstate()) return;
    var st = ev.state; if (!st || st.stoneNav !== 1 || S.phase !== "ready") return;
    var fermeFeuille = !!(NEXT.v2 && S.feuille && !st.f && S.tab === st.tab && (S.sub ? S.sub.kind + ":" + (S.sub.ticker || "") : "") === (st.sub && st.sub.kind ? st.sub.kind + ":" + (st.sub.ticker || "") : ""));
    if (!fermeFeuille && NEXT.ops && NEXT.ops.busy && NEXT.ops.busy()) { suites = []; if (attente) { clearTimeout(attente); attente = 0; }  try { history.forward(); } catch (e) { } return; }
    var n = NAV.filter(function (x) { return x.id === st.tab; })[0]; if (!n || (S.reader && !n.reader)) return;
    if (attente) { clearTimeout(attente); attente = 0; }
    appliquerEcran(st); finRetour();
  });
  function appliquerEcran(st) {
    if (S.sheetOpen && NEXT.ops) NEXT.ops.onClose();
    var cleEcran = function () { return S.tab + "|" + (S.sub ? S.sub.kind + ":" + (S.sub.ticker || "") : outilOuvert()); }, avant = cleEcran(), y = window.pageYOffset;
    S.feuille = NEXT.v2 && st.f ? st.f : ""; S.revenir = st.p > 0;
    S.tab = st.tab; S.sub = st.sub && st.sub.kind ? { kind: st.sub.kind, ticker: st.sub.ticker || undefined } : null; S.sheetOpen = false; if (S.tab === "analyse" && !S.sub && analyse()) { analyse().sub = st.o || ""; analyse().from = ""; } navCle = JSON.stringify(navSnap());
    NEXT.pfMenuOuvert = false; render(); if (!NEXT.v2) window.scrollTo(0, 0); else tenirPlace(avant === cleEcran() ? y : st.y || 0, st.d);
  }
  var TENUE_MS = 900, tenue = 0;
  function lacher() { clearInterval(tenue); tenue = 0; }
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (n) { window.addEventListener(n, lacher, { passive: true, capture: true }); });
  function clesReplis() { var vus = {}; return Array.prototype.map.call(document.querySelectorAll("#main details"), function (x) { var m = x.querySelector("summary"), n = (m ? m.textContent : "").replace(/[0-9]/g, "").trim().slice(0, 40); vus[n] = (vus[n] || 0) + 1; return { x: x, cle: n + "~" + vus[n] }; }); }
  function replis() { return clesReplis().filter(function (r) { return r.x.open; }).map(function (r) { return r.cle; }); }
  function deplier(l) { if (l && l.length) clesReplis().forEach(function (r) { if (l.indexOf(r.cle) >= 0 && !r.x.open) { r.x.open = true; if (r.x.getAttribute("data-k") === "mots-comprendre") NEXT.motsOuvert = true; } }); }
  function tenirPlace(y, ouverts) {
    var cle = navCle, reste = TENUE_MS / 50; lacher(); deplier(ouverts); window.scrollTo(0, y);
    tenue = setInterval(function () { if (--reste < 0 || navCle !== cle) { lacher(); return; } deplier(ouverts); if (window.pageYOffset < y - 1) window.scrollTo(0, y); }, 50);
  }
  function toast(msg) {
    var t = document.getElementById("toast"); if (!t) return;
    t.textContent = msg; t.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("on"); }, 2600);
  }
  function setSheet(open) {
    if (S.reader) open = false;
    if (!open && NEXT.ops && NEXT.ops.busy()) return;
    if (open && !S.sheetOpen && NEXT.ops) NEXT.ops.onOpen();
    if (!open && NEXT.ops) NEXT.ops.onClose();
    S.sheetOpen = open; S.focusSheet = open; render();
  }

  root.addEventListener("click", function (e) {
    var t = e.target;
    var sortie = t.closest('a[target="_top"]');
    if (sortie && NEXT.sortir(sortie.getAttribute("href"))) { e.preventDefault(); return; }
    var nav = t.closest("[data-nav]"); if (nav) { var nv = nav.getAttribute("data-nav"), ru = nav.getAttribute("data-rubrique"); if (ru && NEXT.screens[nv] && NEXT.screens[nv].rubrique) NEXT.screens[nv].rubrique(ru); go(nv); return; }
    if (t.closest("[data-back], [data-retour]")) { if (NEXT.v2) { NEXT.retour(); return; } var place = S.sub && S.sub.kind === "fiche" ? S.retourY || 0 : 0; S.sub = null; render(); window.scrollTo(0, place); navPush(); return; }
    var pm = t.closest("[data-pf-menu]"); if (pm) { NEXT.pfMenuOuvert = !NEXT.pfMenuOuvert; render(); var b = document.getElementById("pfBtn"); if (b) b.focus(); return; }
    var pk = t.closest("[data-pf-pick]"); if (pk) { NEXT.pfMenuOuvert = false; render(); NEXT.screens.me.switchTo(pk.getAttribute("data-pf-pick")); return; }
    if (NEXT.pfMenuOuvert) { NEXT.pfMenuOuvert = false; render(); }
    if (t.closest("[data-plus]")) { setSheet(true); return; }
    if (t.closest("#scrim") || t.closest("#sheetClose")) { setSheet(false); return; }
    if (t.closest("[data-retry]")) { boot(); return; }
    if (t.closest("[data-sans-releve], [data-ouverture-bouton]")) { creer({ fichier: null }); return; }
    if (t.closest("#themeBtn")) {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next); render();
      if (window.STONE_STARTER_FRAME && window.STONE_STARTER_FRAME.envoyer) window.STONE_STARTER_FRAME.envoyer(CFG.themeCoque.envoye, { theme: next });
      net("demarrage.theme", next === "dark" ? "nuit" : "clair").catch(function () { });
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && NEXT.choixOuvert && NEXT.choixOuvert()) return;
    if (e.key === "Escape" && NEXT.pfMenuOuvert) { NEXT.pfMenuOuvert = false; render(); var b = document.getElementById("pfBtn"); if (b) b.focus(); return; }
    if (e.key === "Escape" && S.sheetOpen) setSheet(false);
  });
  root.addEventListener("change", function (e) {
    if (!(e.target && e.target.getAttribute && e.target.getAttribute("data-premier") !== null)) return;
    var f = e.target.files && e.target.files[0]; if (f) creer({ fichier: f });
  });

  function boot() {
    S.phase = "loading"; S.error = null; render();
    if (window.STONE_STARTER_PARENT_READY === false) { window.addEventListener("stone:starter-parent-ready", boot, { once: true }); return; }
    if (invitation) { accepterInvitation(); return; }
    var recues = donneesDeLaPage();
    if (!recues) { net("demarrage.lire", undefined).then(recevoir, echecOuverture); return; }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { recevoir(recues); }, { once: true }); else recevoir(recues);
  }
  function donneesDeLaPage() {
    var m = document.querySelector('meta[name="stone-depart"]'), d = null;
    if (!m) return null;
    try { d = JSON.parse(m.getAttribute("content")); } catch (e) {  }
    m.parentNode.removeChild(m);
    return d && d.donnees && d.donnees.ok === true && Math.abs(Date.now() - Number(d.le)) <= Number(d.valableMs) ? d.donnees : null;
  }
  function echecOuverture(err) { S.phase = "error"; S.error = err; render(); }
  function accepterInvitation() {
    net("partage.accepter", { spreadsheetId: invitation }).then(function (r) {
      if (r && r.code === "SHARE_OWN_SPACE_EXISTS") { invitation = ""; boot(); return; }
      if (!r || r.ok !== true) { recevoir(r); return; }
      invitation = ""; boot();
    }, echecOuverture);
  }
  var SPLIT_TXT = { SPLIT_APPLIED: "ajouté par Stone dans ", SPLIT_NOT_CONFIRMED: "annoncé par la BRVM mais pas encore visible dans les cours : rien n’a été changé.", SPLIT_REVERSE_UNSUPPORTED: "regroupement publié : Stone ne l’applique pas seul. Saisis-le à la main d’après l’avis de ta SGI.", SPLIT_RATIO_NOT_INTEGER: "parité non entière : Stone ne l’applique pas seul, saisis-le à la main.", SPLIT_SAME_DAY_SALE: "une vente le jour même rend l’ajustement incertain : vérifie, puis saisis-le à la main.", SPLIT_CHECK_FAILED: "les contrôles de Stone ont refusé l’ajustement : vérifie tes opérations sur ce titre." };
  function splitPf(id) { var l = ((S.data || {}).portfolios || []).filter(function (p) { return String(p.portfolioId) === String(id); })[0]; return l && l.name ? l.name : "ton portefeuille"; }
  function splitTexte(n) {
    var quoi = (n.kind === "REGROUPEMENT" ? "Regroupement " + n.ratio + " pour 1" : "Fractionnement 1 pour " + n.ratio) + " de " + String(n.ticker || "") + " (effet le " + String(n.effectDate || "").slice(0, 10).split("-").reverse().join("/") + ") : ";
    var nf = function (v) { return new Intl.NumberFormat(CFG.locale).format(Number(v || 0)); };
    if (n.code === "SPLIT_CONFLICTING_LINE") return quoi + "Stone ne l’a pas appliqué dans " + splitPf(n.portfolioId) + " : un autre fractionnement de ce titre y est déjà saisi à cette période, avec un autre rapport. Vérifie cette ligne (faute de frappe ?) et corrige-la si besoin.";
    if (n.code === "SPLIT_FREE_LINE") return quoi + "Stone ne l’a pas appliqué dans " + splitPf(n.portfolioId) + " : des actions gratuites de ce titre y sont déjà saisies à cette période, avec une autre quantité. Vérifie ta quantité avec ton relevé avant de saisir la division.";
    if (n.code === "SPLIT_AUTO_STALE" && n.twice) return quoi + "dans " + splitPf(n.portfolioId) + ", tes actions gratuites et la ligne ajoutée par Stone comptent la division deux fois. Retire la ligne ajoutée par Stone dans tes opérations.";
    if (n.code === "SPLIT_AUTO_STALE") return quoi + "la ligne ajoutée par Stone dans " + splitPf(n.portfolioId) + " compte " + nf(n.quantity) + " titres, tes opérations en demandent " + nf(n.expected) + " (une opération antérieure a été saisie ou retirée après). Retire cette ligne dans tes opérations : Stone la recalculera à la prochaine ouverture.";
    var t = SPLIT_TXT[n.code]; if (!t) return "";
    return quoi + (n.code === "SPLIT_APPLIED" ? t + splitPf(n.portfolioId) + ". Il apparaît dans tes opérations, et tu peux le retirer." : t);
  }
  function splitBanner() {
    if (S.reader === true) return "";
    var l = (S.splitNotices || []).map(splitTexte).filter(Boolean); if (!l.length) return "";
    return '<div class="banner" id="splitNotice" role="note"><b>Fractionnement</b> <span id="splitNoticeText">' + esc(l.join(" ")) + '</span></div>';
  }
  var splitFait = "";
  NEXT.syncSplits = function (apresImport) {
    var d = S.data, owner = d && d.ownerId ? String(d.ownerId) : "";
    if (!owner || S.phase !== "ready" || S.reader === true || (splitFait === owner && apresImport !== true)) return;
    splitFait = owner;
    net("portefeuille.fractionnements", undefined).then(function (r) {
      if (!r || r.ok !== true || String(r.ownerId || "") !== owner || !S.data || String(S.data.ownerId || "") !== owner) return;
      var ap0 = Array.isArray(r.applied) ? r.applied : [];
      S.splitNotices = (Array.isArray(r.notices) ? r.notices : []).concat(ap0.map(function (a) { return { ticker: a.ticker, kind: "FRACTIONNEMENT", ratio: a.ratio, effectDate: a.effectDate, code: "SPLIT_APPLIED", portfolioId: a.portfolioId }; }));
      if (S.splitNotices.length) render();
      var cur = String(S.data.portfolioId || ""), mine = (Array.isArray(r.applied) ? r.applied : []).some(function (a) { return cur === "ALL" || String(a.portfolioId || "") === cur; });
      if (mine && cur && cur !== "ALL") {
        var relire = function () { if (NEXT.ops && NEXT.ops.reload) NEXT.ops.reload(cur).then(function () { NEXT.refresh(); }, function () { }); };
        if (!NEXT.ops && document.readyState === "loading") document.addEventListener("DOMContentLoaded", relire); else relire();
      }
    }, function () { });
  };
  function demandeDuLien(cle) {
    try { var j = JSON.parse(document.querySelector('meta[name="stone-frame"]').getAttribute("content")); return String(j && j[cle] || ""); } catch (e) { return ""; }
  }
  var departDemande = demandeDuLien("go"), invitation = demandeDuLien("invite");
  var barreCoque = demandeDuLien("barre") === "coque" && window.STONE_STARTER_PWA_EMBED === true && window.top !== window;
  function cadre() { try { return JSON.parse(document.querySelector('meta[name="stone-frame"]').getAttribute("content")); } catch (e) { return null; } }
  var annonces = {}, clocheSite = false;
  function annonce(type, charge) {
    var c = cadre(); if (!barreCoque || !c) return;
    var cle = JSON.stringify(charge); if (annonces[type] === cle) return; annonces[type] = cle;
    var m = { type: "STONE_STARTER_PWA_" + type, nonce: c.nonce }; Object.keys(charge).forEach(function (k) { m[k] = charge[k]; }); window.top.postMessage(m, c.parent);
  }
  NEXT.annoncerCoque = function () { annoncerCoque(); };
  NEXT.clocheFermee = function () { var c = cadre(); if (barreCoque && clocheSite && c) window.top.postMessage({ type: "STONE_STARTER_PWA_CLOCHE_FERMEE", nonce: c.nonce }, c.parent); };
  function ongletCoque(tab) { return tab === "market" || tab === "analyse" ? "market" : "portfolio"; }
  function annoncerCoque() {
    if (!barreCoque) return;
    if (S.phase !== "ready") { if (annonces.CLOCHE) annonce("CLOCHE", { active: false, nonLues: false, lues: [] }); return; }
    var d = S.data || {};
    annonce("ECRAN", { ecran: ongletCoque(S.tab) });
    annonce("VOILE", { ouvert: !!S.sheetOpen || !!S.feuille });
    var centre = window.stoneCentre && !S.reader ? window.stoneCentre.veiller() : null;
    annonce("CLOCHE", centre ? { active: true, nonLues: centre.nonLues, lues: centre.lues } : { active: false, nonLues: false, lues: [] });
    annonce("SITUATION", { portefeuille: Array.isArray(d.portfolios) && d.portfolios.length > 0, lecteur: S.reader === true });
  }
  window.addEventListener("message", function (ev) {
    var c = cadre(); if (!barreCoque || !c || ev.source !== window.top || ev.origin !== c.parent) return;
    var m = ev.data || {};
    if (m.type === "STONE_STARTER_PWA_CLOCHE_SITE" && m.nonce === c.nonce) { if (window.stoneCentre && Array.isArray(m.lues)) window.stoneCentre.luesSurSite(m.lues); if (!clocheSite) { clocheSite = true; if (S.phase === "ready") refresh(); } return; }
    if (m.type !== "STONE_STARTER_PWA_ALLER" || m.nonce !== c.nonce || ["portfolio", "market", "operation", "notifs"].indexOf(m.ecran) === -1) return;
    if (S.phase !== "ready") { departDemande = m.ecran === "operation" ? "ajouter" : m.ecran; return; }
    if (m.ecran === "portfolio" || m.ecran === "market") go(m.ecran);
    else if (m.ecran === "operation") { go("portfolio"); setSheet(true); }
    else if (window.stoneCentre && !S.reader) window.stoneCentre.ouvrir();
  });
  if (navigator.serviceWorker && navigator.serviceWorker.addEventListener) navigator.serviceWorker.addEventListener("message", function (e) {
    var d = e && e.data;
    if (!d || d.type !== "STONE_OUVRIR" || d.go !== "notifs") return;
    if (e.origin && e.origin !== location.origin) return;
    if (S.phase === "ready" && window.stoneCentre) window.stoneCentre.ouvrir(); else departDemande = "notifs";
  });
  function lancerPont(explicite) {
    var f = function () { if (window.stoneProgression) window.stoneProgression.demarrer(explicite); };
    if (!window.stoneProgression && document.readyState === "loading") document.addEventListener("DOMContentLoaded", f); else f();
  }
  function v2Demande(x) {
    var v = NEXT.v2 && CFG.v2 || {};
    return x === "reglages" && v.moi ? "reglages" : x === "portefeuilles" ? (v.operations ? "portefeuilles" : v.moi ? "mescomptes" : "") : "";
  }
  function recevoir(data) {
    if (!data || data.ok !== true) { S.phase = "error"; S.error = { kind: "app", code: data && data.code, incident: data && data.incidentId }; render(); return; }
    S.data = data;
    var t = fromServer(data.theme); if (t && !document.documentElement.getAttribute("data-theme")) applyTheme(t);
    var relierDemande = departDemande === "progression";
    if (data.mode === "ONBOARDING") { S.phase = "onboarding"; render(); lancerPont(relierDemande); return; }
    S.reader = data.readOnly === true;
    S.phase = "ready"; S.tab = "portfolio"; render();
    lancerPont(relierDemande);
    NEXT.syncSplits(false);
    var voulu = departDemande; departDemande = "";
    if (voulu && !NEXT.v2 && document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { ouvrirVoulu(voulu); });
    else ouvrirVoulu(voulu);
  }
  function ouvrirVoulu(voulu) {
    if (voulu === "progression") go("me");
    else if (voulu === "market" || voulu === "follow" || voulu === "analyse" || voulu === "me") go(voulu);
    else if (v2Demande(voulu)) { if (go("me")) NEXT.v2.ouvrir(v2Demande(voulu)); }
    else if (voulu === "reglages" || voulu === "portefeuilles") { go("me"); if (voulu === "portefeuilles") setTimeout(function () { var p = document.querySelector('[data-me="portfolios"]'); if (p && p.scrollIntoView) p.scrollIntoView({ block: "start" }); }, 0); }
    else if (voulu === "ajouter") setSheet(true);
    else if (voulu === "notifs" && window.stoneCentre) window.stoneCentre.ouvrir();
  }

  (function (G) {
    var NF = G.NumberFormat, nb = function (t) { return t.replace(/ /g, " "); }, W = Object.create(G);
    W.NumberFormat = function (l, o) { var f = new NF(l, o); return { format: function (v) { var r = nb(String(f.format(v))); if (/^-0(,0+)?$/.test(r)) return r.slice(1); return r.replace(/^-(?=\d)/, "−"); }, formatToParts: function (v) { var r = String(f.format(v)), zero = /^-0(,0+)?$/.test(r); return f.formatToParts(v).filter(function (x) { return !(zero && x.type === "minusSign"); }).map(function (x) { return x.type === "minusSign" ? { type: x.type, value: "−" } : x.type === "group" ? { type: x.type, value: " " } : x; }); }, resolvedOptions: function () { return f.resolvedOptions(); } }; };
    try { window.Intl = W; } catch (e) {  }
  })(window.Intl);
  var READER_WORDS = [["Toi et la Bourse","Le portefeuille et la Bourse"],["Tu as fait","Le portefeuille a fait"],["que toi","que le portefeuille"],["tu as versé ton argent","l’argent a été versé"],["Tu as gagné","Le portefeuille a gagné"],["Tu as perdu","Le portefeuille a perdu"],["tu as perdu","le portefeuille a perdu"],["Tu n’as rien gagné","Le portefeuille n’a rien gagné"],["Tu n’as plus d’actions","Il n’y a plus d’actions"],["Tu n’as pas ","Il n’y a pas ici "],["tu ne l’as pas ·","absente du portefeuille ·"],["tu l’as ·","dans le portefeuille ·"],["Ton année","L’année"],["ce que tu as versé","ce qui a été versé"],["Tu as versé","Versé"],["Hausse de tes actions","Hausse des actions"],["Baisse de tes actions","Baisse des actions"],["de tes actions","des actions"],["Tes actions","Les actions"],["tes actions","les actions"],["Ta plus grosse société","La plus grosse société"],["Toi et la BRVM","Le portefeuille et la BRVM"],["Ton pourcentage","Le pourcentage"],["ton pourcentage","le pourcentage"],["ton gain","le gain"],["Ton gain","Le gain"],["Mes actions","Actions"],["Ma position","Position"],["Ta position","La position"],["mes apports, moins mes retraits","apports moins retraits"],["mes apports − mes retraits","apports − retraits"],["J’ai versé","Versé"],["Mes lignes","Lignes"],["Mes dividendes","Dividendes"],["Mes titres ont pris","Les titres ont pris"],["Mes analyses","Les analyses"],["Rendement sur ton coût","Rendement sur le coût"],["sur ton coût","sur le coût"],["de ce que tu as versé","de ce qui a été versé"],["ta première opération","la première opération"],["ce que tu y as mis","ce qui y a été mis"],["tu as versé","il a été versé"],["ton portefeuille a gagné","le portefeuille a gagné"],["Ton portefeuille","Le portefeuille"],["ton portefeuille","le portefeuille"],["Tes dividendes enregistrés","Les dividendes enregistrés"],["tes dividendes enregistrés","les dividendes enregistrés"],["tels que tu les as enregistrés","tels qu’ils ont été enregistrés"],["de tes titres","des titres"],["tes titres","les titres"],["ton argent","l’argent"],["tes lignes","les lignes"],["ta ligne","la ligne"],["tes opérations","les opérations"],["tes montants","les montants"],["tes règles","les règles"],["tes objectifs","les objectifs"]];
  function readerWords(v) { if (/^\s*Toi\s*$/.test(v)) return v.replace("Toi", "Portefeuille"); READER_WORDS.forEach(function (r) { if (v.indexOf(r[0]) !== -1) v = v.split(r[0]).join(r[1]); }); return v; }
  function typoNombres(v) { return v.replace(/(\d)[  ](?=\d{3}(?!\d))/g, "$1 ").replace(new RegExp("(\\d) (?=(?:" + CFG.devise.symbole + "|%)(?![A-Za-zÀ-ÿ0-9]))", "g"), "$1 "); }
  function typoNode(t) { var par = t.parentNode; if (!par || /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION)$/.test(par.nodeName)) return; var v = t.nodeValue; if (v.length < 3) return; var w = typoNombres(S.reader === true ? readerWords(v) : v); if (w !== v) t.nodeValue = w; }
  function typoTree(rt) {
    if (!rt) return;
    if (rt.nodeType === 3) { typoNode(rt); return; }
    if (rt.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(rt.nodeName)) return;
    var it = document.createTreeWalker(rt, NodeFilter.SHOW_TEXT, null, false), n, list = [];
    while ((n = it.nextNode())) list.push(n);
    list.forEach(typoNode);
  }
  var typoObserver = null;
  function uiTypographyStart() {
    if (typoObserver || typeof MutationObserver === "undefined") return;
    var app = document.getElementById("root"); if (!app) return;
    typoObserver = new MutationObserver(function (records) { records.forEach(function (r) { if (r.type === "characterData") typoNode(r.target); else Array.prototype.forEach.call(r.addedNodes || [], typoTree); }); });
    typoTree(app); typoObserver.observe(app, { childList: true, subtree: true, characterData: true });
  }
  uiTypographyStart();
  NEXT.etatCours = function () {
    var d = (NEXT.state || {}).data || {}, sans = ((d.portfolio || {}).positions || []).filter(function (x) { return Number(x.quantity) > 0 && !(Number(x.currentPriceXOF) > 0) && !x.pendingQuote && !x.divisionAPrendre; }).map(function (x) { return x.ticker; });
    var connus = {}; ((d.market || {}).connus || []).forEach(function (x) { if (Number(x.close) > 0) connus[x.ticker] = true; });
    return { etat: !((d.market || {}).quotes || []).length ? "absents" : sans.length ? "incomplets" : "recus", sans: sans, attendus: sans.filter(function (t) { return !connus[t]; }) };
  };
  NEXT.datesPaiement = function (calendrier, detache) { return !(calendrier && (calendrier.datesPaiement === false || (detache && calendrier.paysDepuis && detache < calendrier.paysDepuis))); };
  NEXT.lireNombre = function (v) {
    var s = String(v == null ? "" : v).replace(/[\u00a0\u202f]/g, " ").replace(/^ +| +$/g, "").replace(/(\d) ?(?:F ?CFA|CFA|F)$/i, "$1");
    if (s === "") return "";
    var m;
    if (/^\d+$/.test(s)) return s;
    if (/^\d{1,3}(?: \d{3})+$/.test(s)) return s.replace(/ /g, "");
    if (/^\d{1,3}(?:,\d{3}){2,}$/.test(s)) return s.replace(/,/g, "");
    if ((m = /^(\d+|\d{1,3}(?: \d{3})+)[.,](\d+)$/.exec(s))) {
      if (/^[1-9]\d{0,2}$/.test(m[1]) && m[2].length === 3) return "?";
      return m[1].replace(/ /g, "") + "." + m[2];
    }
    if ((m = /^(\d{1,3}(?:\.\d{3})+),(\d+)$/.exec(s))) return m[1].replace(/\./g, "") + "." + m[2];
    if ((m = /^(\d{1,3}(?:,\d{3})+)\.(\d+)$/.exec(s))) return m[1].replace(/,/g, "") + "." + m[2];
    return "?";
  };
  NEXT.valeurNombre = function (v) { var s = NEXT.lireNombre(v); return s === "" ? "" : s === "?" ? NaN : Number(s); };
  NEXT.lireMontant = function (texte) {
    var s = NEXT.lireNombre(texte), n = Number(s); if (s === "") return { v: 0, doute: false, enCours: false };
    if (s === "?" || !isFinite(n)) return { v: 0, doute: true, enCours: /^[\d\s\u00a0\u202f]*$/.test(String(texte)) };
    return { v: Math.round(n), doute: false, enCours: false, entier: Math.round(n) === n };
  };
  NEXT.grouperMontant = function (texte) { var s = NEXT.lireNombre(texte); return /^\d+(\.0+)?$/.test(s) ? s.replace(/\.0+$/, "").replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") : String(texte == null ? "" : texte); };
  NEXT.douteHtml = function (id, texte) { return NEXT.lireMontant(texte).doute && (document.activeElement || {}).id !== id ? '<small class="nombre-doute" role="alert" data-doute-de="' + NEXT.fmt.esc(id) + '">' + NEXT.fmt.esc(NEXT.txt.nombreDouteux) + '</small>' : ""; };
  NEXT.direDoute = function (el) {
    var z = document.querySelector('[data-doute-de="' + el.id + '"]'), doute = NEXT.lireMontant(el.value).doute; if (z) z.remove();
    if (doute) (el.closest("label") || el).insertAdjacentHTML("afterend", '<small class="nombre-doute" role="alert" data-doute-de="' + NEXT.fmt.esc(el.id) + '">' + NEXT.fmt.esc(NEXT.txt.nombreDouteux) + '</small>');
    if (doute) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid"); return doute;
  };
  document.addEventListener("input", function (e) { var z = champNombre(e.target) && e.target.id && document.querySelector('[data-doute-de="' + e.target.id + '"]'); if (z && !NEXT.lireMontant(e.target.value).doute) { z.remove(); e.target.removeAttribute("aria-invalid"); } });
  NEXT.montantVu = function (id, texte) { return (document.activeElement || {}).id === id ? String(texte == null ? "" : texte) : NEXT.grouperMontant(texte); };
  var MILLIERS = /[\s\u00a0\u202f]/g, compose = null, serre = null, attend = null, entree = "";
  function memeNombre(el, cur) {
    var v = String(el.value), w = cur[3]; if (v === w || !champNombre(el) || v.replace(MILLIERS, "") !== w.replace(MILLIERS, "")) return;
    var place = function (k) { var n = w.slice(0, k).replace(MILLIERS, "").length, i = 0; while (n > 0 && i < v.length) { if (/\S/.test(v.charAt(i))) n--; i++; } return i; };
    cur[0] = place(cur[0]); cur[1] = place(cur[1]); cur[3] = v;
  }
  function champNombre(el) { return !!el && el.tagName === "INPUT" && /^(numeric|decimal)$/.test(el.inputMode) && !el.readOnly; }
  document.addEventListener("compositionstart", function (e) { compose = e.target; }, true);
  document.addEventListener("compositionend", function () { compose = null; if (attend) window.setTimeout(serrer, 0); }, true);
  function serrer() {
    var el = attend; if (!el || compose === el) return; attend = null; if (document.activeElement !== el) return;
    var v = el.value, a = el.selectionStart, b = el.selectionEnd, avant = function (k) { return v.slice(0, k).replace(MILLIERS, "").length; };
    if (!/^[\d\s\u00a0\u202f]+$/.test(v)) return;
    el.value = v.replace(MILLIERS, ""); el.setSelectionRange(avant(a), avant(b)); serre = el;
    if (v !== entree) el.dispatchEvent(new Event("input", { bubbles: true }));
  }
  document.addEventListener("focusin", function (e) {
    var el = e.target; if (!champNombre(el) || !/^\d{1,3}([\s\u00a0\u202f]\d{3})+$/.test(el.value)) return;
    attend = el; entree = el.value; window.setTimeout(serrer, 0);
  });
  document.addEventListener("focusout", function (e) { if (serre !== e.target) return; serre = null; if (/^\d{4,}$/.test(e.target.value)) e.target.value = NEXT.grouperMontant(e.target.value); });
  NEXT.petitOrdre = function (modele, montant) { return !!modele && modele.ok === true && modele.minimum === "inconnu" && montant > 0 && montant < Number(modele.petitXOF); };
  NEXT.txt = Object.freeze({ chiffreAbsent: "Stone n’a pas encore ce chiffre", reservesAbsentes: "Stone n’a pas encore les réserves de cet exercice", reservesCourt: "réserves pas encore dans Stone",
    paiementNonLu: "date de paiement pas encore dans Stone", reessayer: "Réessayer", coursAttente: "Chargement des cours", coursAbsents: "Le cours ne s’est pas chargé.", fermer: "Fermer", annuler: "Annuler", portefeuille: "Portefeuille", tousPortefeuilles: "Tous mes portefeuilles", changerPortefeuille: "Changer de portefeuille", aide: "Plus d’explications", fraisAppris: "d’après ta SGI (ta société de bourse)", fraisTarif: "d’après le tarif de ta SGI (ta société de bourse)", fraisVides: "Frais : {montant}, c’est bien ça ? Sinon, écris-les avant d’enregistrer.", fraisHauts: "Frais de {frais} pour {quoi} de {montant}, c’est bien ça ?", fraisAchat: "un achat", fraisVente: "une vente", prixLoin: "Prix de {prix} par action, dernier cours {cours} : c’est bien ça ?", fraisPetit: "Un petit ordre peut coûter plus : ta SGI a peut-être un minimum.", nombreDouteux: "Ce n’est pas un nombre lisible. Écris par exemple 25 000." });
  (function () {
    var C = CFG.choix, PAYS = C.pays, SRC = {}, X = { ouvert: false, pousse: false, silence: false, opener: null, o: null, q: "", actif: -1, lignes: [] };
    var FLAG = {
      CI: '<rect width="7" height="14" fill="darkorange"/><rect x="7" width="6" height="14" fill="snow"/><rect x="13" width="7" height="14" fill="seagreen"/>',
      BJ: '<rect width="20" height="14" fill="goldenrod"/><rect y="7" width="20" height="7" fill="crimson"/><rect width="8" height="14" fill="seagreen"/>',
      BF: '<rect width="20" height="7" fill="crimson"/><rect y="7" width="20" height="7" fill="seagreen"/><path d="M10 3.6l1 2.4h2.5l-2 1.6.8 2.5L10 8.6 7.7 10.1l.8-2.5-2-1.6H9z" fill="goldenrod"/>',
      GW: '<rect width="20" height="14" fill="seagreen"/><rect width="20" height="7" fill="goldenrod"/><rect width="7" height="14" fill="crimson"/><path d="M3.5 4.2l.8 1.9h2l-1.6 1.2.6 2-1.8-1.2-1.8 1.2.6-2-1.6-1.2h2z" fill="darkslategray"/>',
      ML: '<rect width="7" height="14" fill="seagreen"/><rect x="7" width="6" height="14" fill="goldenrod"/><rect x="13" width="7" height="14" fill="crimson"/>',
      NE: '<rect width="20" height="5" fill="darkorange"/><rect y="5" width="20" height="4" fill="snow"/><rect y="9" width="20" height="5" fill="seagreen"/><circle cx="10" cy="7" r="1.7" fill="darkorange"/>',
      SN: '<rect width="7" height="14" fill="seagreen"/><rect x="7" width="6" height="14" fill="goldenrod"/><rect x="13" width="7" height="14" fill="crimson"/><path d="M10 4.4l.8 1.9h2l-1.6 1.2.6 2L10 8.3 8.2 9.5l.6-2-1.6-1.2h2z" fill="seagreen"/>',
      TG: '<rect width="20" height="14" fill="seagreen"/><rect y="2.8" width="20" height="2.8" fill="goldenrod"/><rect y="8.4" width="20" height="2.8" fill="goldenrod"/><rect width="8" height="8.4" fill="crimson"/><path d="M4 1.8l.8 1.9h2l-1.6 1.2.6 2L4 5.8 2.2 6.9l.6-2L1.2 3.7h2z" fill="snow"/>'
    };
    function drapeau(id) { return FLAG[id] ? '<svg class="chx-drap" viewBox="0 0 20 14" width="20" height="14" aria-hidden="true" focusable="false"><clipPath id="chxc' + id + '"><rect width="20" height="14" rx="2.5"/></clipPath><g clip-path="url(#chxc' + id + ')">' + FLAG[id] + '</g><rect x=".5" y=".5" width="19" height="13" rx="2" fill="none" stroke="currentColor" stroke-opacity=".35"/></svg>' : ""; }
    function paysDe(code) {
      var c = String(code || "").toUpperCase(), i;
      for (i = 0; i < PAYS.length; i++) if (PAYS[i][2].length === 2 && c.slice(-2) === PAYS[i][2]) return PAYS[i];
      for (i = 0; i < PAYS.length; i++) if (PAYS[i][2].length === 1 && c.slice(-1) === PAYS[i][2]) return PAYS[i];
      return null;
    }
    function norm(t) { var s = String(t == null ? "" : t); try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) { } return s.toLowerCase().replace(/[’']/g, " ").replace(/\s+/g, " ").trim(); }
    function recentsLire() { try { var l = JSON.parse(window.localStorage.getItem(C.cleRecents) || "[]"); return Array.isArray(l) ? l.filter(function (c) { return typeof c === "string" && /^[A-Z0-9]{2,8}$/.test(c); }) : []; } catch (e) { return []; } }
    function recentsPoser(code) { try { var l = recentsLire().filter(function (c) { return c !== code; }); l.unshift(code); window.localStorage.setItem(C.cleRecents, JSON.stringify(l.slice(0, C.recentsMax))); } catch (e) { } }
    function nomCourt(n) { return NEXT.nomSociete ? NEXT.nomSociete(n) : String(n || ""); }
    function logoDe(code) { return NEXT.v2 && NEXT.v2.logo ? NEXT.v2.logo(code, "choix") : ""; }
    function ligne(sec, it) {
      var sel = it.code === X.o.valeur, id = "chx-" + sec + "-" + it.code;
      return '<div class="chx-opt' + (sel ? " on" : "") + '" role="option" id="' + esc(id) + '" data-chx-code="' + esc(it.code) + '" aria-selected="' + (sel ? "true" : "false") + '">' + logoDe(it.code) + '<span class="chx-code">' + esc(it.code) + '</span><span class="chx-nom">' + esc(it.nom) + '</span>' + (sel ? '<span class="chx-coche">' + ICON.coche + '</span>' : "") + '</div>';
    }
    function groupe(idT, tete, corps) { return '<div class="chx-grp" role="group" aria-labelledby="' + idT + '"><div class="chx-gt" id="' + idT + '">' + tete + '</div>' + corps + '</div>'; }
    function liste() {
      var q = norm(X.q), tous = X.o.items.map(function (it) { return { code: String(it.code), nom: nomCourt(it.nom), brut: norm(it.nom) }; }).filter(function (it) { return it.code; });
      var vus = tous.filter(function (it) { return !q || norm(it.code).indexOf(q) >= 0 || norm(it.nom).indexOf(q) >= 0 || it.brut.indexOf(q) >= 0; });
      var h = "", rec = [];
      if (!q) { rec = recentsLire().map(function (c) { return tous.filter(function (it) { return it.code === c; })[0]; }).filter(Boolean); if (rec.length) h += groupe("chxGR", esc(C.recents), rec.map(function (it) { return ligne("r", it); }).join("")); }
      PAYS.concat([[ "", C.autres, "" ]]).forEach(function (p, i) {
        var l = vus.filter(function (it) { var d = paysDe(it.code); return (d ? d[0] : "") === p[0]; }).sort(function (a, b) { return a.code < b.code ? -1 : a.code > b.code ? 1 : 0; });
        if (l.length) h += groupe("chxG" + i, (p[0] ? drapeau(p[0]) : "") + '<span>' + esc(p[1]) + '</span>', l.map(function (it) { return ligne("p", it); }).join(""));
      });
      return h || '<p class="chx-vide" role="status">' + esc(C.vide) + '</p>';
    }
    function dessiner() {
      var l = document.getElementById("chxListe"); if (!l) return; l.innerHTML = liste();
      X.lignes = [].slice.call(l.querySelectorAll("[role=option]"));
      var i = -1; if (X.q) i = X.lignes.length ? 0 : -1; else { X.lignes.forEach(function (n, k) { if (i < 0 && n.getAttribute("aria-selected") === "true") i = k; }); }
      activer(i, false);
    }
    function activer(i, defiler) {
      X.actif = i; var inp = document.getElementById("chxChamp");
      X.lignes.forEach(function (n, k) { n.classList.toggle("act", k === i); });
      if (inp) { if (i >= 0 && X.lignes[i]) inp.setAttribute("aria-activedescendant", X.lignes[i].id); else inp.removeAttribute("aria-activedescendant"); }
      if (defiler !== false && i >= 0 && X.lignes[i] && X.lignes[i].scrollIntoView) X.lignes[i].scrollIntoView({ block: "nearest" });
    }
    function ouvrir(o, opener) {
      if (X.ouvert || !o || !Array.isArray(o.items)) return;
      X.o = o; X.q = ""; X.opener = opener || document.activeElement; X.ouvert = true;
      var d = document.createElement("div"); d.id = "chx"; d.className = "chx-racine";
      d.innerHTML = '<div class="chx-voile" data-chx-voile></div><div class="chx-feuille" id="chxFeuille" role="dialog" aria-modal="true" aria-labelledby="chxT"><div class="chx-tete" id="chxTete"><span class="chx-poignee" aria-hidden="true"></span><div class="chx-ligne"><h2 id="chxT">' + esc(o.titre || C.titre) + '</h2><button type="button" class="chx-x" data-chx-fermer>' + esc(NEXT.txt.fermer) + '</button></div></div>' +
        '<div class="chx-rech">' + ICON.loupe + '<input id="chxChamp" type="search" role="combobox" aria-expanded="true" aria-controls="chxListe" aria-autocomplete="list" aria-label="' + esc(C.recherche) + '" placeholder="' + esc(C.recherche) + '" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></div>' +
        '<div class="chx-liste" id="chxListe" role="listbox" aria-label="' + esc(o.titre || C.titre) + '"></div></div>';
      document.body.appendChild(d);
      var r = document.getElementById("root"); if (r) r.setAttribute("inert", "");
      try { history.pushState({ chx: 1 }, ""); X.pousse = true; } catch (e) { X.pousse = false; }
      dessiner();
      requestAnimationFrame(function () { d.classList.add("on"); });
      var inp = document.getElementById("chxChamp"); if (inp) inp.focus({ preventScroll: true });
    }
    function fermer(depuisRetour) {
      if (!X.ouvert) return; X.ouvert = false;
      var d = document.getElementById("chx"); if (d) d.remove();
      var r = document.getElementById("root"); if (r) r.removeAttribute("inert");
      if (X.pousse && !depuisRetour) { X.silence = true; try { history.back(); } catch (e) { X.silence = false; } }
      X.pousse = false;
      var op = X.opener; X.opener = null;
      var again = op && op.id ? document.getElementById(op.id) : op; if (again && again.focus && document.contains(again)) again.focus({ preventScroll: true });
    }
    function choisir(code) {
      var o = X.o; if (!o) return; recentsPoser(code); fermer(false);
      if (typeof o.onChoix === "function") o.onChoix(code);
    }
    NEXT.choisir = ouvrir; NEXT.choixOuvert = function () { return X.ouvert; };
    NEXT.choixPopstate = function () { if (X.silence) { X.silence = false; return true; } if (X.ouvert) { fermer(true); return true; } return false; };
    NEXT.paysDe = paysDe; NEXT.choixNorm = norm;
    NEXT.choixSource = function (nom, f) { SRC[nom] = f; };
    NEXT.champSociete = function (id, valeur, items) {
      var it = valeur ? (items || []).filter(function (x) { return String(x.code) === String(valeur); })[0] : null;
      return '<button type="button" class="chx-champ" id="' + esc(id) + '" data-chx="' + esc(id) + '" aria-haspopup="dialog">' + (it ? logoDe(it.code) + '<span class="chx-code">' + esc(it.code) + '</span><span class="chx-nom">' + esc(nomCourt(it.nom)) + '</span>' : '<span class="chx-nom chx-inv">' + esc(C.aucune) + '</span>') + '<span class="chx-chev">' + ICON.chevron + '</span></button>';
    };
    document.addEventListener("click", function (e) {
      var t = e.target; if (!t || !t.closest) return;
      if (X.ouvert) {
        if (t.closest("[data-chx-fermer]") || t.closest("[data-chx-voile]")) { fermer(false); return; }
        var op = t.closest("[data-chx-code]"); if (op) choisir(op.getAttribute("data-chx-code"));
        return;
      }
      var b = t.closest("[data-chx]"); if (!b) return;
      var f = SRC[b.getAttribute("data-chx")]; if (!f) return; var o = f(); if (o) ouvrir(o, b);
    });
    document.addEventListener("mousedown", function (e) { if (X.ouvert && e.target.closest && e.target.closest(".chx-opt")) e.preventDefault(); });
    document.addEventListener("input", function (e) { if (X.ouvert && e.target && e.target.id === "chxChamp") { X.q = e.target.value; dessiner(); } });
    document.addEventListener("keydown", function (e) {
      if (!X.ouvert) return; var n = X.lignes.length;
      if (e.key === "Escape") { e.preventDefault(); fermer(false); return; }
      if (e.key === "ArrowDown" && n) { e.preventDefault(); activer(X.actif < 0 ? 0 : Math.min(n - 1, X.actif + 1)); }
      else if (e.key === "ArrowUp" && n) { e.preventDefault(); activer(X.actif <= 0 ? 0 : X.actif - 1); }
      else if (e.key === "Home" && n && e.target.id !== "chxChamp") { e.preventDefault(); activer(0); }
      else if (e.key === "End" && n && e.target.id !== "chxChamp") { e.preventDefault(); activer(n - 1); }
      else if (e.key === "Enter" && X.actif >= 0 && X.lignes[X.actif]) { e.preventDefault(); choisir(X.lignes[X.actif].getAttribute("data-chx-code")); }
      else if (e.key === "Tab") { var foc = [].slice.call(document.querySelectorAll("#chx button, #chx input")); if (!foc.length) return; var i = foc.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); foc[foc.length - 1].focus(); } else if (!e.shiftKey && i === foc.length - 1) { e.preventDefault(); foc[0].focus(); } }
    });
    var G = null;
    document.addEventListener("pointerdown", function (e) {
      if (!X.ouvert || !e.target.closest || !e.target.closest("#chxTete") || e.target.closest("[data-chx-fermer]")) return;
      G = { y: e.clientY, t: Date.now(), dy: 0, id: e.pointerId }; try { e.target.setPointerCapture(e.pointerId); } catch (x) { }
    });
    document.addEventListener("pointermove", function (e) {
      if (!G || e.pointerId !== G.id) return; G.dy = Math.max(0, e.clientY - G.y); var f = document.getElementById("chxFeuille"); if (f) { f.style.transition = "none"; f.style.transform = "translateY(" + G.dy + "px)"; }
    });
    function lacher(e) {
      if (!G || (e && e.pointerId !== G.id)) return; var g = G, fe = document.getElementById("chxFeuille"); G = null;
      if (fe) { fe.style.transition = ""; fe.style.transform = ""; }
      if (g.dy > 90 || (g.dy > 30 && Date.now() - g.t < 250)) fermer(false);
    }
    document.addEventListener("pointerup", lacher); document.addEventListener("pointercancel", lacher);
  })();
  NEXT.f = (function () {
    var C = CFG, NBSP = String.fromCharCode(160), sym = C.devise.symbole, n0 = new Intl.NumberFormat(C.locale, { maximumFractionDigits: 0 }), cache = {};
    function dec(n, d) { var k = String(d); if (!cache[k]) cache[k] = new Intl.NumberFormat(C.locale, { minimumFractionDigits: d, maximumFractionDigits: d }); return sansMoinsZero(cache[k].format(n)); }
    function sansMoinsZero(t) { return String(t).replace(/^[-\u2212](?=0(?:[.,]0+)?$)/, ""); }
    function tight(t) { return String(t).replace(new RegExp("[" + NBSP + String.fromCharCode(8239) + " ]", "g"), NBSP); }
    function unite(max) { var u = C.unites; return max >= u.milliard.seuil ? u.milliard.libelle + NBSP + sym : max >= u.million.seuil ? u.million.libelle + NBSP + sym : sym; }
    return { cfg: C, locale: C.locale, symbole: sym, absent: C.absent, nbsp: NBSP, nf0: n0, dec: dec, tight: tight, unite: unite,
      nombre: function (n) { return n === null || n === undefined || n === "" || !isFinite(Number(n)) ? C.absent : tight(n0.format(Math.round(Number(n)))); },
      montant: function (n) { return n === null || n === undefined || n === "" || !isFinite(Number(n)) ? C.absent : tight(n0.format(Math.round(Number(n)))) + NBSP + sym; } };
  })();
  NEXT.naviguer = function (sub) { if (S.phase !== "ready") return false; noterPlace(); S.sub = sub; S.sheetOpen = false; NEXT.pfMenuOuvert = false; render(); window.scrollTo(0, 0); navPush(); return true; };
  NEXT.ouvrirFeuille = function (id) { if (S.phase !== "ready" || !NEXT.v2) return false; var y = window.pageYOffset, ouverts = replis(); noterPlace(); S.feuille = String(id); NEXT.pfMenuOuvert = false; render(); deplier(ouverts); window.scrollTo(0, y); navPush(); return true; };
  var RETOUR_MS = 450, suites = [];
  function finRetour() { var l = suites; suites = []; l.forEach(function (f) { setTimeout(f, 0); }); }
  NEXT.retour = function (suite) {
    if (window.STONE_VISITEUR && !S.feuille && S.sub && S.sub.kind === "fiche") { if (document.referrer.indexOf(location.origin + "/") === 0 && history.length > 1) history.back(); else location.href = window.STONE_PUBLIC.adresses.marche; return; }
    if (typeof suite === "function") suites.push(suite);
    if (attente) return;
    var st = history.state;
    if (st && st.stoneNav === 1 && st.p > 0 && typeof st.r === "number") {
      var cible = RANGS[st.r];
      attente = setTimeout(function () { attente = 0; if (S.phase !== "ready") { suites = []; return; } if (cible) { try { history.replaceState(cible, ""); } catch (e) { } appliquerEcran(cible); } finRetour(); }, RETOUR_MS);
      history.go(st.r - st.p); return;
    }
    var y = S.feuille ? window.pageYOffset : S.retourY || 0;  if (S.feuille) S.feuille = ""; else S.sub = null; render(); window.scrollTo(0, y); navPush(); finRetour();
  };
  NEXT.go = go; NEXT.boot = boot; NEXT.openSheet = function () { setSheet(true); }; NEXT.closeSheet = function () { if (NEXT.ops) NEXT.ops.onClose(); S.sheetOpen = false; render(); };
  NEXT.openActivite = function () { if (!NEXT.screens.activite || S.phase !== "ready") return false; noterPlace(); S.tab = "portfolio"; S.sub = { kind: "activite" }; S.sheetOpen = false; render(); window.scrollTo(0, 0); navPush(); return true; };
  var idxLu = null;
  NEXT.indices = function () {
    if (!idxLu) { idxLu = window.stoneAppels.appeler("marche.indices"); idxLu.then(function (r) { if (!(r && r.ok === true)) idxLu = null; }, function () { idxLu = null; }); }
    return idxLu;
  };
  var courbesLues = null;
  NEXT.courbes = function () {
    if (!courbesLues) { courbesLues = window.stoneAppels.appeler("marche.courbes", {}); courbesLues.then(function (r) { if (!(r && r.ok === true)) courbesLues = null; }, function () { courbesLues = null; }); }
    return courbesLues;
  };
  NEXT.openCompare = function () { if (!NEXT.screens.compare || S.phase !== "ready") return false; noterPlace(); S.tab = "market"; S.sub = { kind: "compare" }; S.sheetOpen = false; render(); window.scrollTo(0, 0); navPush(); return true; };
  NEXT.openFiche = function (ticker) { if (window.STONE_VISITEUR && String(ticker) !== window.STONE_PUBLIC.ticker) { var ad = window.STONE_PUBLIC.adresses.societes[ticker]; if (ad) location.href = ad; return !!ad; } if (!NEXT.screens.fiche || !/^[A-Z0-9]{2,12}$/.test(String(ticker))) return false;  if (!S.sub) S.retourY = window.pageYOffset; else if (S.sub.kind !== "fiche") S.retourY = 0; noterPlace(); S.sub = { kind: "fiche", ticker: String(ticker) }; S.sheetOpen = false; render(); window.scrollTo(0, 0); navPush(); return true; };
  try { history.replaceState(navSnap(), ""); navCle = JSON.stringify(navSnap()); } catch (e) { }
  boot();
})();
;
(function () {
  "use strict";
  var NEXT = window.NEXT;
  var NB = " ", MINUS = "−";
  var ABS = NEXT.f.absent, SYM = NEXT.f.symbole;
  var nf = NEXT.f.nf0;
  var df = function (n, d) { return NEXT.f.dec(n, d); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function F(n) { return nf.format(Math.round(num(n))).replace(/[  ]/g, NB) + NB + SYM; }
  function sign(n) { return n > 0 ? "+" : n < 0 ? MINUS : ""; }
  function sF(n) { n = Math.round(num(n)); return sign(n) + nf.format(Math.abs(n)).replace(/[  ]/g, NB) + NB + SYM; }
  function sPct(n, d) { var t = df(Math.abs(n), d); var z = /^0(,0+)?$/.test(t); return (z ? "" : sign(n)) + t + NB + "%"; }
  function state(n) { return n > 1e-9 ? "up" : n < -1e-9 ? "down" : "flat"; }
  function arrow(n) { return n > 1e-9 ? "▲" : n < -1e-9 ? "▼" : "▬"; }
  function chg(n, text) { if (/^0(,0+)?\s/.test(text)) n = 0;  return '<span class="chg ' + state(n) + '"><i aria-hidden="true">' + arrow(n) + '</i>' + text + '</span>'; }
  function frDate(iso) { var p = String(iso || "").slice(0, 10).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : ""; }

  var NT = { dv: { p: "idle", d: null }, al: { p: "idle", d: null } };
  var H = { sort: "valeur", open: "", hist: null, histPhase: "idle", histFor: "", histError: null, prev: {}, prevAsked: {}, sp: null, spPhase: "idle" };

  function payload() { var d = NEXT.state.data || {}; return d.portfolio || {}; }
  function quotes() { var m = (NEXT.state.data || {}).market; return (m && m.quotes) || []; }
  function quoteOf(t) { var q = quotes(); for (var i = 0; i < q.length; i++) if (q[i].ticker === t) return q[i]; return null; }
  function weekdayFr(d) { var n = new Date(String(d).slice(0, 10) + "T12:00:00Z").getUTCDay(); return ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"][n]; }
  function dayPct(q) {
    if (!q) return null; var v = q.variationPct;
    if (v !== null && v !== undefined && v !== "" && isFinite(Number(v))) return Number(v);
    return null;
  }
  function sessionRow(pos) {
    var qty = num(pos.quantity), g = qty > 0 && !pos.divisionAPrendre ? NEXT.sessionGain(quoteOf(pos.ticker), qty, null, H.prev[pos.ticker]) : null;
    if (!g) return null;
    return { ticker: pos.ticker, pct: g.pct, impact: g.total, base: g.base };
  }
  function sansVariation(n) { return n + (n > 1 ? " titres sans variation publiée ne sont pas comptés" : " titre sans variation publiée n’est pas compté"); }
  function sessionModel(positions) {
    var rows = [], impact = 0, base = 0, missing = 0, date = "", seance = String(lastSession()).slice(0, 10), silencieuses = [], sansCours = NEXT.etatCours();
    positions.forEach(function (p) {
      var qa = quoteOf(p.ticker), da = qa ? String(qa.date || "").slice(0, 10) : "";
      if (num(p.quantity) > 0 && !p.divisionAPrendre && !p.pendingQuote && ((da && da < seance) || (sansCours.sans.indexOf(p.ticker) >= 0 && sansCours.attendus.indexOf(p.ticker) < 0))) { silencieuses.push(p.ticker); return; }
      var r = sessionRow(p);
      if (r) { rows.push(r); impact += r.impact; base += r.base; var q = quoteOf(p.ticker); if (q && q.date && q.date > date) date = q.date; }
      else if (num(p.quantity) > 0 && !p.divisionAPrendre) missing++;
    });
    return { rows: rows, impact: impact, pct: base > 0 ? impact / base * 100 : null, missing: missing, silencieuses: silencieuses, date: date, today: !!date && date === NEXT.localDay() };
  }
  function weightOf(p, t) { var a = p.allocation || []; for (var i = 0; i < a.length; i++) if (a[i].ticker === t) return num(a[i].weightPct); return null; }
  function gainPctOf(pos) { var cost = num(pos.costXOF); return pos.unrealizedXOF == null || cost <= 0 ? null : num(pos.unrealizedXOF) / cost * 100; }

  function coursLe(pos) { if (!(num(pos.currentPriceXOF) > 0)) return ""; var q = quoteOf(pos.ticker), d = q ? String(q.date || "").slice(0, 10) : ""; return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : ""; }
  function coursModel(positions) {
    var held = (positions || []).filter(function (x) { return num(x.quantity) > 0; }), date = "", sans = [], coute = [];
    var ec = NEXT.etatCours(), dites = ec.sans.filter(function (t) { return ec.attendus.indexOf(t) < 0; });
    held.forEach(function (x) { var d = coursLe(x); if (d > date) date = d; if (!d && dites.indexOf(x.ticker) < 0) (x.pendingQuote ? coute : sans).push(x.ticker); });
    var anciens = held.filter(function (x) { var d = coursLe(x); return d && d < date; }).map(function (x) { return { ticker: x.ticker, date: coursLe(x) }; });
    return { n: held.length, date: date, anciens: anciens, sans: sans, coute: coute };
  }
  function coursDates(p) {
    var m = coursModel(p.positions); if (!m.n) return "";
    var marche = String(lastSession()).slice(0, 10), plus = [];
    if (m.date && marche > m.date) plus.push("La dernière séance du marché est celle du " + frDate(marche) + ".");
    if (m.anciens.length) plus.push("Cours plus anciens : " + m.anciens.map(function (r) { return r.ticker + " (" + frDate(r.date) + ")"; }).join(", ") + ".");
    if (m.sans.length) plus.push("Sans cours daté : " + m.sans.join(", ") + ".");
    if (m.coute.length) plus.push("Tenus au coût, pas encore cotés : " + m.coute.join(", ") + ".");
    return '<p class="asof" data-k="cours-date">' + (m.date ? "Cours de clôture du " + weekdayFr(m.date) + " " + frDate(m.date) : "Date des cours inconnue") + '</p>' +
      (plus.length ? '<p class="asof-plus" data-k="cours-anciens">' + esc(plus.join(" ")) + '</p>' : "");
  }

  function hero(p) {
    var s = p.stats || {}, started = num(s.netContributionsXOF) !== 0 || (p.transactions || []).length > 0 || num(p.totalValueXOF) > 0;
    var known = started && s.totalReturnXOF != null;
    var gainLine = known
      ? chg(num(s.totalReturnXOF), sF(s.totalReturnXOF) + (s.totalReturnPct != null ? " (" + sPct(num(s.totalReturnPct), 1) + ")" : "")) + ' <span class="muted" data-k="gain-base">sur le versé</span>'
      : '<span class="muted">' + (started ? "Valorisation incomplète : une ligne n’a pas de cours du jour." : "Commence avec ce que tu as : une première ligne, même petite, suffit.") + '</span>';
    var sess = sessionModel(p.positions || []);
    var today = sess.rows.length
      ? '<span class="v num" data-k="jour">' + sF(sess.impact) + '</span><span class="s">' + (sess.pct != null ? chg(sess.impact, sPct(sess.pct, 2)) : "") + '</span>'
      : '<span class="v num" data-k="jour">'+ABS+'</span><span class="s muted">pas de cours</span>';
    if (sess.missing) today += '<span class="s muted" data-k="sans-variation">' + sansVariation(sess.missing) + '</span>';
    return '<section class="hero" aria-label="Valeur du portefeuille"><p class="label">Ton portefeuille vaut</p>' +
      '<p class="big num" data-k="valeur">' + F(p.totalValueXOF) + '</p>' + coursDates(p) + '<p class="gainline" data-k="gain">' + gainLine + '</p>' +
      (num(p.securitiesValueXOF) || num(p.cashXOF) ? '<p class="split">Dont titres <span data-k="titres">' + F(p.securitiesValueXOF) + '</span> et liquidités <span data-k="cash">' + F(p.cashXOF) + '</span></p>' : "") +
      '<div class="stats">' +
      '<div class="stat"><span class="k">Versé</span><span class="v num" data-k="verse">' + F(s.netContributionsXOF) + '</span><span class="s muted">depuis le début</span></div>' +
      '<div class="stat"><span class="k">Gagné</span><span class="v num" data-k="gagne">' + (known ? sF(s.totalReturnXOF) : ABS) + '</span><span class="s">' + (known && s.totalReturnPct != null ? chg(num(s.totalReturnXOF), sPct(num(s.totalReturnPct), 1)) : "") + '</span></div>' +
      '<div class="stat"><span class="k" data-k="jour-label">' + (sess.rows.length && !sess.today ? "Dernière séance" : "Aujourd’hui") + '</span>' + today + '</div></div></section>';
  }

  function moved(p) {
    var sess = sessionModel(p.positions || []), rows = sess.rows.slice().sort(function (a, b) { return b.impact - a.impact; });
    if (!rows.length) return '<section class="card" style="order:2" aria-labelledby="hToday"><h2 id="hToday">Ce qui a bougé aujourd’hui</h2><p class="sub">Pas de cours du jour pour tes titres.</p>' + (sess.missing ? '<p class="muted" data-k="sans-variation">' + sansVariation(sess.missing) + '</p>' : '') + '</section>';
    var up = rows.filter(function (r) { return r.impact > 1e-9; }).length, down = rows.filter(function (r) { return r.impact < -1e-9; }).length, flat = rows.length - up - down;
    var best = rows[0], worst = rows[rows.length - 1], stables = rows.filter(function (r) { return Math.abs(r.impact) <= 1e-9; }).map(function (r) { return r.ticker; });
    var q = quoteOf(best.ticker), seance = q && q.date ? weekdayFr(q.date) + " " + frDate(q.date) : "";
    var li = '';
    if (best.impact > 1e-9) li += '<li><span>Plus forte hausse en valeur : <b>' + esc(best.ticker) + '</b></span>' + chg(best.impact, sF(best.impact)) + '</li>';
    if (worst.impact < -1e-9) li += '<li><span>Plus forte baisse en valeur : <b>' + esc(worst.ticker) + '</b></span>' + chg(worst.impact, sF(worst.impact)) + '</li>';
    if (stables.length) li += '<li><span class="muted">Stable' + (stables.length > 1 ? "s" : "") + ', sans variation : ' + esc(stables.join(", ")) + '</span><span class="muted">=</span></li>';
    return '<section class="card" style="order:2" aria-labelledby="hToday"><h2 id="hToday">' + (sess.today ? "Ce qui a bougé aujourd’hui" : "Ce qui a bougé à la dernière séance") + '</h2><p class="sub">' + (seance ? "Séance du " + seance + ", sur tes titres" : "Sur tes titres") + '</p>' + (sess.missing ? '<p class="muted" data-k="sans-variation">' + sansVariation(sess.missing) + '</p>' : '') +
      '<div class="today"><span class="pill up" data-k="n-up"><i aria-hidden="true" style="font-style:normal">▲</i> ' + up + ' en hausse</span>' +
      '<span class="pill down" data-k="n-down"><i aria-hidden="true" style="font-style:normal">▼</i> ' + down + ' en baisse</span>' +
      '<span class="pill" data-k="n-flat"><i aria-hidden="true" style="font-style:normal">=</i> ' + flat + (flat > 1 ? ' stables' : ' stable') + '</span></div><ul class="effects">' + li + '</ul></section>';
  }

  function sortedPositions(p) {
    var arr = (p.positions || []).slice();
    var key = {
      valeur: function (x) { return num(x.valueXOF); },
      seance: function (x) { var d = dayPct(quoteOf(x.ticker)); return d == null ? -Infinity : d; },
      gain: function (x) { var g = gainPctOf(x); return g == null ? -Infinity : g; }
    }[H.sort];
    return arr.sort(function (a, b) { return key(b) - key(a); });
  }

  if (!document.getElementById("next-home-style")) {
    var st = document.createElement("style"); st.id = "next-home-style";
    st.textContent = ".lviz{grid-column:1/-1;display:flex;align-items:center;gap:12px;min-width:0;padding-top:2px}.wbar{flex:1 1 auto;height:8px;border-radius:6px;background:var(--card-2);overflow:hidden;min-width:40px}.wbar i{display:block;height:100%;border-radius:6px;background:var(--accent)}.wlab{flex:none;font-size:12px;color:var(--muted)}.mspk{flex:none;display:grid;justify-items:end;gap:1px}.mspk small{font-size:11.5px;line-height:1.3;color:var(--muted);text-align:right;white-space:nowrap}.mspk small span{display:block}.mspk small.neutre .chg{color:var(--muted)}.lspk{flex:none;display:block;width:100px;height:28px}.lspk polyline{fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}.lspk.up polyline{stroke:var(--up)}.lspk.down polyline{stroke:var(--down)}.lspk.flat polyline{stroke:var(--muted)}.lrow .c-id{overflow:visible}.lrow .c-id span{white-space:normal;overflow-wrap:anywhere}.vide-i{display:grid;justify-items:center;gap:8px;text-align:center}.vide-i svg{max-width:100%;height:auto}.vide-i h2{margin:0}.vide-i .steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;width:100%;margin-top:6px}.vide-i .steps div{display:grid;gap:2px;justify-items:center;font-size:13.5px;color:var(--muted)}.vide-i .steps b{color:var(--text);font-size:14.5px}.vide-i .steps .n{display:inline-flex;width:26px;height:26px;border-radius:50%;align-items:center;justify-content:center;border:1px solid var(--line);font-size:13px;color:var(--text)}";
    document.head.appendChild(st);
  }
  var SPARK_N = { seance: 20, semaine: 5, mois: 22 }, SPARK_MAX = 30, LONG_MAX = 30;
  function sparkSvg(arr, from, gain) {
    var v = (arr || []).map(Number).filter(function (x) { return isFinite(x) && x > 0; });
    if (v.length < 5) return "";
    var mn = Math.min.apply(null, v), mx = Math.max.apply(null, v), W = 100, Hh = 28, span = mx - mn || 1, cls = v[v.length - 1] > v[0] ? "up" : v[v.length - 1] < v[0] ? "down" : "flat";
    var pts = v.map(function (y, i) { return (W * i / (v.length - 1)).toFixed(1) + "," + (Hh - 3 - (Hh - 6) * (y - mn) / span).toFixed(1); }).join(" ");
    var sens = cls === "up" ? "en hausse" : cls === "down" ? "en baisse" : "stable";
    var T = NEXT.motsGraphe(), ev = v[0] > 0 ? (v[v.length - 1] / v[0] - 1) * 100 : 0;
    var neutre = gain != null && isFinite(gain) && ((gain < 0 && ev > 0) || (gain > 0 && ev < 0)); if (neutre) cls = "flat";
    var per = from ? T.coursDepuis.replace("{date}", frDate(from).replace(/\/\d\d(\d\d)$/, "/$1")) : T.coursSeances.replace("{n}", v.length);
    return '<span class="mspk"><svg class="lspk ' + cls + '" data-k="mini-courbe" data-n="' + v.length + '"' + (from ? ' data-from="' + esc(from) + '"' : '') + ' viewBox="0 0 ' + W + " " + Hh + '" preserveAspectRatio="none" role="img" aria-label="' + (from ? "Cours depuis le " + frDate(from) : "Cours des " + v.length + " dernières séances") + " : " + sens + '"><polyline points="' + pts + '"/></svg><small data-k="mini-sens"' + (neutre ? ' class="neutre"' : "") + '><span>' + esc(per) + '</span>' + chg(ev, sPct(ev, 1)) + '</small></span>';
  }
  function validCloses(a) { return (a || []).filter(function (x) { return isFinite(Number(x)) && Number(x) > 0; }); }
  function sparkFor(t, gain) {
    var d = H.sp && H.sp[t]; d = Array.isArray(d) ? d : null;
    var per = H.linePeriod, lg = H.lg && H.lg[t] ? H.lg[t] : null;
    if (per === "seance") return d ? sparkSvg(d.slice(-SPARK_N.seance), "", gain) : "";
    if (per === "semaine") return d ? sparkSvg(d.slice(-SPARK_N.semaine), "", gain) : "";
    if (per === "mois") {
      if (d && validCloses(d.slice(-SPARK_N.mois)).length >= 5) return sparkSvg(d.slice(-SPARK_N.mois), "", gain);
      return lg ? sparkSvg(lg.c, lg.d0, gain) : (d ? sparkSvg(d.slice(-SPARK_N.mois), "", gain) : "");
    }
    if (lg) return sparkSvg(lg.c, lg.d0, gain);
    return d ? sparkSvg(d.slice(-SPARK_MAX), "", gain) : "";
  }
  function loadSparks() {
    if (H.spPhase !== "idle") return; H.spPhase = "loading";
    NEXT.courbes().then(function (r) {
      H.sp = r && r.ok === true && r.sparks && typeof r.sparks === "object" ? r.sparks : null; H.spPhase = H.sp ? "ready" : "none"; NEXT.refresh();
      setTimeout(loadLong, 0);
    }, function () { H.spPhase = "error"; });
  }
  H.lg = {}; H.lgAsked = {};
  function loadLong() {
    if (H.lgBusy) return;
    var p = payload(), want = [];
    (p.positions || []).forEach(function (x) {
      var t = x.ticker, from = String(x.firstBuyDate || "");
      if (!t || !(num(x.quantity) > 0)) return;
      var ask = H.lgAsked[t];
      if (ask && ask.from === from) return;
      want.push({ ticker: t, depuis: from });
    });
    if (!want.length) return;
    H.lgBusy = true; want.forEach(function (w) { H.lgAsked[w.ticker] = { from: w.depuis, done: false }; });
    var lots = [], k;
    for (k = 0; k < want.length; k += LONG_MAX) lots.push(want.slice(k, k + LONG_MAX));
    var restants = lots.length;
    function fin() { if (--restants > 0) return; H.lgBusy = false; NEXT.refresh(); }
    lots.forEach(function (lot) {
      window.stoneAppels.appeler("portefeuille.historiquelignes", { lignes: lot }, { retries: 0 }).then(function (rep) {
        if (rep && rep.ok === true && Array.isArray(rep.items)) {
          rep.items.forEach(function (it) {
            if (!it || !it.ticker || !H.lgAsked[it.ticker]) return;
            var pts = (Array.isArray(it.points) ? it.points : []).filter(function (x) { return x && x.d && Number(x.c) > 0; });
            H.lg[it.ticker] = { c: pts.map(function (x) { return Number(x.c); }), d0: pts.length ? String(pts[0].d) : "" };
          });
          lot.forEach(function (w) { H.lgAsked[w.ticker].done = true; });
        } else lot.forEach(function (w) { H.lgAsked[w.ticker].done = true; });
        fin();
      }, function () { lot.forEach(function (w) { H.lgAsked[w.ticker].done = true; }); fin(); });
    });
  }
  function pierreSvg() {
    return '<svg width="210" height="130" viewBox="0 0 200 124" aria-hidden="true"><ellipse cx="100" cy="114" rx="88" ry="7" fill="var(--card-2)"/><g stroke="var(--line)" stroke-width="1.5"><path d="M30 108h140v-18H30z" fill="var(--card-2)"/><path d="M50 90h100V72H50z" fill="var(--card-2)"/><path d="M70 72h60V54H70z" fill="var(--card-2)"/></g><path d="M90 54h20V38H90z" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4"/><g fill="none" stroke="var(--accent)" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M100 22v10M95 27l5-5 5 5"/></g></svg>';
  }
  function lines(p) {
    var arr = sortedPositions(p);
    var seg = [["valeur", "Valeur"], ["seance", "Séance"], ["gain", "Gain depuis l’achat"]].map(function (k) {
      return '<button type="button" aria-pressed="' + (H.sort === k[0]) + '" data-sort="' + k[0] + '">' + k[1] + '</button>';
    }).join("");
    var ct = contribView(p), dernier = coursModel(p.positions).date;
    var rows;
    if (!arr.length) rows = '<p class="muted" style="margin:12px 0 0">Aucune ligne pour l’instant. Ajoute ta première opération avec le bouton « + ».</p>';
    else rows = arr.map(function (x) {
      var q = quoteOf(x.ticker), gp = gainPctOf(x), dp = dayPct(q), w = weightOf(p, x.ticker), open = H.open === x.ticker;
      var gainHtml = gp == null ? '<span class="muted">' + (x.divisionAPrendre ? esc(x.divisionAPrendre.texte) : x.pendingQuote ? "En attente de cotation" : "Cours indisponible") + '</span>' : chg(gp, sPct(gp, 1));
      var dayHtml = dp == null ? '<span class="muted">'+ABS+'</span>' : chg(dp, sPct(dp, 2));
      var pl = x.unrealizedXOF;
      var detail = '<div class="detail" id="d_' + esc(x.ticker) + '"' + (open ? "" : " hidden") + '><dl>' +
        '<dt>Prix de revient (PRU)</dt><dd class="num" data-k="pru">' + F(x.averageCostXOF) + '</dd>' +
        '<dt>Cours</dt><dd class="num" data-k="cours">' + (num(x.currentPriceXOF) > 0 ? F(x.currentPriceXOF) : (x.pendingQuote ? "pas encore coté" : "indisponible")) + '</dd>' +
        (coursLe(x) ? '<dt>Date du cours</dt><dd class="num" data-k="cours-le">' + frDate(coursLe(x)) + '</dd>' : '') +
        '<dt>Plus-value latente</dt><dd class="num" data-k="pl">' + (pl == null ? "inconnue" : sF(pl)) + '</dd>' +
        '<dt>Dividendes reçus</dt><dd class="num" data-k="div">' + (num(x.dividendsXOF) > 0 ? F(x.dividendsXOF) : "aucun") + '</dd></dl>' +
        '<button type="button" class="link" data-fiche="' + esc(x.ticker) + '" style="background:none;border:0;padding:0;color:var(--accent);cursor:pointer">Ouvrir la fiche de ' + esc(x.ticker) + ' ›</button></div>';
      var cv = ct.state === "ready" ? ct.by[x.ticker] : undefined;
      var ctHtml = ct.state !== "ready" ? "" : '<span class="contrib" data-k="contrib"><span class="lab">Contribution au gain</span>' + (cv === undefined ? '<span class="muted">' + ABS + '</span>' : '<b class="num">' + chg(cv, sF(cv)) + '</b>') + '</span>';
      return '<div class="lrow" data-ticker="' + esc(x.ticker) + '"><button type="button" class="lg" data-t="' + esc(x.ticker) + '" aria-expanded="' + open + '" aria-controls="d_' + esc(x.ticker) + '">' +
        '<span class="c-id"><b>' + esc(x.ticker) + '</b><span>' + esc(q && q.name ? q.name : "") + '</span></span>' +
        '<span class="c-val num" data-k="valeur">' + F(x.valueXOF) + '</span>' +
        '<span class="meta"><span class="q" data-k="qte">' + nf.format(num(x.quantity)).replace(/[  ]/g, NB) + '<span class="tt"> titres</span></span><span class="sep">·</span><span class="p" data-k="poids">' + (w == null ? ABS : df(w, 1) + NB + "%") + '</span>' + (coursLe(x) && coursLe(x) < dernier ? '<span class="sep">·</span><span class="vieux" data-k="vieux">cours du ' + frDate(coursLe(x)).slice(0, 5) + '</span>' : '') + '</span>' +
        '<span class="lviz" data-k="viz"><span class="wlab">' + NEXT.motsGraphe().poids + '</span><span class="wbar" role="img" aria-label="Poids dans le portefeuille"><i style="width:' + (w == null ? 0 : Math.max(2, Math.min(100, w))) + '%"></i></span>' + sparkFor(x.ticker, gp) + '</span>' +
        '<span class="perf"><span class="g" data-k="gain"><span class="lab">Gain</span>' + gainHtml + '</span><span class="j" data-k="seance"><span class="lab">Séance</span>' + dayHtml + '</span></span>' + ctHtml + '</button>' + detail + '</div>';
    }).join("");
    return '<section class="card" style="order:3" aria-labelledby="hLines"><div class="card-head"><h2 id="hLines">Mes lignes</h2><div class="seg" role="group" aria-label="Trier par">' + seg + '</div></div>' + (arr.length ? contribChoice() : "") +
      '<div class="lines"><div class="lhead" aria-hidden="true"><span>Titre</span><span>Qté</span><span>Poids</span><span>Valeur</span><span>Gain</span><span>Séance</span></div><div id="lrows">' + rows + '</div></div>' + (arr.length ? ct.html : "") + '</section>';
  }

  function contribModel(attr, pts, k) {
    var m = periodModel(pts, k); if (!m || m.unmeasurable || !attr || !attr.rows) return null;
    function row(d) { for (var i = attr.rows.length - 1; i >= 0; i--) if (attr.rows[i].date === d) return attr.rows[i]; return null; }
    var end = row(m.endDate), base = m.inception ? null : row(m.baseDate);
    if (!end || (!m.inception && !base)) return null;
    var by = {};
    attr.tickers.forEach(function (t, i) { by[t] = num(end.v[i]) - (base ? num(base.v[i]) : 0); });
    return { by: by, other: num(end.other) - (base ? num(base.other) : 0), gain: m.gain, inception: m.inception, baseDate: m.baseDate, endDate: m.endDate };
  }
  NEXT.contribModel = contribModel;
  function curvePts(curve) {
    var drawn = (curve && curve.points) || [], recent = (curve && curve.recentPoints) || [];
    if (recent.length) drawn = drawn.filter(function (x) { return x.date < recent[0].date; }).concat(recent);
    var vus = {}, departs = (curve && curve.departurePoints) || [];
    if (departs.length) { drawn.forEach(function (x) { vus[x.date] = 1; }); drawn = drawn.concat(departs.filter(function (x) { return x && !vus[x.date]; })).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }); }
    return drawn.filter(function (x) { return x.totalValueXOF != null; });
  }
  NEXT.curvePts = curvePts;
  var LIGNES_PERIODES = ["seance", "semaine", "mois", "debut"];
  H.linePeriod = "debut";
  function contribChoice() {
    return '<p class="sub contrib-titre">Contribution de chaque titre au gain, sur</p><div class="seg seg-wrap seg-lignes" role="group" aria-label="Période des contributions">' +
      PERIODES.filter(function (k) { return LIGNES_PERIODES.indexOf(k[0]) >= 0; }).map(function (k) { return '<button type="button" aria-pressed="' + (H.linePeriod === k[0]) + '" data-lper="' + k[0] + '">' + k[1] + '</button>'; }).join("") + '</div>';
  }
  function contribView(p) {
    function none(text, key) { return { state: "none", by: {}, html: '<p class="muted contrib-note" data-k="' + key + '">' + text + '</p>' }; }
    if (H.histPhase === "loading" || H.histPhase === "idle") return none("Contributions en cours de calcul.", "contrib-attente");
    var curve = (H.hist && H.hist.curve) || {}, pts = curvePts(curve), last = pts.length ? pts[pts.length - 1].date : "";
    if (H.histPhase !== "error" && last && curve.lastDate && curve.lastDate > last) return none("Contributions non mesurables pour l’instant : après le " + frDate(last) + ", il manque un cours pour une ligne détenue.", "contrib-indispo");
    var c = H.histPhase === "error" ? null : contribModel(curve.attribution, pts, H.linePeriod);
    if (!c) return none("Contributions non mesurables sur cette période pour l’instant.", "contrib-indispo");
    var held = {}; (p.positions || []).forEach(function (x) { held[x.ticker] = true; });
    var sold = Object.keys(c.by).filter(function (t) { return !held[t] && Math.round(c.by[t]) !== 0; }).sort();
    var carried = (p.positions || []).filter(function (x) { return num(x.quantity) > 0 && !(num(x.currentPriceXOF) > 0) && !x.pendingQuote; }).map(function (x) { return x.ticker; });
    var soldSum = sold.reduce(function (s, t) { return s + c.by[t]; }, 0), heldSum = Object.keys(c.by).reduce(function (s, t) { return s + (held[t] ? c.by[t] : 0); }, 0);
    function li(label, v, key) { return '<li><span>' + label + '</span><b class="num" data-k="' + key + '">' + chg(v, sF(v)) + '</b></li>'; }
    var html = '<ul class="sum contrib-somme" data-k="contrib-somme">' + li("Titres de la liste", heldSum, "contrib-detenus") +
      (sold.length ? li("Titres hors de la liste actuelle (" + esc(sold.join(", ")) + ")", soldSum, "contrib-vendus") : "") +
      (Math.round(c.other) !== 0 ? li("Frais de compte et dividendes saisis sans titre", c.other, "contrib-autres") : "") +
      '<li class="total"><span>Gain du portefeuille</span><b class="num" data-k="contrib-total">' + chg(c.gain, sF(c.gain)) + '</b></li></ul>' +
      '<p class="muted contrib-note" data-k="contrib-regle">' + (c.inception ? "Depuis le début" : "Du " + frDate(c.baseDate)) + " au " + frDate(c.endDate) + ". Pour chaque titre : variation de la valeur de la ligne, achats et frais d’achat déduits, ventes nettes et dividendes encaissés ajoutés.</p>" +
      (carried.length ? '<p class="muted contrib-note" data-k="contrib-report">Pas de cours du jour pour ' + esc(carried.join(", ")) + " : la contribution reprend le dernier cours connu.</p>" : "");
    return { state: "ready", by: c.by, html: html };
  }

  function gainCard(p) {
    var s = p.stats || {}, complete = s.valuationComplete !== false, started = num(s.netContributionsXOF) !== 0 || (p.transactions || []).length > 0;
    var titres = (s.unrealizedXOF != null || s.realizedXOF != null) ? num(s.unrealizedXOF) + num(s.realizedXOF) : null;
    var compte = s.feesAccountXOF != null && isFinite(Number(s.feesAccountXOF)) ? num(s.feesAccountXOF) : null;
    var body;
    if (!complete || !started || titres == null || s.totalReturnXOF == null) {
      body = '<p class="muted" style="margin:0">' + (started ? "Une ligne n’a pas de cours du jour : le gain ne peut pas être décomposé tant que la valorisation est partielle." : "Ajoute un apport pour commencer.") + '</p>';
    } else {
      body = '<p class="sub">Une addition qui tombe juste</p><ul class="sum">' +
        '<li><span>Plus-value des titres, ventes passées comprises</span><b class="num" data-k="g-titres">' + sF(titres) + '</b></li>' +
        '<li><span><span class="op">' + (num(s.dividendsXOF) < 0 ? MINUS : "+") + '</span>Dividendes reçus</span><b class="num" data-k="g-div">' + F(Math.abs(num(s.dividendsXOF))) + '</b></li>' +
        (compte != null ? '<li><span><span class="op">' + (compte < 0 ? "+" : MINUS) + '</span>Frais de compte</span><b class="num" data-k="g-frais">' + F(Math.abs(compte)) + '</b></li>' : "") +
        '<li class="total"><span><span class="op">=</span>Gain total</span><b class="num" data-k="g-total">' + sF(s.totalReturnXOF) + '</b></li></ul>' +
        '<p class="sub" style="margin:12px 0 0">Frais payés en tout depuis le début : <b data-k="g-fees">' + F(s.feesXOF) + '</b>.</p>';
    }
    return '<section class="card" style="order:5" aria-labelledby="hGain"><h2 id="hGain">D’où vient le gain</h2>' + body + '</section>';
  }

  function curveNote(pts) {
    var c = (H.hist && H.hist.curve) || {}, trace = c.firstCompleteDate || (pts[0] && pts[0].date) || "", saisie = c.firstDate || "", out = [];
    if (saisie && saisie === trace) out.push("La courbe commence le " + frDate(trace) + ", date de ta première opération saisie.");
    else if (saisie && trace) out.push("La courbe commence le " + frDate(trace) + ". Ta première opération saisie date du " + frDate(saisie) + " : les jours entre les deux ne sont pas tracés, il manquait un cours pour une ligne détenue.");
    else out.push("La courbe commence le " + frDate(trace || saisie) + ", premier jour où Stone a pu la suivre.");
    var partial = num(c.pointCount) - num(c.completePointCount);
    if (partial > 0) out.push(partial + (partial > 1 ? " jours" : " jour") + " sans cours complet " + (partial > 1 ? "ne sont" : "n’est") + " pas tracé" + (partial > 1 ? "s" : "") + ".");
    if (c.truncated) out.push("Courbe allégée : " + pts.length + " points affichés sur " + num(c.pointCount) + " jours.");
    var ev = curveEvents();
    if (ev.list.length) out.push("Les repères sur la courbe sont les achats, les ventes, les versements, les retraits et les dividendes enregistrés, au jour de leur date.");
    if (ev.since) out.push("Les versements et les retraits datés du " + frDate(ev.since) + " ou d’avant ne sont pas marqués : cet écran ne connaît la date que des " + (Array.isArray(payload().transactions) ? payload().transactions.length : 0) + " dernières opérations.");
    return NEXT.aide("courbe", out.join(" "), "D’où vient cette courbe ?", "courbe-note");
  }

  var MAX_ECART = window.STONE_NEXT_CONFIG.seuils.ecartJours;
  var PERIODES = [["seance", "Séance"], ["semaine", "Semaine"], ["mois", "Mois"], ["janvier", "Depuis janvier"], ["debut", "Depuis le début"]];
  H.period = "debut"; H.idx = null; H.idxPhase = "idle";
  function isoDay(y, m, d) { function p(n) { return (n < 10 ? "0" : "") + n; } return y + "-" + p(m) + "-" + p(d); }
  function debutPeriode(k, fin) {
    var y = +fin.slice(0, 4), m = +fin.slice(5, 7), d = +fin.slice(8, 10);
    if (k === "mois") return isoDay(y, m, 1);
    if (k === "janvier") return isoDay(y, 1, 1);
    if (k === "semaine") { var t = new Date(Date.UTC(y, m - 1, d, 12)), dow = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() - (dow - 1)); return isoDay(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()); }
    if (k === "an") return jourApres(unAnAvant(fin));
    return null;
  }
  function niveauxRendement(pts) {
    var duServeur = pts.some(function (p) { return p && p.performance != null; }), n = null;
    return pts.map(function (p, i) {
      if (duServeur) { if (p.performance != null) n = num(p.performance); return n; }
      var veille = i ? num(pts[i - 1].totalValueXOF) : 0, flux = num(p.netContributionsXOF) - (i ? num(pts[i - 1].netContributionsXOF) : 0), base = veille + Math.max(flux, 0);
      if (base > 0) n = (n === null ? 1 : n) * (num(p.totalValueXOF) + Math.max(-flux, 0)) / base;
      return n;
    });
  }
  NEXT.niveauxRendement = niveauxRendement;
  function periodModel(pts, k) {
    if (!pts || pts.length < 2) return null;
    var L = pts.length - 1, fin = pts[L], start = k === "seance" ? null : debutPeriode(k, fin.date), b = -1, i;
    if (k === "seance") b = L - 1;
    else if (start !== null) for (i = 0; i < L; i++) if (pts[i].date < start) b = i;
    var inception = b < 0, v0 = inception ? 0 : num(pts[b].totalValueXOF), c0 = inception ? 0 : num(pts[b].netContributionsXOF);
    var ref = k === "seance" ? fin.date : start, tooFar = !inception && ref && dayGap(pts[b].date, ref) > MAX_ECART;
    if (tooFar) return { key: k, unmeasurable: true, baseDate: pts[b].date, endDate: fin.date };
    var niveaux = niveauxRendement(pts), depart = inception || niveaux[b] === null ? 1 : niveaux[b];
    return { key: k, inception: inception, startDate: pts[inception ? 0 : b].date, baseDate: pts[inception ? 0 : b].date, endDate: fin.date,
      gain: num(fin.totalValueXOF) - v0 - (num(fin.netContributionsXOF) - c0), pct: niveaux[L] !== null && depart > 0 ? (niveaux[L] / depart - 1) * 100 : null };
  }
  NEXT.periodModel = function (pts, k) { return periodModel(pts, k); };
  function dayGap(a, b) { return Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 86400000); }
  function indexModel(serie, m) {
    var pts = (serie && serie.points) || [], a = null, z = null, i;
    if (!pts.length) return null;
    for (i = 0; i < pts.length; i++) { if (pts[i].d <= m.baseDate) a = pts[i]; if (pts[i].d <= m.endDate) z = pts[i]; }
    if (!a || !z || !(a.v > 0) || z.d <= a.d) return null;
    if (dayGap(a.d, m.baseDate) > MAX_ECART || dayGap(z.d, m.endDate) > MAX_ECART) return null;
    return { pct: (z.v / a.v - 1) * 100, from: a.d, to: z.d };
  }
  function indexPeriod(serie, k) {
    var pts = (serie && serie.points) || [], L = pts.length - 1, i, b = null; if (L < 1) return null;
    var fin = pts[L].d, start = debutPeriode(k, fin);
    if (k === "an") start = jourApres(unAnAvant(fin));
    if (start === null) return null;
    for (i = 0; i < L; i++) if (pts[i].d < start) b = pts[i];
    if (!b || dayGap(b.d, start) > MAX_ECART) return null;
    return indexModel(serie, { baseDate: b.d, endDate: fin });
  }
  NEXT.indexPeriod = indexPeriod;
  function unAnAvant(fin) {
    var y = +fin.slice(0, 4) - 1, m = +fin.slice(5, 7), d = Math.min(+fin.slice(8, 10), new Date(Date.UTC(y, m, 0)).getUTCDate());
    return isoDay(y, m, d);
  }
  function jourApres(d) { return new Date(Date.parse(d + "T12:00:00Z") + 86400000).toISOString().slice(0, 10); }
  NEXT.unAnAvant = unAnAvant;
  function pickEstimate(list) { for (var i = 0; i < (list || []).length; i++) if (list[i].estimated) return list[i]; return null; }
  function sectorChoices(list) {
    return (list || []).filter(function (s) { var t = s.label + " " + s.symbol; return !s.estimated && !/composite/i.test(t) && !/(^|[^0-9])30($|[^0-9])/.test(t) && !/dividend|rendement/i.test(t); });
  }
  function ecartTexte(pct, idx) {
    if (pct == null) return "";
    var e = Math.round((pct - idx) * 100) / 100;
    if (Math.abs(e) < window.STONE_NEXT_CONFIG.seuils.variationNulle) return "ton portefeuille : même variation";
    return "ton portefeuille : " + df(Math.abs(e), 2) + " point" + (Math.abs(e) >= 2 ? "s" : "") + (e > 0 ? " au-dessus" : " en dessous");
  }
  NEXT.ecartTexte = ecartTexte;
  H.sector = "";
  function pickIdx(list, re) {
    for (var i = 0; i < (list || []).length; i++) { var t = list[i].label + " " + list[i].symbol; if (re.test(t) && !list[i].estimated && !/dividend|rendement/i.test(t)) return list[i]; }
    return null;
  }
  function lastIdxDate() { var d = ""; (H.idx || []).forEach(function (s) { var p = s.points || []; if (p.length && p[p.length - 1].d > d) d = p[p.length - 1].d; }); return d; }
  function loadIdx() {
    if (H.idxPhase !== "idle") return;
    H.idxPhase = "loading";
    NEXT.indices().then(function (r) {
      var ok = r && r.ok === true && Array.isArray(r.indices);
      H.idx = ok ? r.indices : null; H.idxPhase = !ok ? "error" : r.indices.length ? "ready" : "none"; NEXT.refresh();
    }, function () { H.idxPhase = "error"; NEXT.refresh(); });
  }
  function periodCard() {
    var seg = PERIODES.map(function (k) { return '<button type="button" aria-pressed="' + (H.period === k[0]) + '" data-per="' + k[0] + '">' + k[1] + '</button>'; }).join("");
    var head = '<section class="card" style="order:4" aria-labelledby="hPer"><div class="card-head"><h2 id="hPer">Gain sur une période</h2></div><div class="seg seg-wrap" role="group" aria-label="Période">' + seg + '</div>', body;
    if (H.histPhase === "loading" || H.histPhase === "idle") return head + '<div class="skel" role="status" aria-label="Calcul de la période"><i class="card-sk" style="height:60px"></i></div></section>';
    if (H.histPhase === "error") return head + '<p class="muted" style="margin:10px 0 0" data-k="per-indispo">Le gain par période n’a pas pu être calculé pour l’instant.</p></section>';
    var pts = curvePts(H.hist && H.hist.curve), m = periodModel(pts, H.period);
    if (!m) return head + '<p class="muted" style="margin:10px 0 0" data-k="per-indispo">Pas encore assez d’historique pour mesurer un gain sur une période.</p></section>';
    if (m.unmeasurable) return head + '<p class="muted" style="margin:10px 0 0" data-k="per-indispo">Gain non mesurable sur cette période : ton historique n’a pas de point assez proche du début (le plus proche date du ' + frDate(m.baseDate) + '). Essaie « Séance » ou une période plus longue.</p></section>';
    var libelle = { seance: "depuis la séance précédente (" + frDate(m.baseDate) + ")", semaine: "depuis le lundi de cette semaine", mois: "depuis le début du mois", janvier: "depuis le 1er janvier", debut: "depuis le début" }[m.key];
    var note = m.inception && m.key !== "debut" ? 'Ton portefeuille a commencé le ' + frDate(m.startDate) + ' : la période est mesurée depuis cette date.' : '';
    body = '<p class="gainline" style="margin:12px 0 0"><span class="num" data-k="per-gain">' + chg(m.gain, sF(m.gain)) + '</span>' + (m.pct != null ? ' <span data-k="per-pct">(' + chg(m.pct, sPct(m.pct, 2)) + ')</span>' : ' <span class="muted" data-k="per-pct">(rendement non calculable)</span>') + ' <span class="muted">' + libelle + ', au ' + frDate(m.endDate) + ', en rendement enchaîné, hors effet des versements (voir « Comment c’est calculé »)</span></p>' + (note ? '<p class="muted" data-k="per-note" style="margin:6px 0 0">' + note + '</p>' : '') + (m.pct != null && payload() && payload().stats && payload().stats.totalReturnPct != null ? '<p class="note" data-k="per-deux-pct" style="margin:6px 0 0">Deux pourcentages, deux calculs : « sur le versé », en haut de l’écran, compare le gain au montant versé ; le rendement enchaîné, ici, tient compte du moment où chaque versement est arrivé.</p>' : '');
    var cmp;
    if (H.idxPhase === "loading" || H.idxPhase === "idle") cmp = '<p class="muted" data-k="per-idx-attente" style="margin:10px 0 0">Chargement des indices pour la comparaison.</p>';
    else if (H.idxPhase !== "ready") cmp = '<p class="muted" data-k="per-idx-indispo" style="margin:10px 0 0">Comparaison aux indices indisponible pour l’instant.</p>';
    else {
      var estimate = pickEstimate(H.idx), choices = sectorChoices(H.idx), chosen = choices.filter(function (s) { return s.symbol === H.sector; })[0] || null;
      var wanted = [["BRVM Composite", pickIdx(H.idx, /composite/i)]];
      if (estimate) wanted.push([estimate.label, estimate]);
      wanted.push(["BRVM 30", pickIdx(H.idx, /(^|[^0-9])30($|[^0-9])/)]);
      if (chosen) wanted.push([chosen.label, chosen]);
      var rows = wanted.map(function (d) {
        var r = d[1] ? indexModel(d[1], m) : null;
        return '<li data-idx="' + esc(d[1] ? d[1].symbol : "") + '"><span>' + esc(d[0]) + '</span>' + (r ? '<span class="val"><b class="num" data-k="per-idx">' + chg(r.pct, sPct(r.pct, 2)) + '</b>' + (m.pct != null ? '<span class="ecart" data-k="per-ecart">' + ecartTexte(m.pct, r.pct) + (r.to !== m.endDate ? " (indice au " + frDate(r.to) + ")" : "") + '</span>' : '') + '</span>' : '<span class="muted" data-k="per-idx-nd">indice indisponible pour cette période</span>') + '</li>';
      }).join("");
      var choix = choices.length ? '<label class="per-choix">Ajouter un autre indice à la comparaison<select data-per-sector><option value="">Aucun</option>' + choices.map(function (s) { return '<option value="' + esc(s.symbol) + '"' + (s.symbol === H.sector ? ' selected' : '') + '>' + esc(s.label) + '</option>'; }).join("") + '</select></label>' : "";
      cmp = '<p class="sub" style="margin:14px 0 4px">Pour comparer, sur la même période</p><ul class="sum per-cmp" data-k="per-idx-liste">' + rows + '</ul>' + choix + '<p class="muted" data-k="per-idx-note" style="margin:8px 0 0">Les indices publiés par la BRVM sont sans dividendes ; ton portefeuille, lui, les inclut. Un « point » est l’écart entre deux pourcentages. La période et l’indice choisis restent les mêmes quand tu changes de portefeuille.' + (estimate ? ' La ligne « + dividendes » est une estimation de Stone, pas un indice publié.' : '') + ' Source : indices BRVM publiés, jusqu’au ' + frDate(lastIdxDate()) + '.</p>';
    }
    var how = '<details class="how" style="margin-top:10px" data-how' + (H.howOuvert ? " open" : "") + '><summary>Comment c’est calculé</summary><p class="muted" style="margin:6px 0 0">Le gain en ' + SYM + ' est la valeur de fin moins la valeur de départ moins les versements nets de la période (dividendes et frais compris). Le pourcentage enchaîne les jours : chaque versement ou retrait est neutralisé, il ne gonfle pas et ne creuse pas le rendement.</p><p class="muted" data-k="how-ecart" style="margin:6px 0 0">Le pourcentage du haut de l’écran (« sur le versé ») divise le gain par le montant versé : il peut donc différer du rendement enchaîné de « Depuis le début », qui tient compte du moment où chaque versement est arrivé.' + (H.hist && H.hist.curve && H.hist.curve.truncated ? ' La courbe est allégée : les derniers jours sont suivis un par un, les plus anciens suivent les points affichés.' : '') + '</p></details>';
    return head + body + cmp + how + '</section>';
  }

  var CPER = [["6m", "6 mois", 183], ["1a", "1 an", 365], ["debut", "Depuis le début", 0]];
  H.cper = "debut";
  var KINDS = [["versement", "Versement"], ["retrait", "Retrait"], ["dividende", "Dividende"], ["achat", "Achat"], ["vente", "Vente"]];
  function kindName(k) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i][0] === k) return KINDS[i][1]; return k; }
  function dayMinus(iso, n) { var t = Date.parse(iso + "T00:00:00Z"); return isFinite(t) ? new Date(t - n * 864e5).toISOString().slice(0, 10) : ""; }
  function curveAll() { return ((H.hist && H.hist.curve && H.hist.curve.points) || []).filter(function (x) { return x.totalValueXOF != null; }); }
  function curveShown() {
    var all = curveAll(), per = CPER.filter(function (k) { return k[0] === H.cper; })[0];
    if (!per || !per[2] || all.length < 2) return all;
    var cut = dayMinus(all[all.length - 1].date, per[2]), w = all.filter(function (x) { return x.date >= cut; });
    return w.length >= 2 ? w : all;
  }
  function curvePeriods() {
    return '<div class="seg seg-lignes" role="group" aria-label="Période de la courbe" data-k="cper">' + CPER.map(function (k) { return '<button type="button" aria-pressed="' + (H.cper === k[0]) + '" data-cper="' + k[0] + '">' + k[1] + '</button>'; }).join("") + '</div>';
  }
  function curveEvents() {
    var p = payload(), out = [], tx = Array.isArray(p.transactions) ? p.transactions : [], total = Number(p.transactionsTotal), since = "";
    if (isFinite(total) && total > tx.length && tx.length) tx.forEach(function (t) { var d = String(t.date || "").slice(0, 10); if (d && (!since || d < since)) since = d; });
    tx.forEach(function (t) {
      var ty = String(t.type || "").toUpperCase(), d = String(t.date || "").slice(0, 10);
      if (!d || (ty !== "APPORT" && ty !== "RETRAIT") || (since && d <= since)) return;
      out.push({ d: d, k: ty === "APPORT" ? "versement" : "retrait", a: Math.abs(num(t.amountXOF)), t: "" });
    });
    (p.holdingsLedger || []).forEach(function (t) {
      var ty = String(t.type || "").toUpperCase(), d = String(t.date || "").slice(0, 10);
      if (!d || (ty !== "ACHAT" && ty !== "VENTE") || /^FRACTIONNEMENT/.test(String(t.note || ""))) return;
      out.push({ d: d, k: ty === "ACHAT" ? "achat" : "vente", a: Math.abs(num(t.amountXOF)), t: String(t.ticker || "") });
    });
    (p.dividendLedger || []).forEach(function (t) { var d = String(t.date || "").slice(0, 10); if (d) out.push({ d: d, k: "dividende", a: Math.abs(num(t.amountXOF)), t: String(t.ticker || "") }); });
    return { list: out, since: since };
  }
  function curveMarks(pts) {
    var by = {}, first = pts[0].date, last = pts[pts.length - 1].date;
    curveEvents().list.forEach(function (e) {
      if (e.d < first || e.d > last) return;
      var lo = 0, hi = pts.length - 1; while (lo < hi) { var mid = (lo + hi) >> 1; if (pts[mid].date >= e.d) hi = mid; else lo = mid + 1; }
      e.i = lo; (by[lo] = by[lo] || []).push(e);
    });
    Object.keys(by).forEach(function (i) { by[i].sort(function (a, b) { return kindIdx(a.k) - kindIdx(b.k) || (a.d < b.d ? -1 : a.d > b.d ? 1 : 0); }); });
    return by;
  }
  function kindIdx(k) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i][0] === k) return i; return 99; }
  function shape(k, x, y, r) {
    x = Number(x); y = Number(y);
    var st = "stroke:var(--card);stroke-width:2;fill:var(--" + (k === "versement" ? "text" : k === "retrait" || k === "vente" ? "down" : k === "dividende" ? "warn" : "up") + ")";
    if (k === "retrait") return '<rect x="' + (x - r + 0.5) + '" y="' + (y - r + 0.5) + '" width="' + (2 * r - 1) + '" height="' + (2 * r - 1) + '" style="' + st + '"/>';
    if (k === "achat") return '<polygon points="' + x + "," + (y - r - 1) + " " + (x + r + 1) + "," + (y + r - 0.5) + " " + (x - r - 1) + "," + (y + r - 0.5) + '" style="' + st + '"/>';
    if (k === "vente") return '<polygon points="' + x + "," + (y + r + 1) + " " + (x + r + 1) + "," + (y - r + 0.5) + " " + (x - r - 1) + "," + (y - r + 0.5) + '" style="' + st + '"/>';
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="' + st + '"/>';
  }
  function curveLegend(pts) {
    var present = {}, marks = curveMarks(pts); Object.keys(marks).forEach(function (i) { marks[i].forEach(function (e) { present[e.k] = true; }); });
    var sw = function (css) { return '<i style="width:12px;height:12px;border:0;border-radius:3px;' + css + '"></i>'; };
    return '<div class="legend" data-k="legende"><span><i></i>Valeur</span><span><i class="d"></i>Versé</span>' +
      '<span>' + sw("background:var(--up);opacity:.55") + 'Gain</span><span>' + sw("background:var(--down);opacity:.55") + 'Perte</span>' +
      KINDS.filter(function (k) { return present[k[0]]; }).map(function (k) { return '<span data-k="leg-' + k[0] + '"><svg width="14" height="14" viewBox="-7 -7 14 14" aria-hidden="true" style="vertical-align:-2px;margin-right:6px">' + shape(k[0], 0, 0, 4) + '</svg>' + k[1] + '</span>'; }).join("") + '</div>';
  }

  function curveCard() {
    var inner; H.cur = null;
    if (H.histPhase === "loading" || H.histPhase === "idle") inner = '<div class="skel" role="status" aria-label="Calcul de l’historique"><i class="card-sk" style="height:160px"></i></div>';
    else if (H.histPhase === "error") inner = '<p class="muted" style="margin:0 0 10px">L’historique n’a pas pu être calculé pour l’instant.</p><button type="button" class="btn" data-hist-retry>'+NEXT.txt.reessayer+'</button>';
    else {
      var pts = curveShown();
      if (pts.length < 2) inner = '<p class="muted" style="margin:0">Pas encore assez d’historique pour tracer la courbe.</p>';
      else inner = curvePeriods() + '<div class="chart" id="chartP" data-points="' + pts.length + '" tabindex="0" role="group" aria-label="Valeur et versé jour par jour. Glisser, survoler ou utiliser les flèches gauche et droite pour lire une date."></div>' + curveLegend(pts) + '<p class="note" data-k="aide-courbe" style="margin:6px 0 0">La courbe se lit au toucher, à la souris ou aux flèches du clavier.</p>' + curveNote(pts);
    }
    return '<section class="card" style="order:6" aria-labelledby="hCurve"><h2 id="hCurve">Valeur contre versé</h2><p class="sub">Ce que vaut ton portefeuille et ce que tu y as mis</p>' + inner + '</section>';
  }

  function goalCard(d, montant) {
    var argent = montant || F;
    var goals = (Array.isArray(d.goals) ? d.goals : []).filter(function (g) { return String(g && g.portfolioId) === String(d.portfolioId || ""); });
    if (!goals.length) return "";
    var dated = goals.filter(function (g) { return /^\d{4}-\d{2}$/.test(String(g.targetMonth || "")); }).sort(function (a, b) { return String(a.targetMonth).localeCompare(String(b.targetMonth)); });
    var lead = dated[0] || goals.slice().sort(function (a, b) { return num(b.targetXOF) - num(a.targetXOF); })[0];
    var hors = NEXT.v2 && NEXT.v2.horsTotal ? NEXT.v2.horsTotal(NEXT.v2R.horsTotal.objectif) : "";
    if (hors && NEXT.etatCours().attendus.length) return '<section class="card" style="order:7" aria-labelledby="hObj"><h2 id="hObj">Objectif : ' + esc(lead.name) + '</h2><p class="note" data-k="o-sans-cours">' + esc(NEXT.v2R.plan.mots.sansCours) + '</p></section>';
    var target = num(lead.targetXOF), value = Math.max(0, num(payload().totalValueXOF)), pct = target > 0 ? value / target * 100 : 0, bar = Math.max(0, Math.min(100, pct));
    return '<section class="card" style="order:7" aria-labelledby="hObj"><h2 id="hObj">Objectif : ' + esc(lead.name) + '</h2>' +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(bar) + '" aria-label="Avancement vers l’objectif"><span style="width:' + bar.toFixed(1) + '%"></span></div>' +
      '<div class="goal"><span><b data-k="o-val">' + argent(value) + '</b> sur <span data-k="o-cible">' + argent(target) + '</span></span><b data-k="o-pct">' + df(pct, 1) + NB + '%</b></div><p class="note" data-k="o-reste" style="margin:6px 0 0">' + (d.portfolio && (d.portfolio.positions || []).some(function (x) { return x.divisionAPrendre; }) ? "Avancement incomplet : une division d’actions est à prendre en compte." : value >= target ? "Objectif atteint." : "Il reste " + argent(target - value) + " à atteindre.") + (hors ? ' <span data-k="o-hors">' + esc(hors) + '</span>' : "") + '</p></section>';
  }

  function notesOn() { var S = NEXT.state; return S.reader !== true && String((S.data || {}).portfolioId || "") !== "ALL" && !!NEXT.screens.follow && !!NEXT.ops; }
  function loadNotes() {
    if (!notesOn()) return;
    if (NT.dv.p === "idle") { NT.dv.p = "loading"; window.stoneAppels.appeler("dividendes.calendrier", undefined, { basse: true }).then(function (r) { NT.dv.d = r; NT.dv.p = r && r.ok === true ? "ready" : "none"; NEXT.refresh(); }, function () { NT.dv.p = "error"; NEXT.refresh(); }); }
    if (NT.al.p === "idle") { NT.al.p = "loading"; window.stoneAppels.appeler("alertes.liste", undefined, { basse: true }).then(function (r) { NT.al.d = r; NT.al.p = r && r.ok === true ? "ready" : "none"; NEXT.refresh(); }, function () { NT.al.p = "error"; NEXT.refresh(); }); }
  }
  function lastSession() { var m = ((NEXT.state.data || {}).market || {}).quotes || [], d = ""; m.forEach(function (q) { if (q && q.date && String(q.date) > d) d = String(q.date); }); return d; }
  function noteItem(ico, title, sub, btn, key) { return '<li class="note-item" data-note="' + key + '"><span class="note-ico" aria-hidden="true">' + ico + '</span><div class="note-b"><b data-k="n-titre">' + title + '</b>' + (sub ? '<span class="note-sub" data-k="n-sous">' + sub + '</span>' : "") + '</div>' + btn + '</li>'; }
  function noteModel(p) {
    var out = [], f = NEXT.screens.follow.model, d = NEXT.state.data || {};
    if (NT.dv.p === "ready" && NEXT.screens.activite) {
      var pend = NEXT.screens.activite.model.divPending(NT.dv.d.events, NT.dv.d.pays, p.holdingsLedger, p.dividendLedger, NEXT.localDay()).items.slice(0, 3);
      pend.forEach(function (x) { out.push({ k: "div", ico: "◎", t: "Dividende " + esc(x.ticker) + (x.noPay ? " détaché le " + frDate(x.exDate) + " (paiement non daté)" : " versé le " + frDate(x.date)) + ", pas encore enregistré", s: "Environ " + F(x.amount) + " net pour " + df(x.quantity, 0) + (x.quantity > 1 ? " titres" : " titre") + ". Ajoute-le pour que ton gain soit juste.", b: "Voir dans l’Activité", a: "act" }); });
    }
    var hits = f.evaluate(f.rules(), p.positions, num(p.totalValueXOF)), by = {}, order = [];
    hits.forEach(function (h) { var key = String(h.ruleId || f.rLabel(h.rule)); if (!by[key]) { by[key] = { rule: h.rule, hits: [] }; order.push(key); } by[key].hits.push(h); });
    order.forEach(function (key) { var g = by[key], lab = f.rLabel(g.rule); out.push({ k: "regle", ico: "◆", t: "Règle atteinte : " + esc(lab.charAt(0).toLowerCase() + lab.slice(1)), s: g.hits.map(function (h) { return esc(h.ticker) + (h.kind === "MAX_WEIGHT" ? " pèse " : " est à ") + df(Math.abs(h.current), 1) + NB + "%"; }).join(", "), b: "Voir mes règles", a: "suivre" }); });
    var jour = lastSession();
    if (NT.al.p === "ready" && jour) {
      var alerts = NT.al.d.alerts || [];
      (NT.al.d.events || []).filter(function (e) { return String(e.session || "").slice(0, 10) === jour; }).forEach(function (e) {
        var a = alerts.filter(function (x) { return x.alertId === e.alertId; })[0]; if (!a) return;
        out.push({ k: "alerte", ico: "◐", t: "Alerte déclenchée · " + esc(a.ticker || "Portefeuille"), s: esc(f.sentence(a)), b: "Voir mes alertes", a: "suivre" });
      });
    }
    return out;
  }
  function notesCard(p) {
    if (!notesOn()) return "";
    var list = noteModel(p); if (!list.length) return "";
    return '<section class="card notes" aria-labelledby="hNote" data-k="a-noter"><h2 id="hNote">À noter</h2><ul class="note-list">' + list.map(function (n) { return noteItem(n.ico, n.t, n.s, '<button type="button" class="btn" data-note-go="' + n.a + '">' + n.b + '</button>', n.k); }).join("") + '</ul></section>';
  }

  function staleLine(p) {
    if (!notesOn()) return "";
    var fr = p.operationsFreshness;
    if (!(fr && fr.stale === true && /^\d{4}-\d{2}-\d{2}$/.test(String(fr.lastDate || "")))) return "";
    return '<p class="stale-line" data-note="saisie" data-k="saisie-ligne"><span data-k="n-sous">Dernière opération saisie le ' + frDate(fr.lastDate) + '</span><span aria-hidden="true"> · </span><button type="button" class="stale-go" data-note-go="plus">Saisir</button></p>';
  }

  function opsCard() {
    return '<section class="card" data-bloc="operations" style="order:8;padding-top:6px;padding-bottom:6px"><button type="button" class="rowlink" data-ops><span>Opérations</span><span>Voir l’historique ›</span></button></section>';
  }

  function oublierAutrePortefeuille(d) { if (H.histFor && H.histFor !== (d.portfolioId || "")) { H.histFor = ""; H.histPhase = "idle"; H.hist = null; } }
  function html() {
    var d = NEXT.state.data || {}, p = payload();
    oublierAutrePortefeuille(d);
    if (!(p.positions || []).length) {
      return hero(p) + notesCard(p) + '<section class="card vide-i" data-k="premiere-op">' + pierreSvg() + '<h2>Pose ta première pierre</h2><p class="sub">Une ligne, même petite, suffit. Les chiffres se remplissent ensuite tout seuls.</p><div class="acts"><button type="button" class="btn primary" data-first-op>Ajouter ma première opération</button></div><div class="steps"><div><span class="n">1</span><b>Ajoute</b>un achat ou un dividende</div><div><span class="n">2</span><b>Regarde</b>ta valeur et ton gain</div><div><span class="n">3</span><b>Suis</b>tes dividendes</div></div></section>' +
        '<details class="card" data-k="vide-plie"' + (H.videOuvert ? " open" : "") + ' style="padding:12px 16px"><summary>Ce qui s’affichera avec tes premières opérations</summary><div class="cols"><div class="col l">' + lines(p) + periodCard() + gainCard(p) + curveCard() + '</div><div class="col r">' + moved(p) + '</div></div></details>' +
        '<div class="cols"><div class="col l">' + goalCard(d) + '</div><div class="col r">' + opsCard() + '</div></div>' + staleLine(p) + NEXT.motsCarte();
    }
    return hero(p) + notesCard(p) + '<div class="cols"><div class="col l">' + lines(p) + periodCard() + gainCard(p) + curveCard() + '</div><div class="col r">' + moved(p) + goalCard(d) + opsCard() + '</div></div>' + staleLine(p) + NEXT.motsCarte();
  }

  function niceTicks(mn, mx) {
    var span = mx - mn, e0 = Math.floor(Math.log10(span / 4)), best = null, tix = function (step) { var t = []; for (var v = Math.ceil(mn / step - 1e-9) * step; v <= mx + step * 1e-9; v += step) t.push(Math.abs(v) < step * 1e-9 ? 0 : v); return t; };
    for (var e = e0 - 1; e <= e0 + 1; e++) [1, 2, 5].forEach(function (m) {
      var step = m * Math.pow(10, e), t = tix(step), d = t.length >= 4 && t.length <= 5 ? 0 : Math.min(Math.abs(t.length - 4), Math.abs(t.length - 5));
      if (!best || d < best.d || (d === best.d && d === 0 && t.length > best.t.length)) best = { d: d, t: t };
    });
    return best && best.t.length >= 2 ? best.t : [mn, (mn + mx) / 2, mx];
  }

  function drawChart() {
    var el = document.getElementById("chartP"); if (!el) return;
    var pts = curveShown();
    if (!pts.length) return;
    var W = Math.max(el.clientWidth, 200), Ht = 190, pl = 6, pr = 6, pt = 18, pb = 22;
    var v = pts.map(function (x) { return num(x.totalValueXOF); }), c = pts.map(function (x) { return num(x.netContributionsXOF); });
    var all = v.concat(c), mn = Math.min.apply(null, all), mx = Math.max.apply(null, all), pad = (mx - mn) * 0.08 || 1; mn -= pad; mx += pad;
    var n = pts.length;
    var etiq = function (val) { return mx >= 5e6 ? df(val / 1e6, 1) + NB + NEXT.f.unite(1e6) : F(val); };
    pl = 8 + Math.ceil(Math.max.apply(null, niceTicks(mn, mx).map(function (t) { return etiq(t).length; })) * 7);
    function X(i) { return pl + (W - pl - pr) * (i / (n - 1)); }
    function Y(val) { return pt + (Ht - pt - pb) * (1 - (val - mn) / (mx - mn)); }
    var s = '<svg data-pl="' + pl + '" viewBox="0 0 ' + W + ' ' + Ht + '" width="' + W + '" height="' + Ht + '" role="img" aria-label="Courbe de la valeur du portefeuille contre le total versé : valeur ' + F(v[n - 1]) + ' pour ' + F(c[n - 1]) + ' versés.">';
    var tickTxt = "";
    niceTicks(mn, mx).forEach(function (val) { var y = Y(val); s += '<line class="grid" x1="' + pl + '" x2="' + W + '" y1="' + y + '" y2="' + y + '"/>'; tickTxt += '<text class="ylab" text-anchor="end" x="' + (pl - 6) + '" y="' + (y + 4) + '">' + etiq(val) + '</text>'; });
    function zone(top, bot) { var d = ""; top.forEach(function (val, i) { d += (i ? "L" : "M") + X(i).toFixed(1) + "," + Y(val).toFixed(1); }); for (var j = n - 1; j >= 0; j--) d += "L" + X(j).toFixed(1) + "," + Y(bot[j]).toFixed(1); return d + "Z"; }
    s += '<path class="zone" data-k="zone-gain" d="' + zone(v.map(function (x, i) { return Math.max(x, c[i]); }), c) + '" style="fill:var(--up);opacity:.42;stroke:none"/>';
    s += '<path class="zone" data-k="zone-perte" d="' + zone(c, v.map(function (x, i) { return Math.min(x, c[i]); })) + '" style="fill:var(--down);opacity:.42;stroke:none"/>';
    [[c, "l2"], [v, "l1"]].forEach(function (ser) { var dd = ""; ser[0].forEach(function (val, i) { dd += (i ? "L" : "M") + X(i).toFixed(1) + "," + Y(val).toFixed(1); }); s += '<path class="' + ser[1] + '" d="' + dd + '"/>'; });
    var marks = curveMarks(pts), groups = [], byIdx = {};
    Object.keys(marks).map(Number).sort(function (a, b) { return a - b; }).forEach(function (i) { var gr = groups[groups.length - 1]; if (gr && X(i) - X(gr.i[0]) < 12) gr.i.push(i); else groups.push({ i: [i] }); });
    groups.forEach(function (gr) {
      var ev = [], kinds = [], dates = {}, first = {}, cx = 0, cy = 0;
      gr.i.forEach(function (i) { ev = ev.concat(marks[i]); cx += X(i); cy += Y(v[i]); });
      ev.sort(function (a, b) { return kindIdx(a.k) - kindIdx(b.k) || (a.d < b.d ? -1 : a.d > b.d ? 1 : 0); });
      ev.forEach(function (e) { if (kinds.indexOf(e.k) < 0) { kinds.push(e.k); first[e.k] = e.i; } (dates[e.k] = dates[e.k] || []).push(e.d); first[e.k] = Math.min(first[e.k], e.i); });
      for (var q = gr.i[0]; q <= gr.i[gr.i.length - 1]; q++) byIdx[q] = ev;
      var half = (kinds.length - 1) * 5; cx = Math.max(half + 8, Math.min(W - half - 8, cx / gr.i.length)); cy = cy / gr.i.length;
      kinds.forEach(function (k, j) { s += '<g class="rep" data-k="repere-op" data-kind="' + k + '" data-dates="' + dates[k].join(",") + '" data-i="' + first[k] + '" data-n="' + dates[k].length + '">' + shape(k, (cx + (j - (kinds.length - 1) / 2) * 10).toFixed(1), cy.toFixed(1), 4.5) + '</g>'; });
    });
    s += tickTxt;
    s += '<circle class="dot-fin" data-k="point-aujourdhui" cx="' + X(n - 1).toFixed(1) + '" cy="' + Y(v[n - 1]).toFixed(1) + '" r="3.5" style="fill:var(--accent);stroke:var(--card);stroke-width:2"/>';
    s += '<text class="xlab" text-anchor="start" x="' + X(0) + '" y="' + (Ht - 4) + '">' + esc(frDate(pts[0].date)) + '</text><text class="xlab" text-anchor="end" x="' + X(n - 1) + '" y="' + (Ht - 4) + '">' + esc(frDate(pts[n - 1].date)) + '</text>';
    s += '<g class="curs" data-k="repere" aria-hidden="true"><line class="cur" x1="0" x2="0" y1="' + pt + '" y2="' + (Ht - pb) + '"/><circle class="dot2" r="3.5" cx="0" cy="0"/><circle class="dot" r="4.5" cx="0" cy="0"/></g></svg>';
    el.innerHTML = '<div class="lecture" data-k="bulle" role="status" aria-live="polite"></div>' + s;
    H.geo = { W: W, pl: pl, pr: pr, n: n, pts: pts, v: v, c: c, X: X, Y: Y, bot: Ht - pb, marks: byIdx };
    el.setAttribute("data-graphe", "accueil");
    NEXT.graphe.pose(el, { n: n, index: function (x, conteneur, e) { return curAt(conteneur, e); }, montre: curShow });
  }

  function curIndex(el, clientX) {
    var g = H.geo; if (!g) return 0; var sv = el.querySelector("svg"), r = (sv || el).getBoundingClientRect(), k = r.width > 0 ? g.W / r.width : 1, x = (clientX - r.left) * k, best = 0, bd = 1e9;
    if (!(r.width > 0)) return 0;
    for (var i = 0; i < g.n; i++) { var dd = Math.abs(g.X(i) - x); if (dd < bd) { bd = dd; best = i; } }
    return best;
  }
  function curAt(c, e) {
    var rep = e.target.closest && e.target.closest(".rep");
    if (rep) { var gi = Number(rep.getAttribute("data-i")); if (isFinite(gi)) return gi; }
    return curIndex(c, e.clientX);
  }
  function curveEvLines(list, day) {
    if (!list || !list.length) return "";
    var lines = list.slice(0, 4).map(function (e) { return '<span data-k="b-op" data-kind="' + e.k + '" data-date="' + e.d + '" style="white-space:normal">' + kindName(e.k) + (e.t ? " " + esc(e.t) : "") + (e.a > 0 ? " " + F(e.a) : "") + (e.d !== day ? " (le " + frDate(e.d) + ")" : "") + '</span>'; });
    if (list.length > 4) lines.push('<span data-k="b-op-plus" style="white-space:normal">et ' + (list.length - 4) + (list.length - 4 > 1 ? " autres moments" : " autre moment") + '</span>');
    return lines.join("");
  }
  function curShow(i) {
    var el = document.getElementById("chartP"), g = H.geo; if (!el || !g) return;
    i = Math.max(0, Math.min(g.n - 1, i)); H.cur = i;
    var x = g.X(i), gr = el.querySelector(".curs"), lect = el.querySelector(".lecture"); if (!gr || !lect) return;
    gr.querySelector("line").setAttribute("x1", x); gr.querySelector("line").setAttribute("x2", x);
    var cs = gr.querySelectorAll("circle"); cs[0].setAttribute("cx", x); cs[0].setAttribute("cy", g.Y(g.c[i])); cs[1].setAttribute("cx", x); cs[1].setAttribute("cy", g.Y(g.v[i]));
    var T = NEXT.motsGraphe();
    lect.innerHTML = '<b data-k="b-date">' + esc(frDate(g.pts[i].date)) + '</b><span data-k="b-val">' + T.valeur + " " + F(g.v[i]) + '</span><span data-k="b-verse">' + T.verse + " " + F(g.c[i]) + '</span><span data-k="b-ecart">' + T.ecart + " " + sF(g.v[i] - g.c[i]) + '</span>' + curveEvLines((g.marks || {})[i], g.pts[i].date);
  }
  function loadPrev() {
    var p = payload(), want = [];
    (p.positions || []).forEach(function (pos) {
      var t = pos.ticker, q = quoteOf(t);
      if (!t || !(num(pos.quantity) > 0) || !q || !q.date || H.prevAsked[t + "|" + q.date]) return;
      H.prevAsked[t + "|" + q.date] = true;
      want.push({ t: t, q: q });
    });
    if (!want.length) return;
    function apply(w, list) {
      var pts = Array.isArray(list) ? list.filter(function (x) { return x && x.d && Number(x.c) > 0; }) : [], n = pts.length, prev = 0;
      if (n > 1 && pts[n - 1].d === w.q.date) prev = Number(pts[n - 2].c); else if (n && pts[n - 1].d < w.q.date) prev = Number(pts[n - 1].c);
      if (prev > 0) { H.prev[w.t] = prev; NEXT.refresh(); }
    }
    function single(w) {
      window.stoneAppels.appeler("marche.historique", { ticker: w.t }).then(function (r) { apply(w, r && r.ok === true ? r.points : null); }, function () { });
    }
    if (want.length < 2) { want.forEach(single); return; }
    for (var k = 0; k < want.length; k += 30) (function (lot) {
      window.stoneAppels.appeler("marche.historiquegroupe", { tickers: lot.map(function (w) { return w.t; }) }, { retries: 0 }).then(function (r) {
        if (!(r && r.ok === true && Array.isArray(r.items))) { lot.forEach(single); return; }
        var by = {};
        r.items.forEach(function (it) { if (it && it.ok === true && Array.isArray(it.points)) by[String(it.ticker)] = it.points; });
        lot.forEach(function (w) { if (by[w.t]) apply(w, by[w.t]); else single(w); });
      }, function () { lot.forEach(single); });
    })(want.slice(k, k + 30));
  }

  function loadHistory() {
    var d = NEXT.state.data || {}, pid = d.portfolioId || "";
    if (H.histFor === pid && H.histPhase !== "idle") return;
    H.histFor = pid; H.histPhase = "loading"; H.hist = null;
    window.stoneAppels.appeler("portefeuille.historique", { portfolioId: pid }).then(function (r) {
      if (H.histFor !== pid) return;
      if (!r || r.ok !== true) { H.histPhase = "error"; } else { H.hist = r; H.histPhase = "ready"; }
      NEXT.refresh();
    }, function (e) { if (H.histFor !== pid) return; H.histPhase = "error"; H.histError = e; NEXT.refresh(); });
  }

  var root = document.getElementById("root");
  function noteBloc(d, ouvert) { if (!d.getAttribute) return; if (d.hasAttribute("data-how")) H.howOuvert = ouvert; else if (d.getAttribute("data-k") === "vide-plie") H.videOuvert = ouvert; }
  root.addEventListener("click", function (e) { var sm = e.target && e.target.closest && e.target.closest("summary"), d = sm && sm.parentNode; if (d) noteBloc(d, !d.open); }, true);
  root.addEventListener("toggle", function (e) { var d = e.target; if (d) noteBloc(d, d.open === true); }, true);
  root.addEventListener("click", function (e) {
    if (NEXT.state.tab !== "portfolio" || NEXT.state.phase !== "ready") return;
    var el0, t = e.target, sBtn = t.closest("[data-sort]");
    if (sBtn) { H.sort = sBtn.getAttribute("data-sort"); NEXT.refresh(); var again = root.querySelector('[data-sort="' + H.sort + '"]'); if (again) again.focus(); return; }
    var l = t.closest(".lg");
    if (l) { var tk = l.getAttribute("data-t"); H.open = H.open === tk ? "" : tk; NEXT.refresh(); var a = root.querySelector('.lg[data-t="' + tk + '"]'); if (a) a.focus(); return; }
    var lBtn = t.closest("[data-lper]");
    if (lBtn) { H.linePeriod = lBtn.getAttribute("data-lper"); if (H.linePeriod === "mois" || H.linePeriod === "debut") loadLong(); NEXT.refresh(); var lAgain = root.querySelector('[data-lper="' + H.linePeriod + '"]'); if (lAgain) lAgain.focus(); return; }
    var cBtn = t.closest("[data-cper]");
    if (cBtn) { H.cper = cBtn.getAttribute("data-cper"); NEXT.refresh(); var cAgain = root.querySelector('[data-cper="' + H.cper + '"]'); if (cAgain) cAgain.focus(); return; }
    var pBtn = t.closest("[data-per]");
    if (pBtn) { H.period = pBtn.getAttribute("data-per"); NEXT.refresh(); var pAgain = root.querySelector('[data-per="' + H.period + '"]'); if (pAgain) pAgain.focus(); return; }
    if (t.closest("[data-hist-retry]")) { H.histPhase = "idle"; loadHistory(); NEXT.refresh(); return; }
    if (t.closest("[data-fiche]")) { var ft = t.closest("[data-fiche]").getAttribute("data-fiche"); if (NEXT.openFiche) NEXT.openFiche(ft); else NEXT.toast("La fiche d’un titre arrive au lot 2"); return; }
    if (t.closest("[data-ops]")) { NEXT.openActivite(); return; }
    if (t.closest("[data-first-op]")) { NEXT.openSheet(); return; }
    if ((el0 = t.closest("[data-note-go]"))) { var go0 = el0.getAttribute("data-note-go"); if (go0 === "act") NEXT.openActivite(); else if (go0 === "suivre") NEXT.go("follow"); else if (go0 === "plus") NEXT.openSheet(); return; }
  });
  root.addEventListener("change", function (e) {
    if (NEXT.state.tab !== "portfolio" || !e.target || !e.target.matches("[data-per-sector]")) return;
    H.sector = e.target.value; NEXT.refresh(); var s = root.querySelector("[data-per-sector]"); if (s) s.focus();
  });
  window.addEventListener("resize", function () { if (NEXT.state.tab === "portfolio") drawChart(); });

  NEXT.fmt = { F: F, sF: sF, sPct: sPct, df: df, nf: nf, esc: esc, num: num, chg: chg, frDate: frDate, state: state };
  NEXT.mineOrder = function () { var p = payload(); return p ? sortedPositions(p).map(function (x) { return String(x.ticker); }) : []; };
  NEXT.screens.portfolio = { html: html, mount: function () { loadHistory(); loadPrev(); loadSparks(); loadIdx(); loadNotes(); drawChart(); }, model: { sessionModel: sessionModel, periodModel: periodModel, indexModel: indexModel, H: H, NT: NT, coursModel: coursModel, coursDates: coursDates, gainPctOf: gainPctOf, notesOn: notesOn, noteModel: noteModel, goalCard: goalCard, staleLine: staleLine, oublierAutrePortefeuille: oublierAutrePortefeuille, loadLong: loadLong } };
  NEXT.refresh();
})();
;
(function () {
  "use strict";
  var NEXT = window.NEXT, X = NEXT.fmt, NB = " ", MINUS = "−"; var ABS = NEXT.f.absent, SYM = NEXT.f.symbole;
  var esc = X.esc, num = X.num, F = X.F, sF = X.sF, sPct = X.sPct, df = X.df, chg = X.chg, frDate = X.frDate;
  var PAGE = 10, PERIODS = [["SEM", 0, "Cette semaine", "Cette semaine"], ["1M", 1, "1 M", "1 mois"], ["3M", 3, "3 M", "3 mois"], ["6M", 6, "6 M", "6 mois"], ["YTD", 0, "Depuis janvier", "Depuis janvier"], ["1A", 12, "1 A", "1 an"], ["2A", 24, "2 A", "2 ans"]];
  var FS = {}, EV = { phase: "idle", data: null };

  function today() { return new Date().toISOString().slice(0, 10); }
  function st(t) {
    if (!FS[t]) FS[t] = { t: t, hist: { p: "idle", d: null }, docs: { p: "idle", d: null }, card: { p: "idle", d: null }, period: "6M", shown: PAGE, tg: JSON.parse(JSON.stringify(SIMPLE)), fine: false, gloss: "", why: "", rank: "", rankSort: "v", rankDir: -1 };
    return FS[t];
  }
  function data() { return NEXT.state.data || {}; }
  function quote(t) { var q = ((data().market || {}).quotes) || []; for (var i = 0; i < q.length; i++) if (q[i].ticker === t) return q[i]; return null; }
  function position(t) { var a = ((data().portfolio || {}).positions) || []; for (var i = 0; i < a.length; i++) if (a[i].ticker === t) return a[i]; return null; }
  function weight(t) { var a = ((data().portfolio || {}).allocation) || []; for (var i = 0; i < a.length; i++) if (a[i].ticker === t) return num(a[i].weightPct); return null; }
  function ficheOpen() { return data().fiche === true; }
  function series(f) { var d = f.hist.d; return d && d.ok === true && Array.isArray(d.points) ? d.points.filter(function (p) { return p && p.d && p.c > 0; }) : []; }
  function adjApplied(f) { var a = f.hist.d && f.hist.d.adjustments; return a && Array.isArray(a.applied) ? a.applied : []; }
  function rebase(f, date, v) { var out = Number(v); adjApplied(f).forEach(function (op) { if (String(date) < op.date) out = op.kind === "REGROUPEMENT" ? out * op.ratio : out / op.ratio; }); return out; }

  function dividendeAjuste(t, f, date, v) {
    var ecart = function (a, b) { return Math.abs(Date.parse(a) - Date.parse(b)) / 864e5; }, out = Number(rebase(f, date, v)), vus = adjApplied(f).map(function (o) { return String(o.date); });
    var l = ((EV.data && EV.data.ajustements) || []).filter(function (a) { return Array.isArray(a) && a[0] === t && Number(a[2]) > 0; });
    l.forEach(function (a) { var d = String(a[1]); if (d > String(date) && !vus.some(function (x) { return ecart(x, d) <= 10; })) { vus.push(d); out = out / Number(a[2]); } });
    return { v: out, sur: f.hist.p === "ready" || l.length > 0 };
  }

  function load(f, key, name, payload, retry) {
    if (f[key].p !== "idle" && !retry) return;
    f[key].p = "loading";
    window.stoneAppels.appeler(name, payload).then(function (r) { f[key].d = r; f[key].p = r && r.ok === true ? "ready" : "none"; NEXT.refresh(); },
      function () { f[key].p = "error"; NEXT.refresh(); });
  }
  var OPS = { key: "", p: "idle", extra: [] };
  function opsKey() { var d = data(); return String(NEXT.state.data && NEXT.state.data.portfolioId || "") + ":" + num((d.portfolio || {}).transactionsTotal); }
  function allOps() {
    var pf = data().portfolio || {}, base = pf.transactions || [];
    if (OPS.key !== opsKey() || !OPS.extra.length) return base;
    var known = {}; base.forEach(function (r) { known[String(r.transactionId || "")] = true; });
    return base.concat(OPS.extra.filter(function (r) { return !known[String(r.transactionId || "")]; }));
  }
  function opsPartial() { var pf = data().portfolio || {}, total = num(pf.transactionsTotal); return total > allOps().length; }
  function loadOps() {
    var S = NEXT.state, pf = data().portfolio || {}, id = String(S.data && S.data.portfolioId || ""), total = num(pf.transactionsTotal), have = (pf.transactions || []).length, key = opsKey();
    if (S.reader || !id || id === "ALL" || !(total > have) || (OPS.key === key && OPS.p !== "idle")) return;
    OPS = { key: key, p: "loading", extra: [] }; var mine = OPS, pages = 0;
    function step() {
      window.stoneAppels.appeler("operations.page", { portfolioId: id, offset: have + mine.extra.length }).then(function (r) {
        if (mine !== OPS) return;
        if (!r || r.ok !== true || String(r.portfolioId || "") !== id || String(r.ownerId || "") !== String(S.data.ownerId || "") || !Array.isArray(r.transactions)) { mine.p = "error"; NEXT.refresh(); return; }
        mine.extra = mine.extra.concat(r.transactions); pages += 1;
        if (!r.transactions.length || have + mine.extra.length >= total || pages >= 20) { mine.p = "ready"; NEXT.refresh(); } else step();
      }, function () { if (mine === OPS) { mine.p = "error"; NEXT.refresh(); } });
    }
    step();
  }
  var LEC = { p: "idle", d: null };
  function lecturesLoad() {
    if (LEC.p !== "idle") return; LEC.p = "loading";
    window.stoneAppels.appeler("comptes.donnees", {}).then(function (r) {
      var v = r && r.ok === true ? r.vue : null;
      LEC.d = v && v.format === 2 && Array.isArray(v.titres) ? v.titres : null; LEC.p = LEC.d ? "ready" : "none"; if (LEC.d) NEXT.refresh();
    }, function () { LEC.p = "none"; });
  }
  function dernierRapport(f) {
    var d = f && f.docs, best = null;
    if (!d || d.p !== "ready" || !d.d) return "";
    (d.d.sections || []).forEach(function (s) {
      (s.items || []).forEach(function (i) {
        var iso = String(i.date || "").slice(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || !/rapport|états financiers|résultats/i.test(String(s.label) + " " + String(i.title))) return;
        if (!best || iso > best.date) best = { date: iso, titre: String(i.title) };
      });
    });
    return best ? clean(best.titre).replace(/\.+$/, "") + " (" + frDate(best.date) + ")" : "";
  }
  function lecturesLigne(t) {
    if (LEC.p !== "ready" || !LEC.d) return "";
    var x = null; for (var i = 0; i < LEC.d.length; i++) if (LEC.d[i].t === t) { x = LEC.d[i]; break; }
    var D = x && x.lecture; if (!D || typeof D.tendance !== "string" || !D.tendance) return "";
    var pub = D.gros && typeof D.pub === "string" && D.pub ? D.pub : dernierRapport(st(t)) || "pas de publication récente";
    return '<p class="note lect2" data-k="deux-lectures" style="margin:0 0 10px"><b>Deux lectures.</b> Tendance de fond : <span data-k="lect-fond">' + esc(D.tendance) + '</span> (plusieurs années de signaux). Dernière publication : <span data-k="lect-pub">' + esc(pub) + '</span>' + (D.diverge ? ' <span data-k="lect-diverge">Les deux lectures divergent.</span>' : "") + '</p>';
  }
  function lire(t) {
    var f = st(t);
    loadOps();
    load(f, "hist", "marche.historique", { ticker: t });
    load(f, "docs", "titre.documents", { ticker: t });
    if (ficheOpen()) load(f, "card", "titre.comptes", { ticker: t, part: "base" });
    if (EV.phase === "idle") {
      EV.phase = "loading";
      window.stoneAppels.appeler("dividendes.calendrier").then(function (r) { EV.data = r; EV.phase = r && r.ok === true ? "ready" : "none"; NEXT.refresh(); }, function () { EV.phase = "error"; NEXT.refresh(); });
    }
    return f;
  }
  function ensure(t) { var f = lire(t); if (ficheOpen()) lecturesLoad(); return f; }

  function header(t, f) {
    var q = quote(t), pts = series(f), last = pts.length ? pts[pts.length - 1] : null;
    var close = q && q.close > 0 ? q.close : last ? last.c : 0;
    var date = q && q.date ? q.date : last ? last.d : "";
    var bourse = (((data().market || {}).quotes) || []).reduce(function (m, x) { var d = String(x.date || "").slice(0, 10); return d > m ? d : m; }, ""), avant = !!date && String(date).slice(0, 10) < bourse;
    var sg = NEXT.sessionGain(q && !avant ? { close: close, variationPct: q.variationPct, date: date } : null, 0, pts), v = sg ? sg.pct : null;
    var name = (q && q.name) || "";
    if (!(close > 0)) {
      var h = f.hist, mots = NEXT.txt;
      if (h.p === "idle" || h.p === "loading") return '<section class="tkh" data-bloc="tete"><p class="name">' + esc(name) + '</p><p class="src" role="status" data-k="cours-attente">' + esc(mots.coursAttente) + '</p></section>';
      if (h.p !== "ready" || !Array.isArray(h.d.points) || h.d.points.length) return '<section class="tkh" data-bloc="tete" role="alert"><p class="name">' + esc(name) + '</p><p class="src" data-k="cours-absents">' + esc(mots.coursAbsents) + '</p><button type="button" class="btn" data-fiche-retry>' + esc(NEXT.txt.reessayer) + '</button></section>';
      return '<section class="tkh" data-bloc="tete" aria-label="Cours de ' + esc(t) + '"><p class="name">' + esc(name) + '</p><p class="price" data-k="cours">Pas encore coté</p><p class="src">Aucun cours de clôture connu pour ce titre. S’il vient d’entrer en bourse, il apparaîtra à sa première séance.</p></section>';
    }
    return '<section class="tkh" data-bloc="tete" aria-label="Cours de ' + esc(t) + '"><p class="name">' + esc(name) + '</p><p class="price num" data-k="cours">' + F(close) + '</p>' +
      '<p class="chgline" data-k="var">' + (v == null ? '<span class="muted">' + (avant ? "pas d’échange à la dernière séance" : "variation indisponible") + '</span>' : chg(v, sPct(v, 2)) + ' <span class="muted">sur la séance</span>') + '</p>' +
      gainLine(t, close, v, date, pts) +
      '<p class="src" data-k="source">' + (date ? "Séance du " + weekdayFr(date) + " " + frDate(date) + ". " : "") + 'Source : BRVM, cours de clôture.</p></section>';
  }
  function weekdayFr(d) { var n = new Date(d + "T12:00:00Z").getUTCDay(); return ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"][n]; }
  function gainSeance(t, close, v, date, pts) {
    var p = position(t), qty = p && !p.divisionAPrendre ? num(p.quantity) : 0; if (!(qty > 0) || !(close > 0)) return null;
    var n = pts ? pts.length : 0, prevReal = 0;
    if (n > 1 && pts[n - 1].d === date) prevReal = Number(pts[n - 2].c); else if (n && pts[n - 1].d < date) prevReal = Number(pts[n - 1].c);
    return NEXT.sessionGain({ close: close, variationPct: v, date: date }, qty, null, prevReal);
  }
  function gainLine(t, close, v, date, pts) {
    var g = gainSeance(t, close, v, date, pts); if (!g) return "";
    var qty = num(position(t).quantity), gap = g.gap, total = g.total;
    return '<p class="chgline" style="margin-top:2px" data-k="gain-seance">' + chg(total, sF(total)) + ' <span class="muted">sur tes ' + X.nf.format(qty).replace(/[  ]/g, NB) + ' titres : ' + X.nf.format(qty).replace(/[  ]/g, NB) + NB + '×' + NB + sF(gap) + '</span></p>';
  }

  function iso(d) { return d.toISOString().slice(0, 10); }
  function addDays(s, n) { var d = new Date(s + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); }
  function moisAvant(s, n) { var d = new Date(s + "T12:00:00Z"), j = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() - n); d.setUTCDate(Math.min(j, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate())); return iso(d); }
  function departMois(serie, fin, n) { var cible = moisAvant(fin, n), i = serie.length - 1; while (i >= 0 && serie[i].d > cible) i--; return i; }
  NEXT.departMois = departMois;
  function finSerie(f, all) { var q = quote(f.t), d = all.length ? all[all.length - 1].d : "", j = q && q.close > 0 && q.date ? String(q.date).slice(0, 10) : ""; return j > d ? j : d; }
  function tropCourte(f, all, mois) { return mois > 0 && all.length > 0 && departMois(all, finSerie(f, all), mois) < 0; }
  function periodeCourte(f, id) { var p = PERIODS.concat([PERIODE_LONGUE]).filter(function (x) { return x[0] === id; })[0]; return !!p && tropCourte(f, series(f), p[1]); }
  function mondayOf(s) { var w = new Date(s + "T12:00:00Z").getUTCDay(); return addDays(s, -((w + 6) % 7)); }
  function closesOf(a) { return a.map(function (p) { return p.c; }); }
  function mean(a) { var s = 0; a.forEach(function (v) { s += v; }); return a.length ? s / a.length : 0; }
  function smaSeries(cl, n) { return cl.map(function (_v, i) { return i < n - 1 ? null : mean(cl.slice(i - n + 1, i + 1)); }); }
  function rsiSeries(v, n) {
    var out = v.map(function () { return null; }); if (v.length <= n) return out;
    var g = 0, l = 0, i, d;
    for (i = 1; i <= n; i++) { d = v[i] - v[i - 1]; if (d > 0) g += d; else l -= d; }
    g /= n; l /= n; out[n] = l === 0 ? 100 : 100 - 100 / (1 + g / l);
    for (i = n + 1; i < v.length; i++) { d = v[i] - v[i - 1]; g = (g * (n - 1) + Math.max(0, d)) / n; l = (l * (n - 1) + Math.max(0, -d)) / n; out[i] = l === 0 ? 100 : 100 - 100 / (1 + g / l); }
    return out;
  }
  function bollSeries(cl, n, k) {
    var h = [], b = [];
    cl.forEach(function (_v, i) {
      if (i < n - 1) { h.push(null); b.push(null); return; }
      var w = cl.slice(i - n + 1, i + 1), m = mean(w), sd = Math.sqrt(mean(w.map(function (x) { return (x - m) * (x - m); })));
      h.push(m + k * sd); b.push(m - k * sd);
    });
    return { h: h, b: b };
  }
  function extremes(pts) {
    var hi = -Infinity, lo = Infinity, iHi = -1, iLo = -1;
    pts.forEach(function (p, i) { if (p.c >= hi) { hi = p.c; iHi = i; } if (p.c <= lo) { lo = p.c; iLo = i; } });
    return pts.length ? { hi: hi, lo: lo, dHi: pts[iHi].d, dLo: pts[iLo].d, iHi: iHi, iLo: iLo } : null;
  }

  var PERIODE_LONGUE = ["3A", 36, "3 A", "3 ans"];
  function avecVeille(all, debut, pts) { var i = all.length - 1; while (i >= 0 && all[i].d >= debut) i--; return i >= 0 ? [all[i]].concat(pts) : pts; }
  function windowOf(f) {
    var all = series(f), id = f.period, T = today(), pts, note = "", short = false;
    if (id === "SEM") {
      var mon = mondayOf(T); pts = all.filter(function (p) { return p.d >= mon && p.d <= T; });
      if (pts.length || finSerie(f, all) >= mon) pts = avecVeille(all, mon, pts);
      else {
        var pm = addDays(mon, -7); pts = all.filter(function (p) { return p.d >= pm && p.d < mon; });
        note = pts.length ? "Pas encore de séance cette semaine : voici la semaine précédente, du " + frDate(pts[0].d) + " au " + frDate(pts[pts.length - 1].d) + "." : "Aucune séance cette semaine ni la semaine précédente.";
        if (pts.length) pts = avecVeille(all, pm, pts);
      }
    } else if (id === "YTD") {
      var y = T.slice(0, 4) + "-01-01"; pts = all.filter(function (p) { return p.d >= y && p.d <= T; });
      if (pts.length || finSerie(f, all) >= y) pts = avecVeille(all, y, pts); else note = "Aucune séance depuis le 1er janvier : l’année vient de commencer.";
    } else {
      var per = PERIODS.concat([PERIODE_LONGUE]).filter(function (x) { return x[0] === id; })[0] || PERIODS[3];
      pts = per[1] > 0 && all.length ? all.slice(Math.max(0, departMois(all, finSerie(f, all), per[1]))) : all;
      if (tropCourte(f, all, per[1])) {
        short = true;
        note = (all[0].d > addDays(T, -700) ? "Coté depuis le " : "Historique disponible depuis le ") + frDate(all[0].d) + ", " + all.length + (all.length > 1 ? " séances" : " séance") + " en tout : l’historique est plus court que cette période (" + per[3] + ").";
      }
    }
    return { pts: pts, note: note, all: all, short: short };
  }
  function fermee(f, pts) {
    var q = quote(f.t), p = pts.map(function (x) { return { d: x.d, c: x.c }; }), der = p[p.length - 1];
    if (der && q && q.close > 0 && q.date && String(q.date).slice(0, 10) > der.d) p.push({ d: String(q.date).slice(0, 10), c: Number(q.close) });
    return p;
  }
  function fenetre(f, id) {
    var w = windowOf(id ? { t: f.t, hist: f.hist, period: id } : f);
    return { pts: fermee(f, w.pts), court: w.short, debut: w.all.length ? w.all[0].d : "" };
  }
  function tendance(t, ids, seances) {
    var f = st(t), tout, n, der, r, avant; if (f.hist.p !== "ready") return { etat: f.hist.p };
    tout = fermee(f, series(f)); n = tout.length; if (n < 2) return { etat: "vide" };
    der = tout[n - 1]; r = { etat: "pret", date: der.d, debut: tout[0].d, periodes: {}, departs: {}, moyenne: null, baissiere: false };
    ids.forEach(function (id) { var w = fenetre(f, id), a = w.pts[0]; r.periodes[id] = w.court || w.pts.length < 2 ? null : der.c / a.c - 1; r.departs[id] = a ? a.d : ""; });
    if (n >= seances) r.moyenne = der.c / (tout.slice(-seances).reduce(function (s, p) { return s + p.c; }, 0) / seances) - 1;
    avant = function (jours) { var d = addDays(der.d, -jours), i = n - 1; while (i >= 0 && tout[i].d > d) i--; return i >= 0 && tout[i].d >= addDays(d, -20) ? tout[i].c : null; };
    var m1 = avant(30), m12 = avant(365); r.baissiere = !!(m1 && m12 && m1 / m12 < 1 && r.moyenne !== null && r.moyenne < 0);
    return r;
  }

  function covers52(all, asOf) { return all.length > 0 && all[0].d <= addDays(asOf, -364); }
  function coversYtd(all, T) { return all.length > 0 && all[0].d <= T.slice(0, 4) + "-01-07"; }

  function model(f) {
    var W = windowOf(f), all = W.all, pts = W.pts, cl = closesOf(all), off = pts.length ? all.indexOf(pts[0]) : 0, n = pts.length, tg = f.tg, m = { W: W, pts: pts, n: n, tg: tg, off: off };
    var cut = function (a) { return a.slice(off, off + n); };
    m.sma20 = smaSeries(cl, 20); m.sma50 = smaSeries(cl, 50); m.rsi = rsiSeries(cl, 14); m.boll = bollSeries(cl, 20, 2);
    m.ex = n ? extremes(pts) : null;
    var T = today(), asOf = all.length ? all[all.length - 1].d : "";
    m.y52 = asOf && covers52(all, asOf) ? extremes(all.filter(function (p) { return p.d >= addDays(asOf, -364); })) : null;
    m.ytd = coversYtd(all, T) ? extremes(all.filter(function (p) { return p.d >= T.slice(0, 4) + "-01-01" && p.d <= T; })) : null;
    m.first = all.length ? all[0].d : ""; m.count = all.length;
    m.fib = [];
    if (n >= 5 && m.ex && m.ex.hi > m.ex.lo) { var up = m.ex.iHi > m.ex.iLo, gap = m.ex.hi - m.ex.lo; [0.236, 0.382, 0.5, 0.618, 0.786].forEach(function (k) { m.fib.push({ k: k, v: up ? m.ex.hi - k * gap : m.ex.lo + k * gap }); }); }
    m.s20 = cut(m.sma20); m.s50 = cut(m.sma50); m.r = cut(m.rsi); m.bh = cut(m.boll.h); m.bb = cut(m.boll.b);
    m.marks = []; var p0 = position(f.t); m.pru = p0 && !p0.divisionAPrendre && num(p0.averageCostXOF) > 0 ? num(p0.averageCostXOF) : null;
    if (n) allOps().forEach(function (x) {
      var ty = String(x.type || "").toUpperCase(), d = String(x.date || "");
      if (String(x.ticker || "").toUpperCase() !== f.t || (ty !== "ACHAT" && ty !== "VENTE") || d < pts[0].d || d > pts[n - 1].d) return;
      var i = 0; while (i < n - 1 && pts[i].d < d) i++;
      var px = num(x.priceXOF); if (!(px > 0)) return;
      m.marks.push({ i: i, d: d, buy: ty === "ACHAT", v: rebase(f, d, px) });
    });
    return m;
  }

  var VOL_SEANCES = 20, VOL_BAS = 0.7, VOL_HAUT = 1.5;
  function seancesDe(f) {
    var all = series(f), s = f.hist.d && f.hist.d.seances, vu = {}; if (!Array.isArray(s) || !all.length) return all;
    all.forEach(function (p) { vu[p.d] = 1; });
    return all.concat(s.filter(function (d) { return d > all[0].d && !vu[d]; }).map(function (d) { return { d: d, v: 0, vide: true }; })).sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
  }
  var SANS_ECHANGE = "aucun échange à la dernière séance";
  function volumeMoyen(all) { var vol = all.map(function (p) { return p.v > 0 ? p.v : 0; }), n = vol.length; return n > VOL_SEANCES + 1 ? mean(vol.slice(n - 1 - VOL_SEANCES, n - 1)) : 0; }
  function readingText(f) {
    var all = series(f), cl = closesOf(all), n = cl.length; if (n < 25) return "";
    var last = cl[n - 1], w = Math.min(50, n), mm = mean(cl.slice(n - w)), ec = (last / mm - 1) * 100, parts = [];
    parts.push(Math.abs(ec) <= 2 ? "Le cours est proche de sa moyenne de " + w + " séances" : "Le cours est " + Math.round(Math.abs(ec)) + NB + "% " + (ec > 0 ? "au-dessus de" : "sous") + " sa moyenne de " + w + " séances");
    var asOf = all[n - 1].d, yr = all.filter(function (p) { return p.d >= addDays(asOf, -364); }), e = extremes(yr);
    if (e && covers52(all, asOf) && yr.length >= 25 && e.hi > e.lo) { var place = (last - e.lo) / (e.hi - e.lo); parts.push(place >= 2 / 3 ? "dans le haut de sa fourchette de l’année" : place <= 1 / 3 ? "dans le bas de sa fourchette de l’année" : "au milieu de sa fourchette de l’année"); }
    var avec = seancesDe(f), der = avec[avec.length - 1], lv = der.v > 0 ? der.v : 0, pm = volumeMoyen(avec);
    if (der.vide) parts.push(SANS_ECHANGE);
    if (lv > 0 && pm > 0) { var r = lv / pm, pct = function (x) { return Math.round(x * 100) + NB + "%"; }, moy = " de la moyenne des " + VOL_SEANCES + " séances"; parts.push(r < VOL_BAS ? "avec un volume du jour sous " + pct(VOL_BAS) + moy : r > VOL_HAUT ? "avec un volume du jour au-dessus de " + pct(VOL_HAUT) + moy : "avec un volume du jour proche" + moy); }
    return parts.join(", ") + ".";
  }

  var SIMPLE = { mine: true, sma20: false, sma50: false, vol: true, sr: true, y52: false, ytd: false, rsi: false, fib: false, boll: false };
  var REP = [
    ["mine", "Mes opérations", "Tes achats et tes ventes de ce titre, posés sur la courbe aux dates où tu les as faits, avec ton prix de revient (PRU). C’est ton historique personnel, pas un repère de marché."],
    ["sma20", "MM 20", "Moyenne mobile : la moyenne des 20 dernières clôtures. Elle lisse les variations du jour pour faire apparaître la tendance récente. Indicateur de tendance, non validé seul sur nos données."],
    ["sma50", "MM 50", "Moyenne mobile : la moyenne des 50 dernières clôtures. Plus lente que la MM 20. Dans l’étude du 14/11/2026 sur les cours BRVM de 2015 à octobre 2026, jugement sur 2020 à octobre 2026, le croisement du cours et de la MM 50 n’a pas fait mieux que des dates prises au hasard."],
    ["vol", "Volumes", "Le nombre de titres échangés à chaque séance, en barres sous la courbe. À la BRVM, plus d’un cours sur quatre ne bouge pas d’une séance à l’autre : peu de volume veut dire un cours qui pèse peu. Nous ne l’avons pas testé comme repère."],
    ["sr", "Support / Résistance", "Support : la clôture la plus basse de la période affichée à l’écran, pas le plus bas sur 52 semaines (voir « Niveaux 52 sem. »). Résistance : la plus haute de cette même période. Dans l’étude du 14/11/2026 sur les cours BRVM de 2015 à octobre 2026, jugement sur 2020 à octobre 2026 (support pris sur les 60 dernières clôtures), le cours tient un peu plus souvent sur ce niveau qu’ailleurs ; aucun gain de rendement démontré. La résistance n’annonce pas de baisse : elle sert à lire le graphique."],
    ["y52", "Niveaux 52 sem.", "Clôture la plus haute et la plus basse des 52 dernières semaines, en reculant d’un an à partir de la dernière séance. Dans l’étude du 14/11/2026 sur les cours BRVM de 2015 à octobre 2026, jugement sur 2020 à octobre 2026, la cassure du plus haut de 52 semaines n’a pas mieux fait que le hasard."],
    ["ytd", "Plus haut / plus bas de l’année", "Clôture la plus haute et la plus basse depuis le 1er janvier de l’année en cours. Ce n’est pas la même chose que les 52 semaines, qui reculent d’un an à chaque séance. C’est un repère de lecture, nous ne l’avons pas testé."],
    ["rsi", "RSI 14", "Force de la hausse ou de la baisse récente, de 0 à 100, sur 14 séances. Dans l’étude du 14/11/2026 sur les cours BRVM de 2015 à octobre 2026, jugement sur 2020 à octobre 2026, aucun effet démontré à 1 semaine ni à 1 mois ; un petit effet à 3 mois seulement, sous 30."],
    ["fib", "Fibonacci", "Cinq niveaux (23,6 %, 38,2 %, 50 %, 61,8 %, 78,6 %) placés entre le plus haut et le plus bas de la période affichée : ils sont recalculés, donc ils changent quand tu changes de période. Dans l’étude du 14/11/2026 sur les cours BRVM de 2015 à octobre 2026, jugement sur 2020 à octobre 2026, les niveaux de Fibonacci n’ont pas mieux tenu que des niveaux pris au hasard : ils sont décochés par défaut."],
    ["boll", "Bollinger", "Deux bandes autour de la moyenne des 20 dernières clôtures, à 2 écarts-types au-dessus et au-dessous. Elles s’écartent quand le cours bouge beaucoup. Dans l’étude du 14/11/2026 sur les cours BRVM de 2015 à octobre 2026, jugement sur 2020 à octobre 2026, ni la bande basse ni la bande haute n’ont donné d’indication fiable."]
  ];
  var AVANCE = { mine: true, sma20: true, sma50: false, vol: false, sr: true, y52: true, ytd: false, rsi: false, fib: false, boll: false };
  function tgAll() { var o = {}; REP.forEach(function (r) { o[r[0]] = true; }); return o; }
  function sameTg(a, b) { return REP.every(function (r) { return !!a[r[0]] === !!b[r[0]]; }); }

  function repControls(f) {
    var nOps = allOps().filter(function (x) { var ty = String(x.type || '').toUpperCase(); return String(x.ticker || '').toUpperCase() === f.t && (ty === 'ACHAT' || ty === 'VENTE'); }).length;
    var simple = sameTg(f.tg, SIMPLE), adv = sameTg(f.tg, AVANCE);
    var seg = '<div class="seg" role="group" aria-label="Repères"><button type="button" data-mode="simple" aria-pressed="' + simple + '">Simple</button><button type="button" data-mode="avance" aria-pressed="' + adv + '">Avancé</button></div>' +
      ' <button type="button" class="btn" data-rep-fine aria-expanded="' + f.fine + '">Choisir les repères</button>';
    var list = "";
    if (f.fine) list = '<ul class="replist" data-k="rep-liste">' + REP.map(function (r) {
      return '<li><label class="repck"><input type="checkbox" data-rep="' + r[0] + '"' + (f.tg[r[0]] && !(r[0] === "mine" && !nOps) ? " checked" : "") + (r[0] === "mine" && !nOps ? ' disabled' : "") + '><span' + (r[0] === "mine" && !nOps ? ' class="muted"' : "") + '>' + esc(r[1]) + (r[0] === "mine" && !nOps ? " (aucune opération sur ce titre)" : "") + '</span></label>' +
        '<button type="button" class="gloss" data-gloss="' + r[0] + '" aria-label="Définition : ' + esc(r[1]) + '" aria-expanded="' + (f.gloss === r[0]) + '">?</button></li>' + (f.gloss === r[0] ? '<li class="gl-row"><p class="gnote" role="note" data-k="gloss"><b>' + esc(r[1]) + '</b> ' + esc(r[2]) + '</p></li>' : "");
    }).join("") + '</ul>';
    var g = REP.filter(function (r) { return r[0] === f.gloss; })[0];
    return '<div class="repbar">' + seg + '</div>' + list + (g && !f.fine ? '<p class="gnote" role="note" data-k="gloss"><b>' + esc(g[1]) + '</b> ' + esc(g[2]) + '</p>' : "");
  }

  function lvRow(label, key, v, d, why) { return '<dt>' + label + '</dt><dd class="num" data-k="r-' + key + '">' + (v == null ? (why || "pas encore de séance") : F(v) + (d ? ", le " + frDate(d) : "")) + '</dd>'; }
  function whyShort(m, what) { return m.count ? "non calculable : historique de " + m.count + (m.count > 1 ? " séances" : " séance") + " seulement, depuis le " + frDate(m.first) + ", il ne couvre pas " + what : "pas encore de séance"; }
  function repFacts(f, m) {
    var t = f.tg, r = "", n = m.n;
    if (t.mine) {
      var b = m.marks.filter(function (x) { return x.buy; }).length, s = m.marks.length - b;
      r += '<dt>Mes opérations</dt><dd data-k="r-mine">' + (m.marks.length ? b + (b > 1 ? " achats" : " achat") + " et " + s + (s > 1 ? " ventes" : " vente") : "aucune sur cette période") + (NEXT.state.reader && opsPartial() ? " (en lecture seule, seules les dernières opérations sont visibles)" : OPS.p === "loading" && opsPartial() ? " (lecture des opérations plus anciennes en cours)" : OPS.p === "error" && opsPartial() ? " (les opérations plus anciennes n’ont pas pu être lues pour l’instant)" : "") + (m.pru ? " · PRU " + F(m.pru) : "") + '</dd>';
    }
    if (t.sma20) r += '<dt>MM 20</dt><dd class="num" data-k="r-sma20">' + (m.sma20[m.sma20.length - 1] == null ? "pas assez de séances" : F(m.sma20[m.sma20.length - 1])) + '</dd>';
    if (t.sma50) r += '<dt>MM 50</dt><dd class="num" data-k="r-sma50">' + (m.sma50[m.sma50.length - 1] == null ? "pas assez de séances" : F(m.sma50[m.sma50.length - 1])) + '</dd>';
    if (t.vol) { var avec = seancesDe(f), last = avec[avec.length - 1]; r += '<dt>Volume de la dernière séance</dt><dd class="num" data-k="r-vol">' + (last && last.v > 0 ? nf0(last.v) + " titres" : last && last.vide ? "0 titre, le " + frDate(last.d) : "non disponible") + '</dd>'; }
    if (t.sr && m.ex) r += lvRow("Support (période)", "support", m.ex.lo, m.ex.dLo) + lvRow("Résistance (période)", "resistance", m.ex.hi, m.ex.dHi);
    if (t.y52) r += lvRow("Plus haut sur 52 semaines", "y52h", m.y52 && m.y52.hi, m.y52 && m.y52.dHi, whyShort(m, "52 semaines")) + lvRow("Plus bas sur 52 semaines", "y52b", m.y52 && m.y52.lo, m.y52 && m.y52.dLo, whyShort(m, "52 semaines"));
    if (t.ytd && !(t.y52 && m.y52 && m.ytd && m.y52.hi != null && m.y52.hi === m.ytd.hi && m.y52.lo === m.ytd.lo)) r += lvRow("Plus haut de l’année en cours", "ytdh", m.ytd && m.ytd.hi, m.ytd && m.ytd.dHi, whyShort(m, "toute l’année")) + lvRow("Plus bas de l’année en cours", "ytdb", m.ytd && m.ytd.lo, m.ytd && m.ytd.dLo, whyShort(m, "toute l’année"));
    if (t.rsi) { var rv = m.rsi[m.rsi.length - 1]; r += '<dt>RSI 14</dt><dd class="num" data-k="r-rsi">' + (rv == null ? "pas assez de séances" : df(rv, 0)) + '</dd>'; }
    if (t.fib) { if (m.fib.length) m.fib.forEach(function (x) { r += '<dt>Fibonacci ' + df(x.k * 100, 1) + NB + '%</dt><dd class="num" data-k="r-fib-' + Math.round(x.k * 1000) + '">' + F(x.v) + '</dd>'; }); else r += '<dt>Fibonacci</dt><dd data-k="r-fib">pas assez de séances</dd>'; }
    if (t.boll) { var bh = m.boll.h[m.boll.h.length - 1], bb = m.boll.b[m.boll.b.length - 1]; r += '<dt>Bollinger, bande haute</dt><dd class="num" data-k="r-bollh">' + (bh == null ? "pas assez de séances" : F(bh)) + '</dd><dt>Bollinger, bande basse</dt><dd class="num" data-k="r-bollb">' + (bb == null ? "pas assez de séances" : F(bb)) + '</dd>'; }
    return r ? '<dl class="facts repfacts" data-k="reperes">' + r + '</dl>' : "";
  }

  function chartCard(f) {
    var inner, h = f.hist;
    if (h.p === "idle" || h.p === "loading") inner = '<div class="skel" role="status"><p class="muted" style="margin:0" data-k="charge">Chargement des cours de ' + esc(f.t) + '…</p><i class="card-sk" style="height:160px"></i></div>';
    else if (h.p === "error") inner = '<p class="muted" style="margin:0 0 10px">L’historique n’a pas pu être chargé pour l’instant.</p><button type="button" class="btn" data-fiche-retry>'+NEXT.txt.reessayer+'</button>';
    else if (series(f).length < 2) inner = '<p class="muted" style="margin:0" data-k="sans-historique">Pas encore d’historique de cours pour ce titre.</p>';
    else {
      var chips = PERIODS.map(function (x) { var courte = tropCourte(f, series(f), x[1]); return '<button type="button" aria-pressed="' + (f.period === x[0]) + '" data-period="' + x[0] + '"' + (courte ? ' data-short class="short"' : "") + ' aria-label="' + x[3] + (courte ? " (historique plus court que cette période)" : "") + '">' + x[2] + '</button>'; }).join("");
      var m = model(f), info, body;
      info = m.n ? "Du " + frDate(m.pts[0].d) + " au " + frDate(m.pts[m.n - 1].d) + " · " + m.n + (m.n > 1 ? " séances" : " séance") : "";
      if (m.n < 2) body = '<p class="muted" style="margin:6px 0 0" data-k="periode-vide">' + (m.n === 1 ? "Une seule séance dans cette période : clôture " + F(m.pts[0].c) + " le " + frDate(m.pts[0].d) + ". Il en faut deux pour tracer une courbe." : "Aucune séance dans cette période.") + '</p>';
      else { FC.cur = null; body = '<div class="chart" id="chartF" tabindex="0" role="group" aria-label="Cours jour par jour. Glisser, survoler ou utiliser les flèches gauche et droite pour lire une date."></div><p class="note" data-k="aide-courbe" style="margin:6px 0 0">La courbe se lit au toucher, à la souris ou aux flèches du clavier.</p>'; }
      var rd = readingText(f);
      inner = '<div class="seg periods" role="group" aria-label="Période">' + chips + '</div>' + (info ? '<p class="note" style="margin:0 0 6px" data-k="periode-info">' + info + '</p>' : "") +
        (m.W.note ? '<p class="note" style="margin:0 0 6px" data-k="periode-note">' + esc(m.W.note) + '</p>' : "") + body +
        (rd ? '<p class="reading" data-k="lecture-courbe">' + esc(rd) + '</p><p class="note" style="margin-top:2px">Lecture automatique des chiffres de cette fiche, ni prévision ni conseil.</p>' : "") +
        repControls(f) + repFacts(f, m);
    }
    var adj = adjApplied(f).map(function (op) {
      return op.kind === "REGROUPEMENT" ? "Regroupement " + op.ratio + " pour 1 du " + frDate(op.date) + " : les cours d’avant sont multipliés par " + op.ratio + " pour rester comparables."
        : "Fractionnement 1 pour " + op.ratio + " du " + frDate(op.date) + " : les cours d’avant sont divisés par " + op.ratio + " pour rester comparables, aucune chute n’est montrée.";
    }).join(" ");
    return '<section class="card" style="order:2" aria-labelledby="hChart"><h2 id="hChart">Cours</h2>' + inner + (adj ? '<p class="note" data-k="ajustement">' + esc(adj) + '</p>' : "") + '</section>';
  }

  function niceTicks(mn, mx) {
    var span = mx - mn, raw = span / 3, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p, step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p, t = [];
    for (var v = Math.ceil(mn / step) * step; v <= mx + step * 1e-9; v += step) t.push(v);
    return t.length >= 2 ? t : [mn, (mn + mx) / 2, mx];
  }

  function drawChart(f) {
    var el = document.getElementById("chartF"); if (!el) return;
    var m = model(f), pts = m.pts, n = m.n; if (n < 2) { el.innerHTML = ""; return; }
    var t = f.tg, W = Math.max(el.clientWidth, 200), PH = 180, pl = 6, pr = 6, pt = 18, gap = 12, VH = t.vol ? 44 : 0, RH = t.rsi ? 56 : 0, xb = 22;
    var H = pt + PH + (VH ? gap + VH : 0) + (RH ? gap + RH : 0) + xb;
    var v = closesOf(pts), vals = v.slice();
    function addv(a) { a.forEach(function (x) { if (x != null) vals.push(x); }); }
    if (t.sma20) addv(m.s20); if (t.sma50) addv(m.s50); if (t.boll) { addv(m.bh); addv(m.bb); }
    if (t.sr && m.ex) vals.push(m.ex.lo, m.ex.hi); if (t.y52 && m.y52) vals.push(m.y52.lo, m.y52.hi); if (t.ytd && m.ytd) vals.push(m.ytd.lo, m.ytd.hi);
    if (t.fib) m.fib.forEach(function (x) { vals.push(x.v); });
    if (t.mine) { m.marks.forEach(function (x) { vals.push(x.v); }); if (m.pru) vals.push(m.pru); }
    var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals), pad = (mx - mn) * 0.08 || 1; mn -= pad; mx += pad;
    function XX(i) { return pl + (W - pl - pr) * (i / (n - 1)); } function Y(val) { return pt + PH * (1 - (val - mn) / (mx - mn)); }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Courbe du cours de ' + esc(f.t) + ' : de ' + F(v[0]) + ' le ' + frDate(pts[0].d) + ' à ' + F(v[n - 1]) + ' le ' + frDate(pts[n - 1].d) + '.">';
    var tickTxt = "";
    niceTicks(mn, mx).forEach(function (val) { var y = Y(val); s += '<line class="grid" x1="0" x2="' + W + '" y1="' + y + '" y2="' + y + '"/>'; tickTxt += '<text class="ylab" x="' + pl + '" y="' + (y - 4) + '">' + nf0(val) + '</text>'; });
    function poly(a, cls) { var d = "", on = false; a.forEach(function (x, i) { if (x == null) { on = false; return; } d += (on ? "L" : "M") + XX(i).toFixed(1) + "," + Y(x).toFixed(1); on = true; }); return d ? '<path class="' + cls + '" d="' + d + '"/>' : ""; }
    var lv = [], ytdIdem = !!(t.y52 && m.y52 && m.ytd && m.y52.hi != null && m.y52.hi === m.ytd.hi && m.y52.lo === m.ytd.lo);
    function level(val, cls, label) { if (val == null) return; s += '<line class="lv ' + cls + '" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(val).toFixed(1) + '" y2="' + Y(val).toFixed(1) + '"/>'; lv.push({ y: Y(val), t: label }); }
    if (t.sr && m.ex) { level(m.ex.hi, "down", "Résistance"); level(m.ex.lo, "up", "Support"); }
    if (t.y52 && m.y52) { level(m.y52.hi, "y52", "52 sem. haut"); level(m.y52.lo, "y52", "52 sem. bas"); }
    if (t.ytd && m.ytd && !ytdIdem) { level(m.ytd.hi, "ytd", "Année haut"); level(m.ytd.lo, "ytd", "Année bas"); }
    if (t.fib) m.fib.forEach(function (x) { level(x.v, "fib", (x.k === 0.382 || x.k === 0.5 || x.k === 0.618) ? df(x.k * 100, 1) + NB + "%" : ""); });
    if (t.mine && m.pru) level(m.pru, "pru", "Mon PRU");
    if (t.boll) s += poly(m.bh, "bol") + poly(m.bb, "bol");
    var d = ""; v.forEach(function (val, i) { d += (i ? "L" : "M") + XX(i).toFixed(1) + "," + Y(val).toFixed(1); });
    s += '<path class="area" d="' + d + 'L' + XX(n - 1) + ',' + Y(mn) + 'L' + XX(0) + ',' + Y(mn) + 'Z"/>';
    if (t.sma50) s += poly(m.s50, "ov50"); if (t.sma20) s += poly(m.s20, "ov20");
    s += '<path class="l1" d="' + d + '"/>';
    s += tickTxt;
    if (t.mine) m.marks.forEach(function (x) { s += '<circle class="mk ' + (x.buy ? "buy" : "sell") + '" cx="' + XX(x.i).toFixed(1) + '" cy="' + Y(x.v).toFixed(1) + '" r="4.5"><title>' + (x.buy ? "Achat" : "Vente") + ' le ' + esc(frDate(x.d)) + '</title></circle>'; });
    lv.sort(function (a, b) { return a.y - b.y; }); var prev = -99;
    lv.forEach(function (x) { if (!x.t) return; var y = Math.max(x.y - 3, prev + 15); prev = y; s += '<text class="lvl" style="fill:var(--text);font-size:12.5px;font-weight:700" text-anchor="end" x="' + (W - pr - 2) + '" y="' + y.toFixed(1) + '">' + esc(x.t) + '</text>'; });
    var y0 = pt + PH;
    if (VH) {
      var vv = pts.map(function (p) { return p.v > 0 ? p.v : 0; }), vmax = Math.max.apply(null, vv) || 1, bw = Math.min(28, Math.max(1, (W - pl - pr) / n * 0.6)), vy = y0 + gap;
      vv.forEach(function (x, i) { var h = Math.max(x > 0 ? 1 : 0, VH * x / vmax); s += '<rect class="vb" x="' + Math.max(0, Math.min(W - bw, XX(i) - bw / 2)).toFixed(1) + '" y="' + (vy + VH - h).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '"/>'; });
      s += '<text class="ylab" x="' + pl + '" y="' + (vy - 2) + '">Volumes</text>';
      y0 = vy + VH;
    }
    if (RH) {
      var ry = y0 + gap, RY = function (x) { return ry + RH * (1 - x / 100); };
      s += '<text class="ylab" x="' + pl + '" y="' + (ry + 9) + '">RSI 14</text><line class="grid" x1="0" x2="' + W + '" y1="' + RY(70) + '" y2="' + RY(70) + '"/><line class="grid" x1="0" x2="' + W + '" y1="' + RY(30) + '" y2="' + RY(30) + '"/>';
      var rd = "", on = false; m.r.forEach(function (x, i) { if (x == null) { on = false; return; } rd += (on ? "L" : "M") + XX(i).toFixed(1) + "," + RY(x).toFixed(1); on = true; });
      if (rd) s += '<path class="l2" d="' + rd + '"/>';
    }
    s += '<text class="xlab" text-anchor="start" x="' + XX(0) + '" y="' + (H - 4) + '">' + frDate(pts[0].d) + '</text><text class="xlab" text-anchor="end" x="' + XX(n - 1) + '" y="' + (H - 4) + '">' + frDate(pts[n - 1].d) + '</text>';
    s += '<g class="curs" data-k="repere" aria-hidden="true"><line class="cur" x1="0" x2="0" y1="' + pt + '" y2="' + (pt + PH) + '"/><circle class="dot" r="4.5" cx="0" cy="0"/></g></svg>';
    el.innerHTML = '<div class="lecture" data-k="bulle" role="status" aria-live="polite"></div>' + s;
    FC.geo = { W: W, pl: pl, pr: pr, n: n, pts: pts, v: v, X: XX, Y: Y, bot: pt + PH };
    el.setAttribute("data-graphe", "fiche");
    NEXT.graphe.pose(el, { n: n, index: function (x, conteneur) { return fcIndex(conteneur, x); }, montre: fcShow });
  }

  var FC = { cur: null, geo: null }, fcDown = false;
  function fcIndex(el, clientX) {
    var g = FC.geo; if (!g) return 0; var r = el.getBoundingClientRect(), w = r.width - g.pl - g.pr; if (!(w > 0)) return 0;
    return Math.max(0, Math.min(g.n - 1, Math.round((clientX - r.left - g.pl) / w * (g.n - 1))));
  }
  function fcShow(i) {
    var el = document.getElementById("chartF"), g = FC.geo; if (!el || !g) return;
    i = Math.max(0, Math.min(g.n - 1, i)); FC.cur = i;
    var x = g.X(i), gr = el.querySelector(".curs"), lect = el.querySelector(".lecture"); if (!gr || !lect) return;
    gr.querySelector("line").setAttribute("x1", x); gr.querySelector("line").setAttribute("x2", x);
    var c = gr.querySelector("circle"); c.setAttribute("cx", x); c.setAttribute("cy", g.Y(g.v[i]));
    var d = g.v[0] > 0 ? (g.v[i] / g.v[0] - 1) * 100 : null, T = NEXT.motsGraphe();
    lect.innerHTML = '<b data-k="b-date">' + frDate(g.pts[i].d) + '</b><span data-k="b-cours">' + T.cloture + " " + F(g.v[i]) + '</span><span data-k="b-var">' + (d == null ? "" : (i === 0 ? T.debut : T.depuisDebut + " " + sPct(d, 1))) + '</span>';
  }

  function positionCard(t) {
    var p = position(t);
    if (!p) return '<section class="card" style="order:1" aria-labelledby="hPos"><h2 id="hPos">Ma position</h2><p class="muted" style="margin:0" data-k="pos-aucune">Tu ne détiens pas ce titre dans ce portefeuille.</p></section>';
    var pl = p.unrealizedXOF, cost = num(p.costXOF), gp = pl == null || cost <= 0 ? null : num(pl) / cost * 100, w = weight(t);
    var frais = num(p.buyFeesXOF), qte = num(p.quantity), pruNote = frais > 0 && qte > 0 ? "dont " + F(frais) + " de frais, sans eux " + F((cost - frais) / qte) + " par titre" : "frais d’achat compris";
    return '<section class="card" style="order:1" aria-labelledby="hPos"><h2 id="hPos">Ma position</h2><dl class="facts">' +
      '<dt>Titres détenus</dt><dd class="num" data-k="pos-qte">' + X.nf.format(num(p.quantity)).replace(/[  ]/g, NB) + '</dd>' +
      '<dt>Valeur</dt><dd class="num" data-k="pos-valeur">' + F(p.valueXOF) + '</dd>' +
      '<dt>Prix de revient (PRU)</dt><dd class="num" data-k="pos-pru">' + F(p.averageCostXOF) + '</dd>' +
      '<dt>Plus-value latente</dt><dd class="num" data-k="pos-pl">' + (pl == null ? "inconnue" : sF(pl)) + (gp == null ? "" : " (" + sPct(gp, 1) + ")") + '</dd>' +
      '<dt>Poids dans le portefeuille</dt><dd class="num" data-k="pos-poids">' + (w == null ? ABS : df(w, 1) + NB + "%") + '</dd>' +
      '<dt>Dividendes reçus</dt><dd class="num" data-k="pos-div">' + (num(p.dividendsXOF) > 0 ? F(p.dividendsXOF) : "aucun") + '</dd></dl>' +
      '<p class="note" data-k="pos-frais">Prix de revient : ' + pruNote + '.</p></section>';
  }

  function payOf(tk, ex) { var l = ((EV.data && EV.data.pays) || []).filter(function (e) { return e[0] === tk && e[1] === ex; })[0]; return l ? l[2] : ""; }
  function gapDays(a, b) { return Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 86400000); }
  function divWhen(tk, ex, future) {
    var pay = payOf(tk, ex), n = pay ? gapDays(ex, pay) : 0;
    if (!future && pay && pay >= today()) return "détaché le " + frDate(ex) + ", sera versé le " + frDate(pay) + ", " + n + (n > 1 ? " jours" : " jour") + " plus tard";
    if (!pay) return (future ? "détachement prévu le " : "détaché le ") + frDate(ex) + " ; " + (NEXT.datesPaiement(EV.data, ex) ? "date de paiement non publiée" : NEXT.txt.paiementNonLu);
    return (future ? "détachement prévu le " : "détaché le ") + frDate(ex) + (future ? ", paiement prévu le " : ", versé le ") + frDate(pay) + ", " + n + (n > 1 ? " jours" : " jour") + " plus tard";
  }

  function rendementNote(f) {
    var c = f.card, d = c && c.p === "ready" && c.d ? c.d.card : null;
    if (!ficheOpen() || !d || d.ticker !== f.t || !d.rendementMotif) return "";
    return '<p class="note" data-k="motif-rendement">Rendement : ' + esc(NEXT.clean(d.rendementMotif)) + '</p>';
  }

  function annonceDe(f) {
    var c = f.card, d = c && c.p === "ready" && c.d ? c.d.card : null;
    if (!ficheOpen() || !d || d.ticker !== f.t) return null;
    var g = d.graphiques || {}, byEx = {}, dernier = 0;
    ["resultatNet", "dividendeTotal", "dividendeParAction", "payout"].forEach(function (k) { (Array.isArray(g[k]) ? g[k] : []).forEach(function (p) { var e = Number(p.exercice); if (!isFinite(e)) return; dernier = Math.max(dernier, e); (byEx[e] = byEx[e] || {})[k] = p.value; }); });
    var r = byEx[dernier]; if (!r || !((r.dividendeTotal != null && num(r.dividendeTotal) > 0) || (r.payout != null && num(r.payout) > 0))) return null;
    return { an: dernier, r: r };
  }
  function annonceSansMontant(f) {
    var a = annonceDe(f); if (!a) return "";
    var dernier = a.an, r = a.r, part = r.payout != null && num(r.payout) > 0 ? " (" + df(num(r.payout) * 100, 0) + NB + "% du résultat)" : "";
    return '<p class="muted" style="margin:0" data-k="div-annonce">' + (r.dividendeParAction != null ? "Dividende de " + F(r.dividendeParAction) + " net par titre au titre de " + dernier + part + " ; sa date n’est pas encore au calendrier." : "Dividende annoncé au titre de " + dernier + part + " ; Stone n’a pas encore le montant par titre.") + '</p>';
  }

  function montantPasse(t, f, e) { var m = dividendeAjuste(t, f, e[1], e[2]); return m.sur ? F(m.v) : f.hist.p === "idle" || f.hist.p === "loading" ? "montant en cours de lecture" : "montant à confirmer"; }
  function dividendeDe(t) {
    var td = today(), all = (EV.data.events || []).filter(function (e) { return e[0] === t; }).sort(function (a, b) { return a[1] < b[1] ? -1 : 1; });
    var next = all.filter(function (e) { return e[1] >= td; })[0], past = all.filter(function (e) { return e[1] < td; }).pop();
    var enCours = !next && past && payOf(t, past[1]) >= td ? past : null;
    return { next: next, past: past, enCours: enCours };
  }
  function dividendCard(t, f) {
    var inner;
    if (EV.phase === "idle" || EV.phase === "loading") inner = '<div class="skel" role="status"><i style="height:36px"></i></div><p class="muted" style="margin:6px 0 0" data-k="div-charge">Chargement du dividende…</p>';
    else if (EV.phase !== "ready") inner = '<p class="muted" style="margin:0" data-k="div-indispo">Le calendrier des dividendes n’est pas disponible pour l’instant.</p>';
    else {
      var ou = dividendeDe(t), next = ou.next, past = ou.past, enCours = ou.enCours, p = position(t);
      if (next) {
        inner = '<p class="bigdiv num" data-k="div-montant">' + F(next[2]) + '</p><p style="margin:0" data-k="div-date">par titre, net, ' + divWhen(t, next[1], true) + '</p>' +
          (p && num(p.quantity) > 0 ? '<p class="note" data-k="div-total">Pour tes ' + X.nf.format(num(p.quantity)).replace(/[  ]/g, NB) + ' titres : environ ' + F(num(p.quantity) * next[2]) + ' net.</p>' : "");
      } else if (enCours) {
        inner = '<p class="bigdiv num" data-k="div-montant">' + montantPasse(t, f, enCours) + '</p><p style="margin:0" data-k="div-date">par titre, net, ' + divWhen(t, enCours[1], false) + '</p>';
      } else if (past) {
        inner = '<p class="muted" style="margin:0 0 4px" data-k="div-aucun">Aucun dividende annoncé pour l’instant.</p><p class="num" style="margin:0;font-size:15px;font-weight:700" data-k="div-montant">Dernier dividende ' + (payOf(t, past[1]) ? 'versé' : 'détaché') + ' : ' + montantPasse(t, f, past) + '</p><p style="margin:0" data-k="div-date">par titre, net, dernier connu, ' + divWhen(t, past[1], false) + '</p>';
      } else inner = annonceSansMontant(f) || '<p class="muted" style="margin:0" data-k="div-aucun">Aucun dividende dans le calendrier pour ce titre.</p>';
    }
    return '<section class="card" style="order:2" aria-labelledby="hDiv"><h2 id="hDiv">Dividende</h2>' + inner + rendementNote(f) + '</section>';
  }

  function rangeOk(p) {
    var h = Number(p.h), l = Number(p.l), o = Number(p.o), c = Number(p.c);
    if (!(h > 0) || !(l > 0) || h < l) return false;
    if (c > 0 && (c > h || c < l)) return false;
    if (o > 0 && (o > h || o < l)) return false;
    return true;
  }
  function sessionRows(f) {
    var pts = series(f), rows = [];
    for (var i = pts.length - 1; i >= 0; i--) {
      var p = pts[i], prev = i > 0 ? pts[i - 1].c : 0;
      var okR = rangeOk(p);
      rows.push({ d: p.d, o: p.o > 0 ? p.o : null, c: p.c, h: okR ? p.h : null, l: okR ? p.l : null, badRange: !okR && (p.h > 0 || p.l > 0), v: p.v > 0 ? p.v : null, val: p.t > 0 ? p.t : (p.v > 0 && p.c > 0 ? p.v * p.c : null), valPub: p.t > 0, pct: prev > 0 ? (p.c / prev - 1) * 100 : null });
    }
    return rows;
  }
  function cell(v) { return v == null ? ABS : X.nf.format(Math.round(v)).replace(/[  ]/g, NB); }
  function sessionsCard(f) {
    var rows = sessionRows(f), body;
    if (f.hist.p === "idle" || f.hist.p === "loading") body = '<div class="skel" role="status"><i class="card-sk" style="height:120px"></i></div>';
    else if (!rows.length) body = '<p class="muted" style="margin:0">Pas encore de séance enregistrée pour ce titre.</p>';
    else {
      var qd = quote(f.t), lag = qd && qd.date && rows[0].d < qd.date;
      var shown = Math.min(rows.length, f.shown), badN = rows.slice(0, shown).filter(function (r) { return r.badRange; }).length;
      var tr = rows.slice(0, shown).map(function (r) {
        return '<tr data-sess-row data-date="' + esc(r.d) + '"><td>' + esc(frDate(r.d)) + '</td><td><b data-k="s-cloture">' + cell(r.c) + '</b></td><td data-k="s-var">' + (r.pct == null ? ABS : chg(r.pct, sPct(r.pct, 2))) + '</td>' +
          '<td class="x">' + cell(r.o) + '</td><td class="x">' + cell(r.h) + '</td><td class="x">' + cell(r.l) + '</td><td class="x">' + cell(r.v) + '</td><td class="x" data-k="s-val" data-src="' + (r.valPub ? "pub" : "calc") + '">' + (r.val != null && !r.valPub ? "≈" + NB : "") + cell(r.val) + '</td></tr>';
      }).join("");
      body = '<table class="sess"><thead><tr><th scope="col">Date</th><th scope="col">Clôture</th><th scope="col">Variation</th><th scope="col" class="x">Ouverture</th><th scope="col" class="x">Plus haut</th><th scope="col" class="x">Plus bas</th><th scope="col" class="x">Volume</th><th scope="col" class="x">Valeur</th></tr></thead><tbody>' + tr + '</tbody></table>' +
        '<p class="note" data-k="s-sub">' + shown + ' séance' + (shown > 1 ? 's' : '') + ' affichée' + (shown > 1 ? 's' : '') + ' sur ' + rows.length + ', les plus récentes en haut. Valeur échangée : publiée par la source, ou estimée (≈) quand elle manque. Une case vide veut dire que l’information n’est pas disponible pour cette séance.</p>' +
        (lag ? '<p class="note" data-k="hist-retard">Le cours affiché est celui de la séance du ' + esc(frDate(qd.date)) + ' ; l’historique s’arrête au ' + esc(frDate(rows[0].d)) + ' : il se met à jour avec un peu de retard.</p>' : '') +
        (badN ? '<p class="note" data-k="s-masque">Plus haut et plus bas masqués sur ' + badN + ' séance' + (badN > 1 ? 's' : '') + ' : la source les donne en désaccord avec l’ouverture ou la clôture, on ne montre pas une fourchette fausse.</p>' : '') +
        '<div class="actions" style="margin-top:10px">' + (shown < rows.length ? '<button type="button" class="btn" data-more>Voir ' + Math.min(PAGE, rows.length - shown) + ' séances de plus</button>' : '') + '<button type="button" class="btn soft" data-csv style="font-weight:600;font-size:13px">Exporter en CSV</button></div><p class="note" id="csvStatus" role="status"></p>';
    }
    return '<section class="card" style="order:3" aria-labelledby="hSess"><h2 id="hSess">Historique par date</h2>' + body + '</section>';
  }
  function csv(f) {
    var rows = sessionRows(f); if (!rows.length) return;
    var n = function (v) { return v == null ? "" : String(Math.round(v * 100) / 100).replace(".", ","); };
    var lines = ["Date;Ouverture;Cloture;Plus haut;Plus bas;Volume;Valeur;Origine de la valeur (publiee ou approx. volume x cloture);Variation %"];
    rows.forEach(function (r) { lines.push([r.d, n(r.o), n(r.c), n(r.h), n(r.l), n(r.v), n(r.val), r.val == null ? "" : (r.valPub ? "publiee" : "calculee"), n(r.pct)].join(";")); });
    var name = "stone-invest-historique-" + f.t + "-" + today() + ".csv";
    var url = URL.createObjectURL(new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" }));
    var a = document.createElement("a"); a.href = url; a.download = name; a.rel = "noopener"; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    var s = document.getElementById("csvStatus"); if (s) s.textContent = rows.length + " séances exportées (" + name + "). Le fichier reste sur ton appareil.";
  }

  function money(v) { v = num(v); var a = Math.abs(v), U = NEXT.f.cfg.unites; var t = a >= U.milliard.seuil ? df(a / U.milliard.seuil, 1) + NB + U.milliard.libelle : a >= U.million.seuil ? df(a / U.million.seuil, a >= 1e8 ? 0 : 1) + NB + U.million.libelle : nf0(a); return (v < 0 ? MINUS : "") + t + NB + SYM; }
  function nf0(a) { return X.nf.format(Math.round(a)).replace(/[  ]/g, NB); }
  var SECTEUR_MIN = 5;
  var VMETRIC = { rentabilite: "roe", valorisation: "per", croissance: "croissanceRN", dividende: "rendement" }, VKEY = { roe: "roe", roa: "roa", per: "per", croissanceRN: "croissance", rendement: "rendement" }, VNAME = { roe: "ROE", roa: "ROA", per: "PER", croissanceRN: "croissance du résultat", rendement: "rendement net" };
  function clean(s) { return NEXT.clean(s); }
  function vFmt(metric, v) { return v == null ? "" : metric === "per" ? df(num(v), 1) + NB + "ans" : df(num(v) * 100, 1) + NB + "%"; }
  function sectorOf(card, metric) {
    var key = VKEY[metric], mine = card.comparaison && card.comparaison[metric] ? card.comparaison[metric].valeur : null, out = [];
    if (mine != null) out.push({ t: card.ticker, nom: card.nomCourt || card.nom || card.ticker, v: num(mine), me: true });
    (card.concurrentes || []).forEach(function (x) { if (x[key] != null) out.push({ t: x.ticker, nom: x.nom || x.ticker, v: num(x[key]), me: false }); });
    return out;
  }
  function whyLines(card, s, sv) {
    var L = [], bank = card.typeComptes === "BANQUE", metric = s.id === "rentabilite" && bank ? "roa" : VMETRIC[s.id], cmp = metric && card.comparaison ? card.comparaison[metric] : null, v = cmp ? cmp.valeur : null;
    if (s.niveau === "NON_EVALUE") {
      if (s.id === "rentabilite") L.push("Non évalué : le " + (bank ? "ROA" : "ROE") + " n’est pas connu, il manque le résultat net ou " + (bank ? "le total du bilan" : "les fonds propres") + " du dernier exercice dans nos données.");
      else if (s.id === "valorisation") {
        var raison = card.perRaison ? clean(card.perRaison) : "le PER n’est pas calculable, il manque le bénéfice par action ou le cours dans nos données";
        L.push((s.phrases || []).some(function (p) { return clean(p) === raison; }) ? "Non évalué." : "Non évalué : " + raison.replace(/\.+$/, "") + ".");
      }
      else if (s.id === "croissance") L.push("Non évalué : il faut au moins deux exercices avec un résultat net positif pour mesurer une croissance.");
      else if (s.id === "dividende") L.push("Pas évalué : " + (s.motif === "COUSSIN_MANQUANT" ? NEXT.txt.reservesAbsentes + ", donc le dividende ne peut pas être comparé aux réserves." : s.motif === "EXERCICE_ANCIEN" ? "le dernier exercice connu est trop ancien pour juger le dividende." : s.motif === "PAS_DE_DIVIDENDE" ? "aucun dividende sur le dernier exercice connu." : s.motif === "DONNEE_MANQUANTE" && s.manque && s.manque.length === 1 ? (s.manque[0] === "resultat" ? "il manque le résultat net du dernier exercice." : "il manque le dividende total du dernier exercice.") : "il manque le dividende total ou le résultat net d’un même exercice."));
      else L.push("Non évalué : les fonds propres ou l’endettement ne sont pas connus dans nos données.");
      return L;
    }
    if (s.id === "rentabilite" && v != null) { var bon = bank ? sv.roaBonBanque : sv.roeBon, fa = bank ? sv.roaFaibleBanque : sv.roeFaible; if (bon != null) L.push(VNAME[metric] + " " + vFmt(metric, v) + " : " + (num(v) <= 0 ? "négatif" : num(v) >= bon ? "au-dessus du seuil de " + vFmt(metric, bon) + " (solide)" : num(v) < fa ? "sous le seuil de " + vFmt(metric, fa) + " (faible)" : "entre " + vFmt(metric, fa) + " et " + vFmt(metric, bon) + " (correct)") + "."); }
    if (s.id === "valorisation" && v != null && cmp.secteur && cmp.secteur.sur >= SECTEUR_MIN && cmp.secteur.mediane > 0 && sv.perRelatifBas != null) { var rel = num(v) / cmp.secteur.mediane; if (s.record) L.push("PER " + vFmt("per", v) + ", médiane du secteur " + vFmt("per", cmp.secteur.mediane) + ". Calculé sur une année record : Stone ne conclut pas sur ce prix."); else L.push("PER " + vFmt("per", v) + ", médiane du secteur " + vFmt("per", cmp.secteur.mediane) + " : rapport de " + df(rel, 2) + ". Moins chère sous " + df(sv.perRelatifBas, 2) + ", plus chère au-dessus de " + df(sv.perRelatifHaut, 2) + "."); }
    if (s.id === "croissance" && (s.phrases || []).some(function (p) { return /Peu d.exercices connus/.test(p); }) && sv.croissanceMinPoints != null) L.push("Faute d’au moins " + sv.croissanceMinPoints + " exercices connus, une croissance régulière est ramenée à « neutre » : la tendance est jugée peu fiable.");
    if (s.id === "croissance" && sv.croissanceDurable != null) L.push("Régulière si le résultat progresse en moyenne et dans au moins " + df(sv.croissanceDurable * 100, 0) + NB + "% des exercices.");
    if (s.id === "dividende" && sv.payoutMax != null) L.push("Le verdict regarde le dernier exercice dont le dividende et le résultat net sont connus : versement jugé trop lourd au-dessus de " + df(sv.payoutMax * 100, 0) + NB + "% du résultat net (ou s’il dépasse le résultat), puis réserves disponibles pour le payer. Le rendement affiché n’entre pas dans ce verdict.");
    else if (s.id === "dividende") L.push("Le verdict regarde les réserves de la société au dernier exercice connu : peuvent-elles payer le dividende ? La part du bénéfice versée et le rendement affiché n’entrent pas dans ce verdict.");
    if (s.id === "solidite" && bank) L.push("Pour une banque, les seuils de fonds propres et d’endettement ne s’appliquent pas : son bilan ne se juge pas comme celui d’une entreprise.");
    else if (s.id === "solidite" && s.detteLongue) L.push("Bilan à surveiller sous " + df(sv.fondsPropresBas * 100, 0) + NB + "% de fonds propres, ou si les dettes à long terme dépassent " + df(sv.gearingHaut * 100, 0) + NB + "% des fonds propres. Tant que la dette bancaire courte n’est pas comptée, Stone ne conclut pas à un bilan sûr.");
    else if (s.id === "solidite" && sv.fondsPropresBas != null) L.push("Bilan à surveiller sous " + df(sv.fondsPropresBas * 100, 0) + NB + "% de fonds propres, solide à partir de " + df(sv.fondsPropresFort * 100, 0) + NB + "% avec des dettes qui ne les dépassent pas ; endettement élevé au-dessus de " + df(sv.gearingHaut * 100, 0) + NB + "% des fonds propres.");
    return L;
  }
  function verdictItem(f, card, s, sv) {
    if (!s || !s.resume) return "";
    var open = f.why === s.id, lines = open ? whyLines(card, s, sv) : [], extra = "";
    var petit = false;
    if (open) {
      var metric = VMETRIC[s.id], cmp = metric && card.comparaison ? card.comparaison[metric] : null, sec = metric ? sectorOf(card, metric) : [];
      petit = !!metric && sec.length < SECTEUR_MIN;
      if (cmp && cmp.secteur && cmp.secteur.mediane != null && sec.length >= SECTEUR_MIN) {
        var best = sec.slice().sort(function (a, b) { return (metric === "per" ? a.v - b.v : b.v - a.v); })[0], worst = sec.slice().sort(function (a, b) { return (metric === "per" ? b.v - a.v : a.v - b.v); })[0];
        extra = '<p class="note" data-k="why-secteur">Secteur : médiane ' + vFmt(metric, cmp.secteur.mediane) + ', meilleure ' + esc(best.nom) + ' (' + vFmt(metric, best.v) + '), moins bonne ' + esc(worst.nom) + ' (' + vFmt(metric, worst.v) + '). ' +
          '<button type="button" class="btn" data-rank="' + metric + '" aria-expanded="' + (f.rank === metric) + '">' + sec.length + ' sociétés comparées, voir le classement</button></p>' + (f.rank === metric ? rankPanel(f, card, metric, sec) : "");
      } else if (metric) extra = '<p class="note" data-k="why-secteur">Moins de ' + SECTEUR_MIN + ' sociétés comparables dans son secteur (' + sec.length + ' ici) : pas de médiane, pas de ratio ni de classement.</p>';
    }
    return '<li class="verdict' + (open ? " open" : "") + '" data-verdict-item="' + esc(s.id) + '"><button type="button" class="vbtn" data-verdict="' + esc(s.id) + '" aria-expanded="' + open + '">' + '<span class="vdot" style="display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px;flex:none;background:' + ({ POSITIF: "var(--up)", ATTENTION: "var(--down)", NEUTRE: "var(--warn)" }[s.niveau] || "var(--muted)") + '" role="img" aria-label="' + (s.id === "solidite" && s.mot ? "à confirmer" : { POSITIF: "plutôt bon", ATTENTION: "à surveiller", NEUTRE: "correct" }[s.niveau] || "non évalué") + '" data-niv="' + esc(s.niveau || "") + '"></span><span style="flex:1">' + esc(clean(s.resume)) + '</span><span class="vmore" aria-hidden="true">' + (open ? "▾" : "▸") + '</span></button>' +
      (open ? '<div class="why" data-k="why">' + lines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join("") + (s.phrases || []).map(function (p) { return petit ? String(p).replace(/\s*Dans son secteur[^.]*\.?/i, "") : p; }).filter(function (p) { return p && (!petit || !/secteur/i.test(p)); }).slice(0, 3).map(function (p) { return '<p class="muted">' + esc(clean(p)) + '</p>'; }).join("") + extra + '</div>' : "") + '</li>';
  }
  function rankSens(metric, key, dir) {
    var t = key === "n" ? "Classement par ordre alphabétique des sociétés." : "Rang 1 : " + (dir > 0 ? "la valeur la plus basse" : "la valeur la plus haute") + (metric === "per" ? (dir > 0 ? " (la moins chère)" : " (la plus chère)") : "") + ".";
    return '<p class="note" data-k="rank-sens" style="margin:0 0 6px">' + t + ' Touche un titre de colonne pour changer l’ordre ; fais défiler le tableau si une colonne dépasse.</p>';
  }
  function rankPanel(f, card, metric, sec) {
    var dir = f.rankDir, key = f.rankSort, rows = sec.slice().sort(function (a, b) { var x = key === "n" ? String(a.nom).localeCompare(String(b.nom), "fr") : a.v - b.v; return dir * x; });
    var th = function (k, label) { return '<th scope="col" aria-sort="' + (key === k ? (dir > 0 ? "ascending" : "descending") : "none") + '"><button type="button" class="vbtn sortb" data-rank-sort="' + k + '">' + label + (key === k ? (dir > 0 ? " ▲" : " ▼") : "") + '</button></th>'; };
    return '<div class="rank" data-k="rank" role="region" aria-label="Classement du secteur : ' + VNAME[metric] + '" tabindex="0">' + rankSens(metric, key, dir) + '<table class="cmp" style="width:100%;border-collapse:collapse"><thead><tr><th scope="col" style="position:sticky;left:0;background:var(--card)">Rang</th>' + th("n", "Société") + th("v", VNAME[metric]) + '</tr></thead><tbody>' +
      rows.map(function (r, i) { return '<tr data-rank-row="' + esc(r.t) + '"' + (r.me ? ' class="me" aria-current="true"' : "") + '><td style="position:sticky;left:0;background:var(--card)">' + (i + 1) + '</td><td style="white-space:normal;overflow-wrap:anywhere;min-width:9em;max-width:none">' + esc(r.nom) + (r.me ? " (cette fiche)" : "") + '</td><td class="num" style="white-space:nowrap">' + vFmt(metric, r.v) + '</td></tr>'; }).join("") +
      '</tbody></table><button type="button" class="btn" data-rank-close>Fermer le classement</button></div>';
  }

  function coursDit(card) {
    var k = card.cours; if (!k) return "";
    if (k.source === "SEANCE") return k.date ? "Rendement et PER au cours de la séance du " + frDate(k.date) + ". " : "";
    return k.source === "EXPORT" ? "Rendement et PER au cours inscrit dans l’export des comptes, faute de cotation. " : "Cours inconnu : ni rendement ni PER. ";
  }

  function notesDividende(sans, byEx) {
    var n = sans.length; if (!n) return "";
    var suite = n > 2 && sans[n - 1] - sans[0] === n - 1;
    var annees = n === 1 ? "Exercice " + sans[0] : "Exercices " + (suite ? sans[0] + " à " + sans[n - 1] : sans.slice(0, -1).join(", ") + " et " + sans[n - 1]);
    var parts = sans.map(function (e) { return byEx[e].payout; }), part = "";
    if (parts.every(function (v) { return v != null; })) {
      var pc = parts.map(function (v) { return num(v) * 100; }), mn = df(Math.min.apply(null, pc), 0), mx = df(Math.max.apply(null, pc), 0);
      part = n === 1 ? " (" + mn + NB + "% du résultat " + sans[0] + ")" : mn === mx ? " (" + mn + NB + "% du résultat de chaque année)" : " (de " + mn + " à " + mx + NB + "% du résultat selon l’année)";
    }
    return '<li data-k="c-dpa-note">' + annees + NB + ': dividende distribué par la société' + part + '. Pour le montant par titre, ' + NEXT.txt.chiffreAbsent + '.</li>';
  }
  function dividendeNul(r) { return (r.dividendeTotal != null && num(r.dividendeTotal) === 0) || (r.payout != null && num(r.payout) === 0); }
  var ZERO_DIV = "0 (aucun dividende)", ZERO_HTML = '<span style="white-space:normal;overflow-wrap:anywhere">' + ZERO_DIV + '</span>';
  function accountsCard(f) {
    var inner, c = f.card, sous = "Cinq derniers exercices connus";
    if (!ficheOpen()) inner = '<p class="muted" style="margin:0" data-k="comptes-ferme">Les comptes des sociétés ne sont pas encore ouverts à ton compte.</p>';
    else if (c.p === "idle" || c.p === "loading") inner = '<div class="skel" role="status"><i class="card-sk" style="height:120px"></i></div>';
    else if (c.p === "error") inner = '<p class="muted" style="margin:0 0 10px">Les comptes n’ont pas pu être chargés pour l’instant.</p><button type="button" class="btn" data-card-retry>'+NEXT.txt.reessayer+'</button>';
    else if (c.p !== "ready" || !c.d.card || c.d.card.ticker !== f.t) inner = '<p class="muted" style="margin:0" data-k="comptes-absents">Les comptes de cette société ne sont pas dans notre base pour l’instant.</p>';
    else {
      var g = c.d.card.graphiques || {}, byEx = {};
      ["resultatNet", "resultatNetDividende", "dividendeTotal", "dividendeParAction", "payout", "roe"].forEach(function (k) { (g[k] || []).forEach(function (p) { (byEx[p.exercice] = byEx[p.exercice] || {})[k] = p.value; if (p.nonComparable) byEx[p.exercice].nonComparable = true; }); });
      var ex = Object.keys(byEx).map(Number).sort(function (a, b) { return b - a; }).slice(0, 5);
      var pc = function (v) { return v == null ? ABS : df(num(v) * 100, 1) + NB + "%"; };
      var baseDiffere = function (r) { return r.resultatNetDividende != null && r.resultatNet != null && r.payout != null && num(r.resultatNet) > 0 && Math.abs(num(r.resultatNetDividende) / num(r.resultatNet) - 1) > 0.01; };
      var exBase = ex.filter(function (e) { return baseDiffere(byEx[e]); });
      var noteBase = exBase.length ? '<p class="note" data-k="c-pay-note">Part distribuée : dividende brut total ÷ le résultat écrit en petit sous la part (' + exBase.map(function (e) { return e + NB + ': ' + money(byEx[e].resultatNetDividende) + ' contre ' + money(byEx[e].resultatNet) + ' dans la colonne Résultat net'; }).join(' ; ') + '). Ce sont deux résultats publiés de périmètres différents (par exemple avec ou sans la part des actionnaires minoritaires des filiales) : le dividende se décide sur le second. Le PER se lit sur le bénéfice par action.</p>' : "";
      var bank = c.d.card.typeComptes === "BANQUE", roaBy = {}; (c.d.roaSerie || []).forEach(function (p) { roaBy[p.exercice] = p.value; });
      var rows = ex.map(function (e) {
        var r = byEx[e];
        return '<tr data-ex="' + e + '"><td>' + e + '</td><td data-k="c-rn">' + (r.resultatNet == null ? ABS : money(r.resultatNet)) + '</td><td data-k="c-dpa">' + (r.dividendeParAction == null ? (dividendeNul(r) ? '<span data-k="c-dpa-zero" title="Les comptes inscrivent zéro dividende" style="white-space:normal;overflow-wrap:anywhere">' + ZERO_DIV + '</span>' : '<span class="muted" data-k="c-dpa-inconnu" title="' + NEXT.txt.chiffreAbsent + '">inconnu</span>') : F(r.dividendeParAction)) + '</td><td data-k="c-pay">' + (r.payout == null && dividendeNul(r) ? ZERO_HTML : pc(r.payout)) + (baseDiffere(r) ? ' <small class="muted" data-k="c-pay-base">sur ' + money(r.resultatNetDividende) + '</small>' : '') + '</td>' +
          '<td class="x" data-k="c-dt">' + (r.dividendeTotal == null ? ABS : money(r.dividendeTotal)) + '</td><td class="x" data-k="' + (bank ? "c-roa" : "c-roe") + '">' + pc(bank ? roaBy[e] : r.roe) + '</td></tr>';
      }).join("");
      var manques = notesDividende(ex.filter(function (e) { var r = byEx[e]; return r.dividendeParAction == null && (num(r.dividendeTotal) > 0 || num(r.payout) > 0); }).sort(function (a, b) { return a - b; }), byEx);
      var lect = (c.d.card.sections || []).map(function (s) { return verdictItem(f, c.d.card, s, c.d.seuilsVerdicts || {}); }).join("");
      var cles = chiffresCles(ex, byEx, bank, roaBy, pc, baseDiffere, g);
      inner = lecturesLigne(f.t) + cles + (lect ? '<h3 class="sous">Lecture des chiffres</h3><ul class="doclist" data-k="lecture">' + lect + '</ul>' : "") +
        '<h3 class="sous">Détail par exercice</h3><p class="note" data-k="c-unites" style="margin:0 0 6px">' + esc(NEXT.f.cfg.unites.million.libelle) + ' = million ; ' + esc(NEXT.f.cfg.unites.milliard.libelle) + ' = milliard. « 0 » veut dire que les comptes inscrivent zéro ; « inconnu », que ' + NEXT.txt.chiffreAbsent + '.</p><table class="cmp comptes-t"><thead><tr><th scope="col">Exercice</th><th scope="col">' + titreRn(g) + '</th><th scope="col">Dividende / titre (net)</th><th scope="col">Part distribuée (brut)</th><th scope="col" class="x">Dividende total (brut)</th><th scope="col" class="x" data-k="c-rent-titre">Rentabilité (' + (bank ? "ROA" : "ROE") + ')</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        (manques ? '<ul class="dnotes" data-k="c-dpa-notes">' + manques + '</ul>' : "") + noteBase +
        '<p class="note" data-k="comptes-source">Source : BRVM et comptes publiés. Exercice de référence : ' + esc(String(c.d.card.exerciceRef == null ? ABS : c.d.card.exerciceRef)) + '. ' + esc(coursDit(c.d.card)) + 'Ce n’est ni une prévision ni un conseil.</p>';
      sous = ex.length ? "Exercice " + ex[0] + ", le dernier connu, puis les précédents" : sous;
    }
    return '<section class="card" style="order:4" aria-labelledby="hAcc"><h2 id="hAcc">Comptes de la société</h2><p class="sub">' + sous + '</p>' + inner + '</section>';
  }
  function titreRn(g) { return g && g.partActionnaires ? "Résultat net, part des actionnaires" : "Résultat net"; }
  function chiffresCles(ex, byEx, bank, roaBy, pc, baseDiffere, g) {
    if (!ex.length) return "";
    var e = ex[0], r = byEx[e], avant = byEx[e - 1], evo = "", nc = NEXT.txt.chiffreAbsent;
    if (avant && !r.nonComparable && !avant.nonComparable && r.resultatNet != null && avant.resultatNet != null)
      evo = (num(avant.resultatNet) > 0 && num(r.resultatNet) >= 0 ? sPct((num(r.resultatNet) / num(avant.resultatNet) - 1) * 100, 1) + " sur un an, " : num(avant.resultatNet) > 0 ? "perte, contre un bénéfice en " : num(avant.resultatNet) < 0 && num(r.resultatNet) > 0 ? "bénéfice, contre une perte en " : "") + (e - 1) + NB + ": " + money(avant.resultatNet);
    var un = function (k, titre, v, aide) { return '<div class="cle" data-k="' + k + '"><dt>' + titre + '</dt><dd class="num' + (v == null ? " vide" : "") + '">' + (v == null ? nc : v) + '</dd>' + (aide ? '<small>' + aide + '</small>' : "") + '</div>'; };
    var rent = bank ? roaBy[e] : r.roe;
    return '<dl class="cles" data-k="comptes-cles" aria-label="Chiffres de l’exercice ' + e + '">' +
      un("cle-rn", titreRn(g), r.resultatNet == null ? null : money(r.resultatNet), evo) +
      un("cle-dpa", "Dividende par titre (net)", r.dividendeParAction == null ? (dividendeNul(r) ? ZERO_HTML : null) : F(r.dividendeParAction), "au titre de " + e) +
      un("cle-pay", "Part du résultat distribuée (brut)", r.payout == null ? (dividendeNul(r) ? ZERO_HTML : null) : pc(r.payout), r.dividendeTotal == null ? "" : "soit " + money(r.dividendeTotal) + " versés par la société, rapportés à " + (baseDiffere(r) ? "un résultat de " + money(r.resultatNetDividende) + " (celui sur lequel le dividende se décide, pas le résultat net ci-dessus)" : "son résultat net")) +
      un("cle-rent", "Rentabilité (" + (bank ? "ROA" : "ROE") + ")", rent == null ? null : pc(rent), bank ? "résultat rapporté au total du bilan" : "résultat rapporté aux fonds propres") +
      '</dl>';
  }

  var DOCS_VUS = 3;
  function docUrl(url) { return /^https:\/\//.test(String(url || "")); }
  function docLigne(i) {
    var url = String(i.url || ""), ok = docUrl(url), pdf = /\.pdf($|\?)/i.test(url);
    var infos = '<span class="dt">' + esc(clean(i.title)) + '</span><span class="dm"><b class="num">' + esc(i.dateFr || (i.date ? frDate(i.date) : "") || "date pas encore dans Stone") + '</b> · ' + (pdf ? "PDF" : "page") + ' · BRVM' +
      (i.reliability && i.reliability !== "HAUTE" && i.reliabilityLabel ? ' · <span class="muted">catégorie à confirmer</span>' : "") + (i.note ? " · " + esc(i.note) : "") + '</span>';
    return '<li data-doc>' + (ok ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"><span class="di">' + infos + '</span><span class="dx" aria-hidden="true">↗</span></a>' : '<div class="di">' + infos + '</div>') + '</li>';
  }
  function docsCard(f) {
    var inner, d = f.docs, sous = "";
    if (d.p === "idle" || d.p === "loading") inner = '<div class="skel" role="status"><i style="height:60px"></i></div>';
    else if (d.p === "error") inner = '<p class="muted" style="margin:0 0 10px">Les documents n’ont pas pu être chargés pour l’instant.</p><button type="button" class="btn" data-docs-retry>'+NEXT.txt.reessayer+'</button>';
    else if (d.p !== "ready" || !(d.d.sections || []).length) inner = '<p class="muted" style="margin:0" data-k="docs-aucun">Aucun document publié connu pour cette société.</p>';
    else {
      var n = 0;
      inner = (d.d.sections || []).map(function (s) {
        var items = s.items || [], tout = !!(f.docsTout && f.docsTout[s.code]), reste = items.length - DOCS_VUS; n += items.length;
        return '<h3 class="sous" data-doc-type="' + esc(s.code) + '">' + esc(s.label) + ' <span class="muted">' + items.length + '</span></h3><ul class="docs">' + (tout ? items : items.slice(0, DOCS_VUS)).map(docLigne).join("") + '</ul>' +
          (reste > 0 ? '<button type="button" class="btn docs-plus" data-docs-more="' + esc(s.code) + '" aria-expanded="' + tout + '">' + (tout ? "Réduire" : reste > 1 ? "Voir les " + reste + " autres" : "Voir l’autre document") + '</button>' : "");
      }).join("") + '<p class="note" data-k="docs-source">Source : BRVM. Chaque ligne ouvre le document dans un nouvel onglet. Ce sont les derniers documents publiés, pas tous ceux de la société : les comptes de chaque exercice sont dans le tableau « Comptes de la société » plus haut.</p>';
      sous = '<p class="sub">' + n + (n > 1 ? " documents, les plus récents d’abord" : " document") + '</p>';
    }
    return '<section class="card" style="order:5" aria-labelledby="hDocs"><h2 id="hDocs">Derniers documents publiés</h2>' + sous + inner + '</section>';
  }

  function compareButton(tk) { var m = (NEXT.state.data || {}).market; return NEXT.compareAvec && m && (m.quotes || []).some(function (q) { return q.ticker === tk; }) ? '<button type="button" class="btn lien" data-fcompare>Comparer ce titre</button>' : ""; }
  function actionsCard(tk) {
    if (NEXT.state.reader) return "";
    if (!NEXT.ops || !NEXT.ops.model.canWrite()) return '<section class="card" data-bloc="actions" style="order:6" data-fch-locked><p class="muted" style="margin:0">Lecture seule ici : ouvre un portefeuille actif pour ajouter une opération ou créer une alerte.</p>' + (compareButton(tk) ? '<div class="actions" style="margin-top:10px">' + compareButton(tk) + '</div>' : "") + '</section>';
    return '<section class="card" data-bloc="actions" style="order:6"><div class="actions"><button type="button" class="btn lien" data-alert>Créer une alerte</button><button type="button" class="btn primary" data-addop>Ajouter une opération</button>' + compareButton(tk) + '</div></section>';
  }

  function fold(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function voisins(t) {
    var order = NEXT.mineOrder ? NEXT.mineOrder() : [], ou = "Mes lignes";
    if (order.indexOf(t) < 0) { order = (((NEXT.state.data || {}).market || {}).quotes || []).map(function (x) { return String(x.ticker); }).sort(); ou = "le Marché"; }
    var i = order.indexOf(t), n = order.length;
    var prev = i >= 0 && n > 1 ? order[(i - 1 + n) % n] : "", next = i >= 0 && n > 1 ? order[(i + 1) % n] : "";
    return { prev: prev, next: next, ou: ou };
  }
  function navCard(t) {
    var v = voisins(t), prev = v.prev, next = v.next, ou = v.ou;
    var arrow = function (kind, tk, glyph) { return tk ? '<button type="button" class="btn fnavb" data-fnav="' + tk + '" data-fkind="' + kind + '" aria-label="' + (kind === "prev" ? "Titre précédent dans " : "Titre suivant dans ") + ou + " : " + tk + '">' + (kind === "prev" ? glyph + " " + tk : tk + " " + glyph) + '</button>' : '<button type="button" class="btn fnavb" data-fkind="' + kind + '" disabled aria-disabled="true" aria-label="' + (kind === "prev" ? "Titre précédent" : "Titre suivant") + ' : aucun autre titre">' + (kind === "prev" ? glyph : glyph) + '</button>'; };
    var nq = NAVQ.t === t ? NAVQ.q : "", r = searchResults(nq);
    return '<nav class="fnav" aria-label="Autres titres" data-k="fnav">' + arrow("prev", prev, "‹") +
      '<div class="search fnavs"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="fSearch" type="search" inputmode="search" autocomplete="off" placeholder="Chercher un titre" aria-label="Chercher un titre" value="' + esc(nq) + '"></div>' +
      arrow("next", next, "›") + '<ul class="fres" id="fRes" role="list" data-k="fres"' + (r.hidden ? " hidden" : "") + '>' + r.html + '</ul></nav>';
  }
  var NAVQ = { t: "", q: "" };
  function searchResults(q) {
    var qs = fold(q).trim(); if (!qs) return { hidden: true, html: "" };
    var quotes = ((NEXT.state.data || {}).market || {}).quotes || [];
    var hit = quotes.filter(function (x) { return fold(x.ticker + " " + (x.name || "")).indexOf(qs) >= 0; }).slice(0, 8);
    return { hidden: false, html: hit.length ? hit.map(function (x) { return '<li><button type="button" class="btn fresb" data-fres="' + esc(x.ticker) + '">' + esc(x.ticker) + ' · ' + esc(x.name || "") + '</button></li>'; }).join("") : '<li class="muted" data-k="fres-aucun">Aucun titre ne correspond.</li>' };
  }

  function retourCard() { return '<div style="order:7"><button type="button" class="btn lien retour" data-retour data-k="retour">← Revenir à ' + esc(NEXT.ongletOuvert()) + '</button></div>'; }
  function html(t) {
    var f = ensure(t);
    if (f.visite !== NEXT.state.sub) { f.visite = NEXT.state.sub; f.tg = JSON.parse(JSON.stringify(SIMPLE)); f.fine = false; f.gloss = ""; NEXT.motsOuvert = false; }
    return navCard(t) + '<p class="note" style="margin:0 0 6px"><button type="button" class="linkbtn" data-fmots style="background:none;border:0;padding:0;color:var(--muted);text-decoration:underline;font:inherit;cursor:pointer;min-height:32px">Un mot qui coince ?</button></p>' + header(t, f) + '<div class="cols"><div class="col l">' + chartCard(f) + sessionsCard(f) + accountsCard(f) + '</div><div class="col r">' + positionCard(t) + dividendCard(t, f) + docsCard(f) + actionsCard(t) + retourCard() + '</div></div>' + NEXT.motsCarte();
  }

  var root = document.getElementById("root");
  function refocus(sel) { var a = root.querySelector(sel); if (a) a.focus(); }
  root.addEventListener("input", function (e) { var inp = e.target; if (!inp || inp.id !== "fSearch") return; var S = NEXT.state; NAVQ = { t: S.sub && S.sub.ticker ? String(S.sub.ticker) : "", q: String(inp.value || "").slice(0, 40) }; var r = searchResults(inp.value), ul = document.getElementById("fRes"); if (!ul) return; ul.innerHTML = r.html; ul.hidden = r.hidden; });
  document.addEventListener("keydown", function (e) { var S = NEXT.state; if (e.key !== "Escape" || S.phase !== "ready" || !S.sub || S.sub.kind !== "fiche") return; var f = st(S.sub.ticker); if (f.gloss) { var k = f.gloss; f.gloss = ""; NEXT.refresh(); refocus('[data-gloss="' + k + '"]'); } });
  root.addEventListener("click", function (e) {
    var S = NEXT.state; if (S.phase !== "ready" || !S.sub || S.sub.kind !== "fiche") return;
    var f = st(S.sub.ticker), t = e.target;
    if (t.closest("[data-fcompare]")) { NEXT.compareAvec(S.sub.ticker); return; }
    if (t.closest("[data-fmots]")) { NEXT.motsOuvert = true; NEXT.refresh(); var mc = root.querySelector('[data-k="mots-comprendre"]'); if (mc) { mc.open = true; mc.scrollIntoView({ block: "start" }); } return; }
    var fnav = t.closest("[data-fnav]"); if (fnav) { var nt = fnav.getAttribute("data-fnav"); if (nt && NEXT.openFiche) NEXT.openFiche(nt); return; }
    var fres = t.closest("[data-fres]"); if (fres) { if (NEXT.openFiche) NEXT.openFiche(fres.getAttribute("data-fres")); return; }
    var vd = t.closest("[data-verdict]"); if (vd) { var vid = vd.getAttribute("data-verdict"); f.why = f.why === vid ? "" : vid; f.rank = ""; NEXT.refresh(); refocus('[data-verdict="' + vid + '"]'); return; }
    var rk = t.closest("[data-rank]"); if (rk) { var rm = rk.getAttribute("data-rank"); f.rank = f.rank === rm ? "" : rm; NEXT.refresh(); refocus('[data-rank="' + rm + '"]'); return; }
    var rs = t.closest("[data-rank-sort]"); if (rs) { var sk = rs.getAttribute("data-rank-sort"); if (f.rankSort === sk) f.rankDir = -f.rankDir; else { f.rankSort = sk; f.rankDir = sk === "n" ? 1 : -1; } NEXT.refresh(); refocus('[data-rank-sort="' + sk + '"]'); return; }
    if (t.closest("[data-rank-close]")) { var rmk = f.rank; f.rank = ""; NEXT.refresh(); refocus('[data-rank="' + rmk + '"]'); return; }
    var md = t.closest("[data-mode]"); if (md) { f.tg = JSON.parse(JSON.stringify(md.getAttribute("data-mode") === "avance" ? AVANCE : SIMPLE)); NEXT.refresh(); refocus('[data-mode="' + md.getAttribute("data-mode") + '"]'); return; }
    if (t.closest("[data-rep-fine]")) { var bt0 = root.querySelector("[data-rep-fine]"), y0 = bt0 ? bt0.getBoundingClientRect().top : 0; f.fine = !f.fine; NEXT.refresh(); var bt1 = root.querySelector("[data-rep-fine]"); if (bt1) { var dy = bt1.getBoundingClientRect().top - y0; if (dy) window.scrollBy(0, dy); } refocus("[data-rep-fine]"); return; }
    var rp = t.closest("[data-rep]"); if (rp) { var k = rp.getAttribute("data-rep"); f.tg[k] = !f.tg[k]; NEXT.refresh(); refocus('[data-rep="' + k + '"]'); return; }
    var gl = t.closest("[data-gloss]"); if (gl) { var gk = gl.getAttribute("data-gloss"); f.gloss = f.gloss === gk ? "" : gk; NEXT.refresh(); refocus('[data-gloss="' + gk + '"]'); return; }
    var per = t.closest("[data-period]"); if (per) { f.period = per.getAttribute("data-period"); NEXT.refresh(); var a = root.querySelector('[data-period="' + f.period + '"]'); if (a) a.focus(); return; }
    if (t.closest("[data-more]")) { f.shown += PAGE; NEXT.refresh(); return; }
    if (t.closest("[data-csv]")) { csv(f); return; }
    if (t.closest("[data-fiche-retry]")) { f.hist.p = "idle"; ensure(f.t); NEXT.refresh(); return; }
    var dm = t.closest("[data-docs-more]"); if (dm) { var dc = dm.getAttribute("data-docs-more"); f.docsTout = f.docsTout || {}; f.docsTout[dc] = !f.docsTout[dc]; NEXT.refresh(); refocus('[data-docs-more="' + dc + '"]'); return; }
    if (t.closest("[data-docs-retry]")) { f.docs.p = "idle"; ensure(f.t); NEXT.refresh(); return; }
    if (t.closest("[data-card-retry]")) { f.card.p = "idle"; ensure(f.t); NEXT.refresh(); return; }
    if (t.closest("[data-alert]")) { var tkA = String(NEXT.state.sub && NEXT.state.sub.ticker || ""); NEXT.alerteTitre = tkA;  if (NEXT.go && NEXT.go("follow")) { try { document.dispatchEvent(new CustomEvent("next:creer-alerte", { detail: { ticker: tkA } })); } catch (er) { } } else NEXT.toast("À suivre n’est pas disponible pour l’instant"); return; }
    if (t.closest("[data-addop]")) { if (NEXT.openEntry) NEXT.openEntry(String(NEXT.state.sub && NEXT.state.sub.ticker || "")); return; }
  });
  window.addEventListener("resize", function () { var S = NEXT.state; if (S.sub && S.sub.kind === "fiche") drawChart(st(S.sub.ticker)); });

  NEXT.screens.fiche = { html: html, mount: function (t) { drawChart(st(t)); }, model: { FS: FS, windowOf: windowOf, fenetre: fenetre, tendance: tendance, cours: function (t) { load(st(t), "hist", "marche.historique", { ticker: t }); }, model: model, readingText: readingText,
    st: st, lire: lire, periodeCourte: periodeCourte, series: series, quote: quote, position: position, weight: weight, ouvert: ficheOpen, gainSeance: gainSeance, volumeMoyen: volumeMoyen, seances: seancesDe, rebase: rebase, adjApplied: adjApplied, PERIODS: PERIODS, PAGE: PAGE,
    REP: REP, SIMPLE: SIMPLE, AVANCE: AVANCE, sameTg: sameTg, allOps: allOps, opsPartial: opsPartial, EV: EV, dividendeDe: dividendeDe, dividendeAjuste: dividendeAjuste, annonceDe: annonceDe, opsEtat: function () { return opsPartial() ? (NEXT.state.reader ? "lecteur" : OPS.p) : ""; }, payOf: payOf, divWhen: divWhen, sessionRows: sessionRows, csv: csv, voisins: voisins, whyLines: whyLines, vFmt: vFmt, docUrl: docUrl } };
})();
;
(function () {
  "use strict";
  var NEXT = window.NEXT, X = NEXT.fmt, ABS = NEXT.f.absent;
  var esc = X.esc, num = X.num, F = X.F, df = X.df, sPct = X.sPct, chg = X.chg, frDate = X.frDate;
  var NB2 = " ";
  var SORT_KEY = "stone.invest.marche.tri";
  function lireTri() { try { var v = window.localStorage.getItem(SORT_KEY); return v === "var" || v === "nom" ? v : "nom"; } catch (e) { return "nom"; } }
  var M = { q: "", filter: "tous", sort: lireTri(), idx: null, idxPhase: "idle", idxAll: false, idxOpen: "", busy: {}, favErr: "", sp: null, spPhase: "idle" };
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.6 6.9 19.3l1-5.7-4.1-4 5.7-.8z" stroke-linejoin="round"/></svg>';

  function data() { return NEXT.state.data || {}; }
  function quotes() { var m = data().market; return (m && Array.isArray(m.quotes) && m.quotes) || []; }
  function favs() { return Array.isArray(data().favorites) ? data().favorites : []; }
  function held() { var p = (data().portfolio || {}).positions || []; return p.filter(function (x) { return num(x.quantity) > 0; }).map(function (x) { return x.ticker; }); }
  function dayPct(q) {
    var v = q.variationPct;
    if (v !== null && v !== undefined && v !== "" && isFinite(Number(v))) return Number(v);
    return null;
  }
  var ALIAS = { banque: ["bank"], banques: ["bank"], bank: ["banque"], assurance: ["insurance", "assur"], assurances: ["insurance", "assur"], insurance: ["assur"], sucre: ["sugar"], cafe: ["coffee"], cacao: ["cocoa"] };
  function termes(q) { var l = [q]; (ALIAS[q] || []).forEach(function (a) { l.push(a); }); return l; }
  function fold(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function reader() { return NEXT.state.reader === true; }

  function loadSparks() {
    if (M.spPhase !== "idle") return; M.spPhase = "loading";
    NEXT.courbes().then(function (r) {
      M.sp = r && r.ok === true && r.sparks && typeof r.sparks === "object" ? r.sparks : null; M.spPhase = M.sp ? "ready" : "none"; NEXT.refresh();
    }, function () { M.spPhase = "error"; });
  }
  function miniSvg(vals, cls) {
    var v = (vals || []).filter(function (x) { return isFinite(Number(x)) && Number(x) > 0; }).map(Number);
    if (v.length < 3) return "";
    var mn = Math.min.apply(null, v), mx = Math.max.apply(null, v), span = mx - mn || 1, W = 100, H = 30;
    var pts = v.map(function (y, i) { return (i / (v.length - 1) * W).toFixed(1) + "," + (H - 3 - (y - mn) / span * (H - 6)).toFixed(1); }).join(" ");
    return '<svg class="' + cls + (v[v.length - 1] >= v[0] ? " up" : " dn") + '" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true" focusable="false"><polyline points="' + pts + '"/></svg>';
  }
  function miniAvec(vals, cls) {
    var svg = miniSvg(vals, cls); if (!svg) return "";
    var v = vals.filter(function (x) { return isFinite(Number(x)) && Number(x) > 0; }).map(Number), ev = (v[v.length - 1] / v[0] - 1) * 100;
    return svg + '<small class="mini-sens" data-k="mini-sens"><span>' + v.length + " " + NEXT.motsGraphe().seances + '</span> ' + chg(ev, sPct(ev, 1)) + '</small>';
  }
  function rowSpark(t) { return '<span class="m-spk-cell" style="grid-area:spk">' + (M.sp && M.sp[t] ? miniAvec(M.sp[t].slice(-30), "m-spk") : "") + '</span>'; }

  function loadIdx() {
    if (M.idxPhase === "loading") return; M.idxPhase = "loading";
    NEXT.indices().then(function (r) {
      var ok = r && r.ok === true && Array.isArray(r.indices);
      M.idx = ok ? r.indices : null; M.idxPhase = !ok ? "error" : r.indices.length ? "ready" : "none"; NEXT.refresh();
    }, function () { M.idxPhase = "error"; NEXT.refresh(); });
  }
  function last2(ix) {
    var p = ix.points || []; if (p.length < 2) return null; var a = p[p.length - 1], b = p[p.length - 2];
    return { v: a.v, d: a.d, pct: b.v > 0 ? (a.v / b.v - 1) * 100 : null };
  }
  function pickMain(list) {
    var want = [/composite/i, /(^|[^0-9])30($|[^0-9])/, /prestige/i], out = [];
    want.forEach(function (re) { for (var i = 0; i < list.length; i++) if (out.indexOf(list[i]) < 0 && re.test(list[i].label + " " + list[i].symbol)) { out.push(list[i]); break; } });
    for (var j = 0; j < list.length && out.length < 3; j++) if (out.indexOf(list[j]) < 0) out.push(list[j]);
    return out.slice(0, 3);
  }
  var VARIATIONS = [["semaine", "Semaine"], ["mois", "Mois"], ["janvier", "Depuis janvier"], ["an", "Sur un an"]];
  function yearPoints(ix) {
    var p = ix.points || []; if (!p.length) return [];
    var fin = p[p.length - 1].d, from = NEXT.unAnAvant(fin);
    return p.filter(function (x) { return x.d >= from; });
  }
  function spark(pts, ix) {
    var mn = Infinity, mx = -Infinity; pts.forEach(function (x) { if (x.v < mn) mn = x.v; if (x.v > mx) mx = x.v; });
    var W = 320, H = 90, span = mx - mn || 1, T = NEXT.motsGraphe();
    var line = pts.map(function (x, i) { return (i / (pts.length - 1) * W).toFixed(1) + "," + (H - 4 - (x.v - mn) / span * (H - 8)).toFixed(1); }).join(" ");
    return '<p class="ix-titre" data-k="ix-titre">' + esc(ix.label) + ", " + T.douzeMois + '</p><div class="ix-graphe" data-graphe="indice" tabindex="0" role="group" aria-label="' + esc(ix.label + ", " + T.douzeMois + ". " + T.aide) + '">' +
      '<div class="lecture" data-k="ix-lecture" role="status" aria-live="polite"></div>' +
      '<div class="ix-plot"><svg class="ix-spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img" aria-label="Courbe de l’indice du ' + esc(frDate(pts[0].d)) + ' au ' + esc(frDate(pts[pts.length - 1].d)) + '"><polyline points="' + line + '" fill="none" stroke="var(--accent)" stroke-width="2" vector-effect="non-scaling-stroke"/><line class="ix-cur" x1="0" x2="0" y1="0" y2="' + H + '" stroke="var(--muted)" stroke-width="1" vector-effect="non-scaling-stroke"/></svg><i class="ix-point" aria-hidden="true"></i></div>' +
      '<div class="ix-dates" data-k="ix-dates"><span>' + esc(frDate(pts[0].d)) + '</span><span>' + esc(frDate(pts[pts.length - 1].d)) + '</span></div></div>' +
      '<p class="note" data-k="ix-bornes">Du ' + esc(frDate(pts[0].d)) + " au " + esc(frDate(pts[pts.length - 1].d)) + " : plus bas " + df(mn, 2) + ", plus haut " + df(mx, 2) + ".</p>";
  }
  function poseIndice() {
    var el = document.querySelector('[data-graphe="indice"]'); if (!el) return;
    var ix = opened(M.idx || []); if (!ix) return; var pts = yearPoints(ix); if (pts.length < 2) return;
    var n = pts.length, mn = Infinity, mx = -Infinity; pts.forEach(function (x) { if (x.v < mn) mn = x.v; if (x.v > mx) mx = x.v; });
    var span = mx - mn || 1, T = NEXT.motsGraphe(), plot = el.querySelector(".ix-plot");
    NEXT.graphe.pose(el, { n: n, index: function (x) { var r = plot.getBoundingClientRect(); return r.width > 0 ? Math.round((x - r.left) / r.width * (n - 1)) : n - 1; },
      montre: function (i) {
        var p = pts[i], d = pts[0].v > 0 ? (p.v / pts[0].v - 1) * 100 : null, cur = el.querySelector(".ix-cur"), point = el.querySelector(".ix-point"), x = i / (n - 1) * 320;
        cur.setAttribute("x1", x); cur.setAttribute("x2", x);
        point.style.left = (i / (n - 1) * 100) + "%"; point.style.top = ((90 - 4 - (p.v - mn) / span * 82) / 90 * 100) + "%";
        el.querySelector(".lecture").innerHTML = '<b data-k="b-date">' + esc(frDate(p.d)) + '</b><span data-k="b-val">' + T.indice + " " + df(p.v, 2) + '</span><span data-k="b-var">' + (i === 0 || d == null ? T.debut : T.depuisDebut + " " + sPct(d, 1)) + '</span>';
      } });
  }
  function detail(ix) {
    var rows = VARIATIONS.map(function (k) {
      var r = NEXT.indexPeriod ? NEXT.indexPeriod(ix, k[0]) : null;
      return '<li><span>' + k[1] + '</span>' + (r ? '<span class="val"><b class="num" data-k="ix-' + k[0] + '">' + chg(r.pct, sPct(r.pct, 2)) + '</b><span class="ecart">depuis le ' + frDate(r.from) + '</span></span>' : '<span class="muted" data-k="ix-' + k[0] + '">historique insuffisant</span>') + '</li>';
    }).join("");
    var pts = yearPoints(ix);
    return '<div class="ix-detail" data-k="ix-detail" id="ixd"><p class="sub"><b>' + esc(ix.label) + '</b>' + (ix.officiel ? ", indice officiel depuis le " + frDate(ix.officiel.depuis) + " (estimation Stone avant)" : ix.estimated ? ", estimation" : ", indice publié, sans dividendes") + '</p><ul class="sum">' + rows + '</ul>' + (pts.length > 1 ? spark(pts, ix) : "") + '</div>';
  }
  function opened(list) { return list.filter(function (x) { return x.symbol === M.idxOpen; })[0] || null; }
  function indices() {
    if (M.idxPhase === "loading" || M.idxPhase === "idle") return '<section class="card" data-bloc="indices" aria-label="Indices"><h2>Indices</h2><p class="sub">Chargement des indices…</p></section>';
    if (M.idxPhase === "error") return '<section class="card" data-bloc="indices" role="alert"><h2>Indices</h2><p class="sub">Les indices ne se chargent pas pour l’instant.</p><button type="button" class="btn" data-idx-retry>'+NEXT.txt.reessayer+'</button></section>';
    if (M.idxPhase === "none" || !M.idx) return '<p class="quiet-line" data-bloc="indices">Aucun indice disponible pour l’instant. Les cours des titres restent ci-dessous.</p>';
    var main = pickMain(M.idx), rest = M.idx.filter(function (x) { return main.indexOf(x) < 0; });
    function tile(ix) { var l = last2(ix); if (!l) return "";
      return '<button type="button" class="ix-tile" data-idx="' + esc(ix.symbol) + '" aria-expanded="' + (M.idxOpen === ix.symbol) + '"><span class="k">' + esc(ix.label) + '<i class="ix-chev" aria-hidden="true"></i></span><span class="v num" data-k="v">' + df(l.v, 2) + '</span><span class="s" data-k="c">' + (l.pct == null ? '<span class="muted">'+ABS+'</span>' : chg(l.pct, sPct(l.pct, 2))) + '</span>' + miniAvec((ix.points || []).slice(-30).map(function (x) { return x.v; }), "spk") + '</button>'; }
    var dt = ""; main.forEach(function (ix) { var l = last2(ix); if (l && l.d > dt) dt = l.d; });
    var more = rest.length ? '<button type="button" class="btn" data-idx-all style="margin-top:12px">' + (M.idxAll ? "Masquer les autres indices" : "Voir les " + rest.length + " autres indices") + '</button>' : "";
    var all = M.idxAll ? '<ul class="mlist" data-k="autres">' + rest.map(function (ix) { var l = last2(ix); if (!l) return "";
      return '<li class="mrow" style="grid-template-columns:1fr"><button type="button" class="mlink ix-row" data-idx="' + esc(ix.symbol) + '" aria-expanded="' + (M.idxOpen === ix.symbol) + '" style="grid-template-columns:1fr auto;grid-template-areas:\'id cours\' \'sect var\'"><span class="m-id"><b>' + esc(ix.label) + '</b></span><span class="m-cours num">' + df(l.v, 2) + '</span><span class="m-sect">' + frDate(l.d) + '</span><span class="m-var">' + (l.pct == null ? ABS : chg(l.pct, sPct(l.pct, 2))) + '</span></button>' + (M.idxOpen === ix.symbol ? detail(ix) : "") + '</li>'; }).join("") + '</ul>' : "";
    var top = opened(main), topDetail = top ? '<div class="card ix-carte">' + detail(top) + '</div>' : "";
    return '<section data-bloc="indices" aria-label="Indices BRVM"><div class="idx">' + main.map(tile).join("") + '</div>' + (dt ? '<p class="note">Indices au ' + frDate(dt) + '. Touche un indice pour ses variations et sa courbe.</p>' : "") + topDetail + more + all + '</section>';
  }

  function seance() {
    var q = quotes().filter(function (x) { return num(x.close) > 0; }), up = 0, down = 0, flat = 0, dt = "";
    q.forEach(function (x) { var p = dayPct(x); if (x.date && x.date > dt) dt = x.date; if (p == null) return; if (p > 1e-9) up++; else if (p < -1e-9) down++; else flat++; });
    var n = up + down + flat, sans = q.filter(function (x) { return dayPct(x) == null; }).length;
    var sansTxt = sans ? '<p class="muted" data-k="sans-variation">' + sans + (sans > 1 ? " titres sans variation publiée ne sont pas comptés." : " titre sans variation publiée n’est pas compté.") + '</p>' : "";
    if (!n) return '<section class="card" data-bloc="mSeance" style="order:1"><h2>La séance' + (dt ? " du " + frDate(dt) : "") + '</h2><p class="sub">Pas de variation du jour disponible.</p></section>';
    var part = Math.round(up / n * 100);
    var ts = function (k) { return k + (k > 1 ? " titres" : " titre"); }, prog = function (k) { return k > 1 ? "progressent" : "progresse"; }, recul = function (k) { return k > 1 ? "reculent" : "recule"; };
    var sens = up / n >= 0.6 ? "orientée à la hausse : " + ts(up) + " sur " + n + " " + prog(up) : down / n >= 0.6 ? "orientée à la baisse : " + ts(down) + " sur " + n + " " + recul(down) : "partagée : " + ts(up) + " " + prog(up) + ", " + ts(down) + " " + recul(down);
    var cp = M.idx && M.idx.length ? last2(pickMain(M.idx)[0]) : null, comp = cp && cp.pct != null ? " Le " + esc(pickMain(M.idx)[0].label) + " " + (cp.pct > 0 ? "gagne " : cp.pct < 0 ? "perd " : "est stable à ") + (cp.pct === 0 ? "" : df(Math.abs(cp.pct), 2) + NB2 + "%") + "." : "";
    return '<section class="card verdict" aria-labelledby="mSeance"><h2 id="mSeance">La séance' + (dt ? " du " + frDate(dt) : "") + '</h2>' +
      '<p class="v-phrase" data-k="verdict">Séance ' + sens + '.' + comp + '</p>' +
      '<div class="breadth" role="group" aria-label="Répartition de la séance : touche une couleur pour la liste"><button type="button" data-seance="hausse" style="flex:' + up + '" aria-label="Voir les ' + up + ' titres en hausse"></button><button type="button" data-seance="baisse" style="flex:' + down + '" aria-label="Voir les ' + down + ' titres en baisse"></button><button type="button" tabindex="-1" aria-hidden="true" style="flex:' + flat + '"></button></div>' +
      '<div class="bl"><button type="button" class="chg up" data-k="n-up" data-seance="hausse"><i aria-hidden="true">▲</i>' + up + ' en hausse</button><button type="button" class="chg down" data-k="n-down" data-seance="baisse"><i aria-hidden="true">▼</i>' + down + ' en baisse</button><span class="chg flat" data-k="n-flat"><i aria-hidden="true">=</i>' + flat + (flat > 1 ? ' stables' : ' stable') + '</span></div>' + sansTxt + '</section>';
  }

  function visible() {
    var f = favs(), h = held(), q = fold(M.q.trim());
    var arr = quotes().filter(function (x) {
      if (!x.ticker) return false;
      if (M.filter === "favoris" && f.indexOf(x.ticker) < 0) return false;
      if (M.filter === "mes" && h.indexOf(x.ticker) < 0) return false;
      var p = dayPct(x);
      if (M.filter === "hausse" && !(p != null && p > 1e-9)) return false;
      if (M.filter === "baisse" && !(p != null && p < -1e-9)) return false;
      var hay = fold(x.ticker) + " " + fold(x.name);
      return !q || termes(q).some(function (t) { return hay.indexOf(t) >= 0; });
    });
    function dirAsc() { return M.dir ? M.dir === "asc" : M.filter === "baisse"; }
    arr.sort(function (a, b) {
      if (M.sort === "var") { var pa = dayPct(a), pb = dayPct(b); pa = pa == null ? -Infinity : pa; pb = pb == null ? -Infinity : pb; if (pb !== pa) return dirAsc() ? pa - pb : pb - pa; }
      return String(a.ticker).localeCompare(String(b.ticker));
    });
    return arr;
  }
  function rows() {
    var arr = visible(), f = favs(), h = held(), rd = reader();
    if (!arr.length) {
      var msg = !quotes().length ? "Aucun cours du marché pour l’instant. Reviens après la prochaine séance."
        : M.filter === "favoris" && !M.q ? "Aucun favori pour l’instant. Touche l’étoile d’un titre pour le suivre ici."
        : M.filter === "mes" && !M.q ? "Tu ne détiens aucun titre pour l’instant."
        : "Aucun titre ne correspond.";
      return '<p class="empty" data-k="vide">' + msg + '</p>';
    }
    var dernier = quotes().reduce(function (m, x) { return x.date && String(x.date) > m ? String(x.date) : m; }, "");
    return '<ul class="mlist">' + arr.map(function (x) {
      var p = dayPct(x), has = num(x.close) > 0, fav = f.indexOf(x.ticker) >= 0, mine = h.indexOf(x.ticker) >= 0;
      var star = rd ? "" : '<button type="button" class="star" data-fav="' + esc(x.ticker) + '" aria-pressed="' + fav + '" aria-label="' + (fav ? "Retirer " : "Suivre ") + esc(x.ticker) + (fav ? " des favoris" : "") + '"' + (M.busy[x.ticker] ? " disabled" : "") + '>' + STAR + '</button>';
      return '<li class="mrow" data-ticker="' + esc(x.ticker) + '"' + (rd ? ' style="grid-template-columns:1fr"' : "") + '><button type="button" class="mlink" data-fiche="' + esc(x.ticker) + '" style="background:none;border:0;font:inherit;text-align:left;cursor:pointer;width:100%">' +
        '<span class="m-id"><b>' + esc(x.ticker) + '</b><span class="m-nom" data-k="nom">' + esc(x.name || "") + '</span></span>' + rowSpark(x.ticker) +
        '<span class="m-cours num" data-k="cours">' + (has ? F(x.close) : "pas de cours") + '</span>' +
        '<span class="m-sect">' + (mine ? '<span class="chip">Dans ton portefeuille</span>' : "") + (has && x.date && String(x.date) < dernier ? '<span class="vieux" data-k="vieux">cours du ' + esc(frDate(x.date).slice(0, 5)) + '</span>' : "") + '</span>' +
        '<span class="m-var" data-k="var">' + (p == null || !has ? '<span class="muted">'+ABS+'</span>' : chg(p, sPct(p, 2))) + '</span></button>' + star + '</li>';
    }).join("") + '</ul>';
  }
  function sensAsc() { return M.dir ? M.dir === "asc" : M.filter === "baisse"; }
  function seanceTitres() { var d = quotes().reduce(function (m, x) { return x.date && String(x.date) > m ? String(x.date) : m; }, ""); return d ? "Titres : séance du " + frDate(d) + ". " + quotes().filter(function (x) { return num(x.close) > 0; }).length + " titres cotés." : ""; }
  function counter() { var n = visible().length, t = quotes().length; return n + (n > 1 ? " titres" : " titre") + (n !== t ? " sur " + t : ""); }

  function controls() {
    var rd = reader(), flt = [["tous", "Tous"], ["favoris", "Favoris"], ["mes", "Mes titres"], ["hausse", "Hausses"], ["baisse", "Baisses"]].filter(function (k) { return !(rd && k[0] === "favoris"); });
    return '<div class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input id="mq" type="search" inputmode="search" autocomplete="off" placeholder="Titre ou société" aria-label="Chercher un titre" value="' + esc(M.q) + '"></div>' +
      '<div class="filters" role="group" aria-label="Filtrer">' + flt.map(function (k) { return '<button type="button" data-filter="' + k[0] + '" aria-pressed="' + (M.filter === k[0]) + '">' + k[1] + '</button>'; }).join("") + '</div>' +
      '<div class="seg" role="group" aria-label="Trier" style="margin:4px 0 6px">' + [["nom", "Par code"], ["var", "Variation"]].map(function (k) { var fl = k[0] === "var" && M.sort === "var" ? (sensAsc() ? " ↑" : " ↓") : ""; return '<button type="button" data-msort="' + k[0] + '" aria-pressed="' + (M.sort === k[0]) + '"' + (k[0] === "var" ? ' aria-label="Variation, ' + (sensAsc() ? "de la plus basse à la plus haute" : "de la plus haute à la plus basse") + '. Appuie pour inverser."' : "") + '>' + k[1] + fl + '</button>'; }).join("") + '</div>';
  }

  function html() {
    return '<div class="cols"><div class="col l">' + indices() + seance() + '</div><div class="col r"></div></div>' +
      '<section class="card" style="margin-top:16px" aria-labelledby="mTitres"><h2 id="mTitres">Les titres</h2><p class="note" data-k="seance-titres">' + seanceTitres() + '</p><div class="m-actions"><button type="button" class="btn lien" data-compare>Comparer des titres</button>' + (NEXT.scanner && NEXT.scanner.visible() ? '<button type="button" class="btn scn-shortcut" data-scn-shortcut>' + esc(NEXT.scanner.entree) + '</button>' : "") + '</div>' + controls() +
      '<p class="count" id="mcount" data-k="compte" aria-live="polite">' + counter() + '</p>' + (M.favErr ? '<p class="note" role="alert" data-k="favErr">' + esc(M.favErr) + '</p>' : "") + '<div id="mrows">' + rows() + '</div></section>';
  }
  function relist() { var r = document.getElementById("mrows"), c = document.getElementById("mcount"); if (r) r.innerHTML = rows(); if (c) c.textContent = counter(); }

  function setFav(t) {
    if (reader() || M.busy[t]) return;
    var want = favs().indexOf(t) < 0; M.busy[t] = true; M.favErr = ""; relist();
    window.stoneAppels.appeler("marche.favori", { ticker: t, favorite: want }).then(function (r) {
      delete M.busy[t];
      if (r && r.ok === true && Array.isArray(r.favorites)) data().favorites = r.favorites.slice(); else M.favErr = "Le favori n’a pas pu être modifié. Rien n’a changé.";
      NEXT.refresh();
    }, function () { delete M.busy[t]; M.favErr = "Le favori n’a pas pu être modifié. Rien n’a changé."; NEXT.refresh(); });
  }

  document.addEventListener("click", function (e) {
    var S = NEXT.state; if (S.phase !== "ready" || S.tab !== "market" || S.sub) return;
    var t = e.target, el;
    if (t.closest("[data-compare]")) { if (NEXT.compareTitres) NEXT.compareTitres(); else NEXT.openCompare(); return; }
    if ((el = t.closest("[data-seance]"))) { M.filter = el.getAttribute("data-seance"); M.q = ""; NEXT.refresh(); var cible = document.getElementById("mTitres"); if (cible && cible.scrollIntoView) cible.scrollIntoView({ block: "start" }); return; }
    if ((el = t.closest("[data-fav]"))) { setFav(el.getAttribute("data-fav")); return; }
    if ((el = t.closest("[data-fiche]"))) { NEXT.openFiche(el.getAttribute("data-fiche")); return; }
    if ((el = t.closest("[data-filter]"))) { M.filter = el.getAttribute("data-filter"); NEXT.refresh(); return; }
    if ((el = t.closest("[data-msort]"))) { var nv = el.getAttribute("data-msort"); if (nv === "var" && M.sort === "var") M.dir = sensAsc() ? "desc" : "asc"; else if (nv === "var") M.dir = null; M.sort = nv; try { window.localStorage.setItem(SORT_KEY, M.sort); } catch (e) {  } NEXT.refresh(); return; }
    if (t.closest("[data-idx-all]")) { M.idxAll = !M.idxAll; NEXT.refresh(); return; }
    if ((el = t.closest("button[data-idx]"))) { var sym = el.getAttribute("data-idx"); M.idxOpen = M.idxOpen === sym ? "" : sym; NEXT.refresh(); var back = document.querySelector('button[data-idx="' + sym.replace(/"/g, "") + '"]'); if (back) back.focus(); return; }
    if (t.closest("[data-idx-retry]")) { M.idxPhase = "idle"; loadIdx(); NEXT.refresh(); return; }
  });
  document.addEventListener("input", function (e) {
    var S = NEXT.state; if (S.phase !== "ready" || S.tab !== "market" || S.sub || !e.target || e.target.id !== "mq") return;
    M.q = e.target.value; relist();
  });

  NEXT.screens.market = { html: html, mount: function () { if (M.idxPhase === "idle") { loadIdx(); } loadSparks(); poseIndice(); }, model: { M: M, setFav: setFav, quotes: quotes, favs: favs, held: held, dayPct: dayPct, last2: last2, termes: termes, fold: fold, loadIdx: loadIdx } };
})();
;
(function () {
  "use strict";
  var NEXT = window.NEXT, X = NEXT.fmt, NB = " ", MINUS = "−", ABS = NEXT.f.absent;
  var esc = X.esc, num = X.num, F = X.F, sF = X.sF, df = X.df, sPct = X.sPct, chg = X.chg, frDate = X.frDate;
  var CFG = window.STONE_NEXT_CONFIG, MIN = CFG.comparateur.min, MAX = CFG.comparateur.max;
  var PERIODS = [["3M", 3, "3 mois"], ["6M", 6, "6 mois"], ["1A", 12, "1 an"], ["TOUT", 0, "Tout"]];
  if (!document.getElementById("next-cmp-style")) {
    var st = document.createElement("style"); st.id = "next-cmp-style";
    st.textContent = ".cmp .cmp-fiche { min-height: 44px; min-width: 44px; padding: 0 8px; background: none; border: 0; color: var(--accent); font: inherit; font-weight: 700; text-align: left; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }" +
      ".cmp .cmp-t .cmp-sub { display: block; }" +
      ".cmp .cmp-t .nw { white-space: nowrap; }" +
      ".cmp .cmp-lx { fill: none; stroke: var(--muted); stroke-width: 2; stroke-dasharray: 1 4; stroke-linecap: round; } .cmp .cmp-sw.cmp-lx { border-color: var(--muted); border-top-style: dotted; } .cmp .cmp-dotx { fill: var(--muted); }" +
      ".cmp .cmp-t .b-star { display: block; font-size: 12px; font-weight: 700; color: var(--accent); }";
    document.head.appendChild(st);
  }
  var C = { picks: [], q: "", period: "6M", hist: {}, card: {}, idx: { p: "idle", d: null }, repere: false, mode: "titres", pfPicks: null, pf: {}, pfh: {} };

  function periodes() { return C.periodes || PERIODS; }
  function cache() { return !!(NEXT.v2 && NEXT.v2.masque()); }
  function argent(v) { return cache() ? NEXT.v2.F(v) : F(v); }

  function data() { return NEXT.state.data || {}; }
  function quotes() { var m = data().market; return (m && Array.isArray(m.quotes) && m.quotes) || []; }
  function quote(t) { var q = quotes(); for (var i = 0; i < q.length; i++) if (q[i].ticker === t) return q[i]; return null; }
  function name(t) { var q = quote(t); return q && q.name ? q.name : t; }
  function open() { return data().fiche === true; }
  function fold(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function slot(m, t) { return m[t] || (m[t] = { p: "idle", d: null }); }
  function load(m, t, route, payload) {
    var s = slot(m, t); if (s.p !== "idle") return; s.p = "loading";
    window.stoneAppels.appeler(route, payload).then(function (r) { s.d = r; s.p = r && r.ok === true ? "ready" : "none"; NEXT.refresh(); }, function () { s.p = "error"; NEXT.refresh(); });
  }
  function ensure() { if (C.mode === "titres" && C.picks.length >= MIN) loadIdx(); C.picks.forEach(function (t) { load(C.hist, t, "marche.historique", { ticker: t }); if (open()) load(C.card, t, "titre.comptes", { ticker: t, part: "base" }); }); }
  function series(t) { var d = slot(C.hist, t).d; return d && d.ok === true && Array.isArray(d.points) ? d.points.filter(function (p) { return p && p.d && p.c > 0; }) : []; }

  function windowOf() { return winOf(C.picks, series, function (t) { return t; }); }
  function winOf(keys, get, lab) {
    var all = keys.map(get); if (all.some(function (s) { return s.length < 2; })) return null;
    var start = "", end = "9999-12-31";
    all.forEach(function (s) { if (s[0].d > start) start = s[0].d; if (s[s.length - 1].d < end) end = s[s.length - 1].d; });
    var common = start, per = periodes().filter(function (p) { return p[0] === C.period; })[0], longest = all.reduce(function (a, s) { return s.length > a.length ? s : a; }, all[0]);
    var depart = function (mois) { var i = NEXT.departMois(longest, end, mois); return i >= 0 ? longest[i].d : ""; };
    if (per && per[1] > 0) { var cut = depart(per[1]); if (cut > start) start = cut; }
    if (!(start < end)) return { empty: true, start: start, end: end };
    var lines = all.map(function (s) {
      var before = s.filter(function (p) { return p.d <= start; }), bp = before[before.length - 1]; if (!bp) return null;
      var pts = [{ d: start, c: bp.c, from: bp.d }].concat(s.filter(function (p) { return p.d > start && p.d <= end; })); if (pts.length < 2) return null;
      var b = bp.c; return { from: bp.d, pts: pts.map(function (p) { return { d: p.d, v: p.c / b * 100 }; }), pct: (pts[pts.length - 1].c / b - 1) * 100 };
    });
    if (lines.some(function (l) { return !l; })) return { empty: true, start: start, end: end };
    var coupes = {}; periodes().forEach(function (p) { coupes[p[0]] = p[1] > 0 ? depart(p[1]) : null; });
    var courts = []; all.forEach(function (s2, i) { if (s2[0].d === common && keys[i]) courts.push(lab(keys[i])); });
    return { start: start, end: end, lines: lines, common: common, coupes: coupes, courts: courts, keys: keys, labels: keys.map(lab), pf: get !== series };
  }
  function baseNote(w) {
    var late = [], pf = w.pf === true;
    w.lines.forEach(function (l, i) { if (w.keys[i] !== "BRVMC" && l.from < w.start) late.push(w.labels[i] + " (" + (pf ? "valeur" : "cours") + " du " + frDate(l.from) + ")"); });
    return "Base 100 le " + frDate(w.start) + ", même date pour les " + w.keys.filter(function (k) { return k !== "BRVMC"; }).length + (pf ? " portefeuilles." : " titres.") + (late.length ? (pf ? " Faute de valeur ce jour-là, la base de " : " Faute de cours ce jour-là, la base de ") + late.map(esc).join(", ") + (pf ? " est la dernière valeur connue avant." : " est le dernier cours connu avant.") : "");
  }

  function ci(w, i) { return w.keys[i] === "BRVMC" ? "x" : i; }
  function bornes(w) {
    var all = []; w.lines.forEach(function (l) { l.pts.forEach(function (p) { all.push(p.v); }); });
    var T = NEXT.motsGraphe();
    return '<p class="note" data-k="cmp-bornes">' + T.bornes.replace("{haut}", sPct(Math.max.apply(null, all) - 100, 1)).replace("{bas}", sPct(Math.min.apply(null, all) - 100, 1)) + '</p>';
  }
  function chart(w) {
    var W = 320, H = 170, pl = 6, pr = 6, pt = 12, xb = 20, all = [], d0 = Date.parse(w.start + "T12:00:00Z"), d1 = Date.parse(w.end + "T12:00:00Z");
    w.lines.forEach(function (l) { l.pts.forEach(function (p) { all.push(p.v); }); });
    var mn = Math.min.apply(null, all.concat([100])), mx = Math.max.apply(null, all.concat([100])), pad = (mx - mn) * 0.08 || 1; mn -= pad; mx += pad;
    function XX(d) { return pl + (W - pl - pr) * ((Date.parse(d + "T12:00:00Z") - d0) / (d1 - d0)); } function Y(v) { return pt + (H - pt - xb) * (1 - (v - mn) / (mx - mn)); }
    var du = {}; w.lines.forEach(function (l) { l.pts.forEach(function (p) { du[p.d] = 1; }); }); CG.geo = { keys: w.keys, labels: w.labels, W: W, bot: H - xb, pl: pl, pr: pr, d0: d0, d1: d1, dates: Object.keys(du).sort(), X: XX, Y: Y, lines: w.lines };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Évolution comparée en base 100 du ' + frDate(w.start) + ' au ' + frDate(w.end) + '">';
    s += '<line class="grid" data-k="ligne-100" x1="0" x2="' + W + '" y1="' + Y(100).toFixed(1) + '" y2="' + Y(100).toFixed(1) + '"/>';
    w.lines.forEach(function (l, i) { var d = ""; l.pts.forEach(function (p, j) { d += (j ? "L" : "M") + XX(p.d).toFixed(1) + "," + Y(p.v).toFixed(1); }); s += '<path class="cmp-l cmp-l' + ci(w, i) + '" data-k="courbe-' + esc(w.keys[i]) + '" d="' + d + '"/>'; });
    s += '<g class="curs" data-k="repere" aria-hidden="true"><line class="cur" x1="0" x2="0" y1="' + pt + '" y2="' + (H - xb) + '"/>' + w.lines.map(function (l, i) { return '<circle class="cmp-dot cmp-dot' + ci(w, i) + '" data-i="' + i + '" r="4" cx="0" cy="0"/>'; }).join("") + '</g>';
    s += '</svg><span class="cmp-b100" data-k="repere-100">Base 100</span><div class="cmp-dates"><span class="xlab" data-k="date-debut">' + frDate(w.start) + '</span><span class="xlab" data-k="date-fin">' + frDate(w.end) + '</span></div>';
    return s;
  }

  function pc(v) { return v == null || !isFinite(Number(v)) ? ABS : df(num(v) * 100, 1) + NB + "%"; }
  function anneeOf(t, key) { var c = slot(C.card, t).d, p = c && c.ok === true && c.card && c.card.comparaison && c.card.comparaison[key]; return (p && p.annee) || ""; }
  function sousAnnee(t, key) { var a = anneeOf(t, key); return a ? ' <span class="cmp-sub">' + esc(a) + '</span>' : ""; }
  function anciens(cle) { return C.picks.filter(function (t) { return anneeOf(t, cle(t)); }).map(function (t) { return ' <small class="muted">' + esc(t + " : " + anneeOf(t, cle(t))) + '</small>'; }).join(""); }
  function cmpOf(t, key) { var c = slot(C.card, t).d; return c && c.ok === true && c.card && c.card.comparaison && c.card.comparaison[key] ? c.card.comparaison[key].valeur : null; }
  function cardOf(t) { var c = slot(C.card, t).d; return c && c.ok === true && c.card ? c.card : null; }
  function rendTexte(t) {
    var k = cardOf(t), tx = k && typeof k.rendementTexte === "string" ? k.rendementTexte : "";
    if (tx && tx !== ABS) return tx;
    var v = cmpOf(t, "rendement"); return v == null || !isFinite(Number(v)) ? "" : df(num(v) * 100, 1) + NB + "% net";
  }
  function payTexte(t) { var k = cardOf(t); return k && typeof k.payoutTexte === "string" && k.payoutTexte !== ABS ? k.payoutTexte : ""; }
  function payRaison(t) { var k = cardOf(t); return (k && typeof k.payoutRaison === "string" && k.payoutRaison) || ""; }
  function raisonDe(t, cle) { var k = cardOf(t), r = k && k.raisonsCourtes; return (r && typeof r[cle] === "string" && r[cle]) || ""; }
  function parts(tx) { return tx.split(" \u00b7 ").map(function (x) { return '<span class="nw">' + esc(x.replace(/ /g, NB)) + '</span>'; }).join(" \u00b7 "); }
  function bankOf(t) { var c = slot(C.card, t).d; return !!(c && c.card && c.card.typeComptes === "BANQUE"); }
  function dayPct(q) { var v = q && q.variationPct; return v !== null && v !== undefined && v !== "" && isFinite(Number(v)) ? Number(v) : null; }
  function traded(t) {
    var q = quote(t); if (!q || !(num(q.volume) > 0) || !(num(q.close) > 0)) return ABS;
    var h = series(t), p = h.length ? h[h.length - 1] : null;
    if (p && p.d === String(q.date || "").slice(0, 10) && num(p.t) > 0) return F(num(p.t));
    return "≈" + NB + F(num(q.volume) * num(q.close));
  }

  function coursNote() {
    var jours = {}, replis = [], sans = [], motifs = [], pers = [];
    C.picks.forEach(function (t) {
      var d = slot(C.card, t).d, card = d && d.ok === true ? d.card : null; if (!card || !card.cours) return;
      if (card.cours.source === "SEANCE") { if (card.cours.date) (jours[card.cours.date] = jours[card.cours.date] || []).push(t); }
      else (card.cours.source === "EXPORT" ? replis : sans).push(t);
      if (card.rendementMotif) motifs.push(t + " : " + NEXT.clean(card.rendementMotif));
      var per = cmpOf(t, "per"); if ((per == null || !isFinite(Number(per))) && card.perRaison && card.cours.source !== "AUCUN") pers.push(t + " : " + NEXT.clean(card.perRaison));
    });
    var dates = Object.keys(jours).sort(), dit = [];
    if (dates.length === 1) dit.push("Rendement et PER au cours de la séance du " + frDate(dates[0]) + (jours[dates[0]].length < C.picks.length ? " pour " + jours[dates[0]].join(", ") : "") + ".");
    else dates.forEach(function (d) { dit.push("Rendement et PER de " + jours[d].join(", ") + " au cours du " + frDate(d) + "."); });
    if (replis.length) dit.push("Faute de cotation, cours inscrit dans l’export des comptes pour " + replis.join(", ") + ".");
    if (sans.length) dit.push("Cours inconnu pour " + sans.join(", ") + " : ni rendement ni PER.");
    return (dit.length ? '<p class="note" data-k="cours-ratios">' + esc(dit.join(" ")) + '</p>' : "") + motifs.map(function (m) { return '<p class="note" data-k="motif-rendement">' + esc(m) + '</p>'; }).join("") + pers.map(function (m) { return '<p class="note" data-k="motif-per">' + esc(m) + '</p>'; }).join("");
  }

  function table(w) {
    var rows = [
      ["Cours", "cours", function (t) { var q = quote(t); return q && num(q.close) > 0 ? F(q.close) : ABS; }],
      ["Séance", "seance", function (t) { var p = dayPct(quote(t)); return p == null ? ABS : chg(p, sPct(p, 2)); }],
      ["Évolution sur la période", "evolution", function (t, i) { return w && w.lines ? chg(w.lines[i].pct, sPct(w.lines[i].pct, 1)) : ABS; }],
      ["Valeur échangée à la séance", "echange", function (t) { return traded(t); }]
    ];
    if (open()) rows.push(
      ["Rendement du dividende", "rendement", function (t) { var x = rendTexte(t); return x ? parts(x) : ABS; }],
      ["Part du résultat distribuée, brut", "payout", function (t) { var x = payTexte(t); return x ? '<span class="nw">' + esc(x.replace(/ /g, NB)) + '</span>' : esc(payRaison(t)) || ABS; }],
      ["PER", "per", function (t) { var v = cmpOf(t, "per"); return v == null || !isFinite(Number(v)) ? ABS : df(num(v), 1) + NB + "ans" + sousAnnee(t, "per"); }],
      ["ROE", "roe", function (t) { var b = bankOf(t); return pc(cmpOf(t, b ? "roa" : "roe")) + (b ? ' <span class="cmp-sub">ROA (banque)</span>' : "") + sousAnnee(t, b ? "roa" : "roe"); }],
      ["Croissance du résultat", "croissance", function (t) { return pc(cmpOf(t, "croissanceRN")) + sousAnnee(t, "croissanceRN"); }]);
    return '<p class="note cmp-hint" data-k="defile" hidden>' + esc(CFG.defile) + '</p>' + '<div class="cmp-wrap"><table class="cmp-t" data-k="tableau"><thead><tr><th scope="col"><span class="sr">Indicateur</span></th>' + C.picks.map(function (t, i) { return '<th scope="col" class="cmp-h' + i + '"><b>' + esc(t) + '</b><span class="cmp-sub cmp-nom" title="' + esc(name(t)) + '">' + (name(t) !== t ? esc(name(t)) : "") + '</span>' + detenu(t) + '</th>'; }).join("") + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr data-k="l-' + r[1] + '"><th scope="row">' + r[0] + '</th>' + C.picks.map(function (t, i) { return '<td class="num">' + r[2](t, i) + '</td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table></div>' +
      (open() ? coursNote() : "") +
      (open() ? "" : '<p class="note" data-k="comptes-fermes">Les comptes des sociétés (rendement, PER, ROE, croissance) ne sont pas ouverts à ce compte : seuls les cours sont comparés.</p>');
  }

  function bars(w) {
    var rows = [
      ["Évolution sur la période", w && w.lines ? C.picks.map(function (t, i) { return w.lines[i].pct; }) : null, 1, function (v) { return sPct(v, 1); }],
      ["Séance", C.picks.map(function (t) { return dayPct(quote(t)); }), 1, function (v) { return sPct(v, 2); }]
    ];
    if (open()) rows.push(
      ["Rendement net du dividende", C.picks.map(function (t) { var v = cmpOf(t, "rendement"); return v == null || !isFinite(Number(v)) ? null : num(v) * 100; }), 1, function (v) { return df(v, 1) + NB + "%"; }],
      ["PER (années de bénéfice)" + anciens(function () { return "per"; }), C.picks.map(function (t) { var v = cmpOf(t, "per"); return v == null || !isFinite(Number(v)) || num(v) <= 0 ? null : num(v); }), -1, function (v) { return df(v, 1) + NB + "ans"; }],
      ["ROE (ROA pour une banque)" + anciens(function (t) { return bankOf(t) ? "roa" : "roe"; }), C.picks.map(function (t) { var v = cmpOf(t, bankOf(t) ? "roa" : "roe"); return v == null || !isFinite(Number(v)) ? null : num(v) * 100; }), 1, function (v) { return df(v, 1) + NB + "%"; }],
      ["Croissance du résultat" + anciens(function () { return "croissanceRN"; }), C.picks.map(function (t) { var v = cmpOf(t, "croissanceRN"); return v == null || !isFinite(Number(v)) ? null : num(v) * 100; }), 1, function (v) { return sPct(v, 1); }]);
    var out = rows.map(function (r, k) {
      var vals = r[1]; if (!vals) return "";
      var ok = vals.filter(function (v) { return v != null && isFinite(Number(v)); }); if (ok.length < 2) return "";
      var big = Math.max.apply(null, ok.map(Math.abs)) || 1, best = r[2] > 0 ? Math.max.apply(null, ok) : Math.min.apply(null, ok);
      var tied = ok.filter(function (v) { return v === best; }).length > 1;
      return '<div class="bar-l" data-k="barres-' + k + '"><h3>' + r[0] + '</h3>' + C.picks.map(function (t, i) {
        var v = vals[i]; if (v == null || !isFinite(Number(v))) return '<div class="b-row"><span class="b-t">' + esc(t) + '</span><span class="b-track"></span><span class="b-v muted">' + ABS + '</span></div>';
        var isBest = !tied && v === best;
        return '<div class="b-row' + (isBest ? " best" : "") + '"' + (isBest ? ' data-k="meilleur"' : "") + '><span class="b-t">' + esc(t) + '</span><span class="b-track"><span class="b-fill' + (v < 0 ? " neg" : "") + '" style="width:' + Math.max(2, Math.abs(v) / big * 100).toFixed(1) + '%"></span></span><span class="b-v num">' + (isBest ? '<span class="b-star">en tête </span>' : "") + r[3](v) + '</span></div>';
      }).join("") + '</div>';
    }).join("");
    if (!out) return "";
    return '<section class="card cmp-bars" aria-labelledby="cBarres"><h2 id="cBarres">En un coup d’œil</h2>' + out + '<p class="note">« En tête » désigne la valeur la plus haute de la ligne, la plus basse pour le PER. Le détail chiffré est dans le tableau.</p></section>';
  }

  function enBrefTitres(w) {
    var ph = [], ev = w && w.lines ? C.picks.map(function (t, i) { return { t: t, p: w.lines[i].pct }; }).sort(function (a, b) { return b.p - a.p; }) : null;
    if (ev && ev.length > 1 && ev[0].p !== ev[ev.length - 1].p) ph.push('<p class="note" data-k="synthese">Sur la période, ' + esc(ev[0].t) + ' progresse le plus (' + sPct(ev[0].p, 1) + '), ' + esc(ev[ev.length - 1].t) + ' le moins (' + sPct(ev[ev.length - 1].p, 1) + ').</p>');
    var rd = open() ? C.picks.map(function (t) { var v = cmpOf(t, "rendement"); return { t: t, v: v == null || !isFinite(Number(v)) ? null : num(v) * 100 }; }).filter(function (x) { return x.v != null; }).sort(function (a, b) { return b.v - a.v; }) : [];
    if (rd.length > 1 && rd[0].v !== rd[rd.length - 1].v) ph.push('<p class="note" data-k="bref-rendement">' + esc(rd[0].t) + ' a le rendement net du dividende le plus haut (' + df(rd[0].v, 1) + NB + '%), ' + esc(rd[rd.length - 1].t) + ' le plus bas (' + df(rd[rd.length - 1].v, 1) + NB + '%).</p>');
    else { var sd = C.picks.map(function (t) { return { t: t, v: dayPct(quote(t)) }; }).filter(function (x) { return x.v != null; }).sort(function (a, b) { return b.v - a.v; });
      if (sd.length > 1 && sd[0].v !== sd[sd.length - 1].v) ph.push('<p class="note" data-k="bref-seance">À la dernière séance, ' + esc(sd[0].t) + ' est le plus haut (' + sPct(sd[0].v, 2) + '), ' + esc(sd[sd.length - 1].t) + ' le plus bas (' + sPct(sd[sd.length - 1].v, 2) + ').</p>'); }
    return ph.length ? '<section class="card" aria-labelledby="cBrefT"><h2 id="cBrefT">En bref</h2><div data-k="titres-enbref">' + ph.join("") + '</div></section>' : "";
  }
  function dansPf(t) { return !NEXT.state.reader && (((data().portfolio || {}).positions) || []).some(function (x) { return x && x.ticker === t && num(x.quantity) > 0; }); }
  function detenu(t) { return dansPf(t) ? ' <small class="cmp-sub" data-k="dans-portefeuille">dans ton portefeuille</small>' : ""; }
  function loadIdx() {
    if (C.idx.p !== "idle") return; C.idx.p = "loading";
    NEXT.indices().then(function (r) { var l = r && r.ok === true && Array.isArray(r.indices) ? r.indices : []; C.idx.d = l.filter(function (x) { return x && !x.estimated && /composite/i.test(String(x.label || "") + " " + String(x.symbol || "")) && x.points && x.points.length > 1; })[0] || null; C.idx.p = "ready"; NEXT.refresh(); }, function () { C.idx.p = "error"; NEXT.refresh(); });
  }
  function avecRepere(w) {
    var sr = C.idx.d; if (!C.repere || !sr || !w || w.empty) return w;
    var pts = sr.points.filter(function (p) { return p && p.d && p.v > 0; }).sort(function (a, b) { return a.d < b.d ? -1 : 1; }), b = null;
    pts.forEach(function (p) { if (p.d <= w.start) b = p; }); if (!b || (Date.parse(w.start + "T12:00:00Z") - Date.parse(b.d + "T12:00:00Z")) / 86400000 > 7) return w;
    var tail = pts.filter(function (p) { return p.d > w.start && p.d <= w.end; }); if (!tail.length) return w;
    var line = { from: b.d, pts: [{ d: w.start, v: 100 }].concat(tail.map(function (p) { return { d: p.d, v: p.v / b.v * 100 }; })) }; line.pct = line.pts[line.pts.length - 1].v - 100;
    return Object.assign({}, w, { lines: w.lines.concat([line]), keys: w.keys.concat(["BRVMC"]), labels: w.labels.concat(["BRVM Composite"]) });
  }
  function repereBouton() {
    if (C.idx.p !== "ready") return "";
    if (!C.idx.d) return '<p class="note" data-k="repere-indispo">Le repère BRVM Composite n’est pas disponible pour l’instant.</p>';
    return '<div class="chips" style="margin:0 0 8px"><button type="button" class="chip' + (C.repere ? " on" : "") + '" data-cmp-repere aria-pressed="' + (C.repere ? "true" : "false") + '" data-k="repere-bouton"><span class="chip-coche" aria-hidden="true">' + (C.repere ? "✓" : "+") + ' </span>Repère BRVM Composite</button></div>';
  }

  function dejaMsg(q) {
    var deja = C.picks.filter(function (t) { return fold(t + " " + name(t)).indexOf(q) >= 0; });
    return deja.length ? esc(deja.join(", ")) + (deja.length > 1 ? " sont déjà dans la comparaison." : " est déjà dans la comparaison.") : "Aucun titre ne correspond.";
  }
  function picker() {
    var chosen = C.picks.length, full = chosen >= MAX, q = fold(C.q).trim(), list = quotes().filter(function (x) { return x && x.ticker && C.picks.indexOf(x.ticker) < 0 && (!q || fold(x.ticker + " " + x.name).indexOf(q) >= 0); }).slice(0, 8);
    return '<div class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="cq" type="search" inputmode="search" autocomplete="off" placeholder="Ajouter un titre" aria-label="Ajouter un titre à comparer" value="' + esc(C.q) + '"' + (full ? " disabled" : "") + '></div>' +
      (full ? '<p class="note" data-k="plein">' + MAX + ' titres au plus : retire-en un pour en ajouter un autre.</p>' : '<div class="cmp-add" data-k="ajout">' + (!list.length && q ? '<p class="note" data-k="aucun">' + dejaMsg(q) + '</p>' : "") + list.map(function (x) { return '<button type="button" class="btn" data-cmp-add="' + esc(x.ticker) + '"><b class="cmp-tk">' + esc(x.ticker) + '</b> <span class="muted">' + esc(x.name || "") + '</span></button>'; }).join("") + '</div>');
  }

  function pfRows() { var d = data(), l = Array.isArray(d.portfolios) ? d.portfolios : []; return l.filter(function (p) { return p && p.portfolioId && String(p.portfolioId) !== "ALL" && String(p.status || "ACTIVE") === "ACTIVE"; }); }
  function canPf() { return !NEXT.state.reader && pfRows().length >= 2; }
  function pfIds() {
    var ids = pfRows().map(function (p) { return String(p.portfolioId); });
    if (!C.pfPicks) C.pfPicks = ids.slice(0, MAX);
    C.pfPicks = C.pfPicks.filter(function (id) { return ids.indexOf(id) >= 0; });
    return C.pfPicks;
  }
  function apart(id) { var r = pfRows().filter(function (p) { return String(p.portfolioId) === id; })[0]; return r && r.horsTotaux === true ? ' <small class="cmp-sub" data-k="a-part">à part, hors de tes totaux</small>' : ""; }
  var NOMS = {};
  function nomPf(n) { var k = fold(String(n || "")).trim(); return NOMS[k] || String(n || ""); }
  NEXT.nomPf = nomPf;
  function pfName(id) { var rows = pfRows(), r = rows.filter(function (p) { return String(p.portfolioId) === id; })[0], k = 0; rows.forEach(function (p, i) { if (String(p.portfolioId) === id) k = i + 1; }); return nomPf(r && r.name ? r.name : "Portefeuille " + (k || "")).trim(); }
  function pfLoad(id) {
    var s = slot(C.pf, id); if (s.p !== "idle") return; s.p = "loading";
    window.stoneAppels.appeler("portefeuille.lire", { portfolioId: id }).then(function (r) {
      var ok = r && r.ok === true && String(r.portfolioId || "") === id && r.portfolio && String(r.portfolio.portfolioId || "") === id && String(r.ownerId || "") === String(data().ownerId || "");
      s.d = ok ? r.portfolio : null; s.p = ok ? "ready" : "none"; NEXT.refresh();
    }, function () { s.p = "error"; NEXT.refresh(); });
  }
  function pfHistLoad(id) {
    var s = slot(C.pfh, id); if (s.p !== "idle") return; s.p = "loading";
    window.stoneAppels.appeler("portefeuille.historique", { portfolioId: id }).then(function (r) {
      var ok = r && r.ok === true && String(r.portfolioId || "") === id && String(r.ownerId || "") === String(data().ownerId || "") && r.curve && Array.isArray(r.curve.points);
      s.d = ok ? r.curve.points : null; s.p = ok ? "ready" : "none"; NEXT.refresh();
    }, function () { s.p = "error"; NEXT.refresh(); });
  }
  function ensurePf() { if (C.mode === "pf" && canPf()) pfIds().forEach(function (id) { pfLoad(id); pfHistLoad(id); }); }
  function pfTwr(id) {
    var h = slot(C.pfh, id).d; if (!h || typeof NEXT.periodModel !== "function") return null;
    var m = NEXT.periodModel(h.filter(function (x) { return x && x.totalValueXOF != null; }), "debut");
    return m && !m.unmeasurable && m.pct != null && isFinite(Number(m.pct)) ? Number(m.pct) : null;
  }
  function pfStat(id, k) { var p = slot(C.pf, id).d; return p && p.stats ? p.stats[k] : null; }
  function pfMoney(v) { return v == null || v === "" || !isFinite(Number(v)) ? ABS : argent(num(v)); }
  function pfPoids(id) {
    var p = slot(C.pf, id).d, tv = p ? num(p.totalValueXOF) : 0; if (!(tv > 0) || pfStat(id, "valuationComplete") === false) return null;
    return { pos: pfPositions(id).map(function (x) { return { t: x.ticker, w: num(x.valueXOF) / tv * 100 }; }).sort(function (a, b) { return b.w - a.w; }), cash: num(p.cashXOF) / tv * 100 };
  }
  function secteurOk(ids) { return ids.every(function (id) { var p = slot(C.pf, id).d; return p && p.sectorCoverageComplete === true && Array.isArray(p.allocation); }); }
  function secteurTop(id) {
    var p = slot(C.pf, id).d, m = {}, best = null; if (!p || !Array.isArray(p.allocation) || pfStat(id, "valuationComplete") === false) return null;
    p.allocation.forEach(function (a) { if (a && a.ticker !== "CASH" && a.sector && a.sector !== "CASH") { var k = a.sectorLabel || a.sector; m[k] = (m[k] || 0) + num(a.weightPct); } });
    Object.keys(m).forEach(function (k) { if (!best || m[k] > best.w) best = { k: k, w: m[k] }; });
    return best;
  }
  function divPct(id) { var d = pfStat(id, "dividendsXOF"), v = pfStat(id, "netContributionsXOF"); return d != null && isFinite(Number(d)) && num(v) > 0 ? num(d) / num(v) * 100 : null; }
  function enBref(ids) {
    var faits = [], tw = ids.map(function (id) { return { id: id, v: pfStat(id, "valuationComplete") !== false ? pfTwr(id) : null }; }).filter(function (x) { return x.v != null; }).sort(function (a, b) { return b.v - a.v; });
    if (tw.length >= 2 && tw[0].v !== tw[tw.length - 1].v) faits.push("Depuis le début, le rendement va de " + sPct(tw[tw.length - 1].v, 1) + " (" + esc(pfName(tw[tw.length - 1].id)) + ") à " + sPct(tw[0].v, 1) + " (" + esc(pfName(tw[0].id)) + "), versements neutralisés.");
    var gr = ids.map(function (id) { var w = pfPoids(id); return w && w.pos.length ? { id: id, t: w.pos[0].t, w: w.pos[0].w } : null; }).filter(Boolean).sort(function (a, b) { return b.w - a.w; });
    if (gr.length >= 2) faits.push("La plus grosse ligne pèse de " + df(gr[gr.length - 1].w, 1) + NB + "% (" + esc(pfName(gr[gr.length - 1].id)) + ", " + esc(gr[gr.length - 1].t) + ") à " + df(gr[0].w, 1) + NB + "% (" + esc(pfName(gr[0].id)) + ", " + esc(gr[0].t) + ") de la valeur.");
    var nc = communs(ids).filter(function (r) { return r.held.length >= 2; }).length;
    if (nc > 0) faits.push(nc + (nc > 1 ? " titres sont détenus" : " titre est détenu") + " dans au moins 2 de ces portefeuilles.");
    if (faits.length < 2) return "";
    return '<section class="card" aria-labelledby="cBref"><h2 id="cBref">En bref</h2><ul class="note" data-k="pf-enbref" style="margin:6px 0 0;padding-left:18px">' + faits.slice(0, 3).map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul></section>";
  }
  function pfTable(ids) {
    function complete(id) { return pfStat(id, "valuationComplete") !== false; }
    var twrV = ids.map(function (id) { return complete(id) ? pfTwr(id) : null; });
    var gainV = ids.map(function (id) { var v = pfStat(id, "totalReturnPct"); return complete(id) && v != null && isFinite(Number(v)) ? num(v) : null; });
    var divV = ids.map(divPct);
    function tete(vals, id) {
      var i = ids.indexOf(id), ok = vals.filter(function (v) { return v != null; }); if (ok.length < 2 || vals[i] == null) return "";
      var m = Math.max.apply(null, ok); if (ok.filter(function (v) { return v === m; }).length > 1) return "";
      return vals[i] === m ? ' <span class="b-star" data-k="en-tete">en tête</span>' : "";
    }
    var rows = [
      ["Valeur totale", "valeur", function (id) { var p = slot(C.pf, id).d; return complete(id) && p ? pfMoney(p.totalValueXOF) : ABS; }],
      ["Versé net", "verse", function (id) { return pfMoney(pfStat(id, "netContributionsXOF")); }],
      ["Gain sur le versé", "gain", function (id) { var g = pfStat(id, "totalReturnXOF"), pcv = pfStat(id, "totalReturnPct"); if (!complete(id) || g == null || !isFinite(Number(g))) return ABS; return chg(num(g), cache() ? argent(g) : sF(g)) + (pcv != null && isFinite(Number(pcv)) ? " (" + sPct(num(pcv), 1) + ")" : "") + tete(gainV, id); }],
      ['<span title="Le rendement tient compte de la date de chaque versement et retrait : un versement tardif pèse moins qu\u2019un versement ancien.">Rendement, selon la date des versements</span>', "twr", function (id) { var v = complete(id) ? pfTwr(id) : null; return v == null ? ABS : chg(v, sPct(v, 1)) + tete(twrV, id); }],
      ["Dividendes reçus", "dividendes", function (id) { return pfMoney(pfStat(id, "dividendsXOF")); }],
      ["Dividendes reçus en % du versé", "divpct", function (id) { var v = divPct(id); return v == null ? ABS : df(v, 1) + NB + "%" + tete(divV, id); }],
      ["Frais payés", "frais", function (id) { var f = pfStat(id, "feesXOF"), p = slot(C.pf, id).d, v = p && complete(id) ? num(p.totalValueXOF) : 0; return pfMoney(f) + (f != null && isFinite(Number(f)) && v > 0 ? " <span class=\"cmp-sub\" data-k=\"frais-pct\">(" + df(num(f) / v * 100, 1) + NB + "% de la valeur)</span>" : ""); }],
      ["Liquidités", "liquidites", function (id) { var p = slot(C.pf, id).d; return p ? pfMoney(p.cashXOF) : ABS; }],
      ["Lignes en portefeuille", "lignes", function (id) { var n = pfStat(id, "positionCount"); return n == null ? ABS : String(n); }],
      ["Plus grosse ligne", "grosse", function (id) { var w = pfPoids(id); return w && w.pos.length ? esc(w.pos[0].t) + '<span class="cmp-sub" data-k="poids">' + df(w.pos[0].w, 1) + NB + "% de la valeur</span>" : ABS; }],
      ["Trois premières lignes", "trois", function (id) { var w = pfPoids(id); return w && w.pos.length ? df(w.pos.slice(0, 3).reduce(function (a, x) { return a + x.w; }, 0), 1) + NB + "%" : ABS; }],
      ["Part de liquidités", "liqpart", function (id) { var w = pfPoids(id); return w ? df(w.cash, 1) + NB + "%" : ABS; }]
    ];
    if (secteurOk(ids)) rows.push(["Secteur le plus lourd", "secteur", function (id) { var b = secteurTop(id); return b ? esc(b.k) + '<span class="cmp-sub" data-k="poids">' + df(b.w, 1) + NB + "% de la valeur</span>" : ABS; }]);
    return '<p class="note cmp-hint" data-k="defile" hidden>' + esc(CFG.defile) + '</p>' + '<div class="cmp-wrap"><table class="cmp-t" data-k="pf-tableau"><thead><tr><th scope="col"><span class="sr">Indicateur</span></th>' + ids.map(function (id) { return '<th scope="col" class="cmp-h" data-k="pf-col-' + esc(id) + '">' + esc(pfName(id)) + apart(id) + '</th>'; }).join("") + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr data-k="pf-l-' + r[1] + '"><th scope="row">' + r[0] + '</th>' + ids.map(function (id) { return '<td class="num">' + r[2](id) + '</td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table></div>';
  }
  function pfSeries(id) {
    var h = slot(C.pfh, id).d; if (!h) return [];
    var pts = h.filter(function (x) { return x && x.date && x.totalValueXOF != null; }).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }), niveaux = NEXT.niveauxRendement(pts);
    return pts.map(function (p, i) { return { d: p.date, c: niveaux[i] === null ? 1 : niveaux[i] }; }).filter(function (x) { return x.c > 0 && isFinite(x.c); });
  }
  function pfPhrase(w) {
    var per = periodes().filter(function (p) { return p[0] === C.period; })[0], plein = !!per && per[1] > 0 && w.coupes && w.coupes[per[0]] != null && w.coupes[per[0]] >= w.common;
    var parts = w.lines.map(function (l, i) { return esc(w.labels[i]) + (i === 0 ? " a fait " : " ") + sPct(l.pct, 1); });
    var dit = parts.length > 1 ? parts.slice(0, -1).join(", ") + " et " + parts[parts.length - 1] : parts[0];
    return '<p class="note" data-k="pf-phrase">' + (plein ? "Sur " + per[2] + " (depuis le " + frDate(w.start) + ")" : "Depuis le " + frDate(w.start)) + ", " + dit + " (versements neutralisés).</p>";
  }
  function pfCourbe(ids) {
    var ok = ids.filter(function (id) { return pfStat(id, "valuationComplete") !== false && pfSeries(id).length >= 2; }), out = ids.filter(function (id) { return ok.indexOf(id) < 0; });
    var sk = out.length ? '<p class="note" data-k="pf-courbe-exclus">' + out.map(function (id) { return esc(pfName(id)); }).join(", ") + (out.length > 1 ? " ne sont pas tracés" : " n’est pas tracé") + " : valorisation incomplète ou historique trop court.</p>" : "";
    if (ok.length < MIN) return '<section class="card" aria-labelledby="cPfC"><h2 id="cPfC">Évolution en base 100</h2><p class="note" data-k="pf-courbe-indispo">La courbe demande au moins ' + MIN + ' portefeuilles dont la valorisation est complète.</p>' + sk + '</section>';
    var w = winOf(ok, pfSeries, pfName); C.wPf = w && !w.empty ? w : null;
    if (!w || w.empty) return '<section class="card" aria-labelledby="cPfC"><h2 id="cPfC">Évolution en base 100</h2><p class="note" data-k="pf-sans-commun">Ces portefeuilles n’ont pas de période commune assez longue pour une courbe.</p>' + sk + '</section>';
    return courbeCard(w).replace("</section>", sk + "</section>");
  }
  var SEUIL_ECART_PRU = 10;
  function discret() { return !!(NEXT.state && NEXT.state.privacy === true); }
  function pfPositions(id) { var p = slot(C.pf, id).d; return p && Array.isArray(p.positions) ? p.positions.filter(function (x) { return x && x.ticker && num(x.quantity) > 0; }) : []; }
  function pfCout(x) { var c = num(x.costXOF); return c > 0 ? c : num(x.averageCostXOF) * num(x.quantity); }
  function communs(ids) {
    var by = {};
    ids.forEach(function (id) { pfPositions(id).forEach(function (x) { (by[x.ticker] = by[x.ticker] || {})[id] = x; }); });
    return Object.keys(by).map(function (t) {
      var held = ids.filter(function (id) { return by[t][id]; }), q = 0, c = 0;
      held.forEach(function (id) { q += num(by[t][id].quantity); c += pfCout(by[t][id]); });
      var div = held.some(function (id) { return by[t][id].divisionAPrendre; });
      return { t: t, by: by[t], held: held, q: div ? null : q, pru: !div && q > 0 && c > 0 ? c / q : null, division: div };
    }).sort(function (a, b) { return b.held.length - a.held.length || (a.t < b.t ? -1 : 1); });
  }
  function ecartsPru(rows) {
    var out = [];
    rows.forEach(function (r) {
      if (r.division) { out.push(r.t + " : une division est à prendre en compte dans un de ces portefeuilles."); return; }
      var l = r.held.map(function (id) { return { id: id, pru: num(r.by[id].averageCostXOF) }; }).filter(function (x) { return x.pru > 0; }).sort(function (a, b) { return a.pru - b.pru; });
      if (l.length < 2) return; var lo = l[0], hi = l[l.length - 1], g = (hi.pru / lo.pru - 1) * 100;
      if (g > SEUIL_ECART_PRU) out.push(r.t + " : le prix de revient de " + pfName(hi.id) + " est " + df(g, 0) + NB + "% au-dessus de celui de " + pfName(lo.id) + ".");
    });
    return out;
  }
  function communsCard(ids) {
    var tous = communs(ids), rows = C.communsTous ? tous : tous.filter(function (r) { return r.held.length >= 2; }), dis = cache() || discret();
    var filtre = '<div class="chips" style="margin:6px 0 10px"><button type="button" class="chip' + (C.communsTous ? "" : " on") + '" data-cmp-communs aria-pressed="' + (C.communsTous ? "false" : "true") + '" data-k="communs-filtre"><span class="chip-coche" aria-hidden="true">' + (C.communsTous ? "+" : "✓") + ' </span>Au moins 2 portefeuilles</button></div>';
    var corps;
    if (!tous.length) corps = '<p class="note" data-k="communs-vide">Aucune ligne en portefeuille à comparer.</p>';
    else if (!rows.length) corps = '<p class="note" data-k="communs-aucun">Aucun titre n’est détenu dans au moins 2 de ces portefeuilles.</p>';
    else {
      var cell = function (r, id) {
        var x = r.by[id]; if (!x) return '<td class="num muted">' + ABS + '</td>';
        if (dis) { var tv = num((slot(C.pf, id).d || {}).totalValueXOF); return '<td class="num">' + (tv > 0 ? df(num(x.valueXOF) / tv * 100, 1) + NB + "%" : ABS) + '</td>'; }
        return '<td class="num">' + X.nf.format(num(x.quantity)) + '<span class="cmp-sub" data-k="communs-pru">PRU ' + (num(x.averageCostXOF) > 0 ? F(num(x.averageCostXOF)) : ABS) + '</span></td>';
      };
      corps = '<div class="cmp-wrap"><table class="cmp-t" data-k="communs-tableau"><thead><tr><th scope="col"><span class="sr">Titre</span></th>' + ids.map(function (id) { return '<th scope="col" class="cmp-h">' + esc(pfName(id)) + '</th>'; }).join("") + '<th scope="col" class="cmp-h" data-k="communs-ensemble">Ensemble</th></tr></thead><tbody>' +
        rows.map(function (r) {
          return '<tr data-k="commun-' + esc(r.t) + '"><th scope="row"><button type="button" class="cmp-fiche" data-cmp-fiche="' + esc(r.t) + '" aria-label="Ouvrir la fiche de ' + esc(r.t) + '">' + esc(r.t) + '</button></th>' + ids.map(function (id) { return cell(r, id); }).join("") +
            '<td class="num" data-k="commun-ens">' + (dis ? r.held.length + " sur " + ids.length : (r.q == null ? ABS : X.nf.format(r.q)) + '<span class="cmp-sub" data-k="communs-pru-ens">PRU ' + (r.pru ? F(r.pru) : ABS) + '</span>') + '</td></tr>';
        }).join("") + '</tbody></table></div>' +
        (dis ? '<p class="note" data-k="communs-discret">Mode discret : seuls les poids dans chaque portefeuille sont montrés.</p>' : "") +
        ecartsPru(rows).map(function (m) { return '<p class="note" data-k="communs-ecart">' + esc(m) + '</p>'; }).join("");
    }
    return '<section class="card" aria-labelledby="cCom"><h2 id="cCom">Titres en commun</h2>' + filtre + corps + '<p class="note" data-k="communs-note">Quantité totale et prix de revient moyen pondéré (PRU) de chaque titre sur les portefeuilles comparés. Touche un titre pour ouvrir sa fiche.</p></section>';
  }
  function pfHtml() {
    var all = pfRows().map(function (p) { return String(p.portfolioId); }), ids = pfIds();
    var chips = all.map(function (id) { var on = ids.indexOf(id) >= 0; return '<button type="button" class="chip' + (on ? " on" : "") + '" data-cmp-pf="' + esc(id) + '" aria-pressed="' + (on ? "true" : "false") + '" data-k="pf-choix-' + esc(id) + '"><span class="chip-coche" aria-hidden="true">' + (on ? "✓" : "+") + ' </span>' + esc(pfName(id)) + apart(id) + '</button>'; }).join("");
    var head = '<section class="card" aria-labelledby="cPf"><h2 id="cPf">Mes portefeuilles à comparer</h2><div class="chips" data-k="pf-choisis">' + chips + '</div><p class="sub" data-k="pf-etat">' + ids.length + (ids.length > 1 ? ' choisis' : ' choisi') + ' sur ' + all.length + ' (pastille pleine avec une coche = comparé). Entre ' + MIN + ' et ' + MAX + ' portefeuilles.</p>' + (all.length > MAX && ids.length >= MAX ? '<p class="note" data-k="pf-plein">' + MAX + ' portefeuilles au plus : retire-en un pour en ajouter un autre.</p>' : '') + '</section>';
    if (ids.length < MIN) return '<div class="cmp">' + modeBar() + head + '<p class="note" data-k="pf-min">Choisis au moins ' + MIN + ' portefeuilles pour les comparer.</p></div>';
    var st = ids.map(function (id) { return slot(C.pf, id).p; }), sth = ids.map(function (id) { return slot(C.pfh, id).p; }), body;
    if (st.concat(sth).some(function (p) { return p === "idle" || p === "loading"; })) body = '<div role="status" aria-live="polite"><p class="note" data-k="pf-chargement">Chargement des portefeuilles…</p><div class="skel" aria-hidden="true"><i></i><i></i><i></i></div></div>';
    else if (st.some(function (p) { return p === "error" || p === "none"; })) body = '<div role="alert"><p class="note" data-k="pf-erreur">Un portefeuille ne se charge pas pour l’instant. Rien n’a été modifié.</p><button type="button" class="btn" data-cmp-pfretry>' + NEXT.txt.reessayer + '</button></div>';
    else body = enBref(ids) + pfCourbe(ids) + '<section class="card" aria-labelledby="cPfT"><h2 id="cPfT">Côte à côte</h2>' + pfTable(ids) +
      (C.pfMsg ? '<p class="note" role="status" data-k="pf-msg">' + esc(C.pfMsg) + '</p>' : "") + '<details class="how" data-k="pf-def"' + (C.defOuvert ? " open" : "") + '><summary>Comment c’est calculé</summary><p class="muted" style="margin:6px 0 0">Valeur totale : titres valorisés plus liquidités. Versé net : ce que tu as mis moins ce que tu as retiré. Gain sur le versé : valeur moins versé net. Rendement, selon la date des versements : enchaîné jour après jour depuis le début, les versements et retraits du jour sont neutralisés, comme sous « Valeur contre versé » de Mon portefeuille. Dividendes reçus : somme des dividendes enregistrés. Frais payés : courtages et taxes enregistrés, rapportés à la valeur du jour. Liquidités : l’argent non investi.</p></details><p class="note" data-k="pf-note">Les mêmes chiffres que dans Mon portefeuille. Le gain est calculé sur le versé net : il ne tient pas compte du moment des versements, ce n’est pas une performance pondérée par le temps. Un tiret veut dire que la valeur n’est pas complète.</p></section>' + communsCard(ids);
    return '<div class="cmp">' + modeBar() + head + body + '</div>';
  }
  function modeBar() {
    if (!canPf() || C.v2) return "";
    return '<div class="seg" role="group" aria-label="Que comparer" style="margin:0 0 10px" data-k="mode">' + [["titres", "Des titres"], ["pf", "Mes portefeuilles"]].map(function (m) { return '<button type="button" class="' + (C.mode === m[0] ? "on" : "") + '" aria-pressed="' + (C.mode === m[0] ? "true" : "false") + '" data-cmp-mode="' + m[0] + '" data-k="mode-' + m[0] + '">' + m[1] + '</button>'; }).join("") + '</div>';
  }

  function courbeCard(w, extra) {
    return '<section class="card" aria-labelledby="cCourbe"><h2 id="cCourbe">Évolution en base 100 depuis le ' + frDate(w.start) + '</h2><div class="seg" role="group" aria-label="Période" style="margin:4px 0 10px">' + periodes().map(function (p) { var court = w.coupes && w.coupes[p[0]] != null && w.coupes[p[0]] < w.common; return '<button type="button" data-cmp-per="' + p[0] + '" aria-pressed="' + (C.period === p[0]) + '"' + (court ? ' disabled aria-disabled="true"' : "") + '>' + p[2] + '</button>'; }).join("") + '</div>' + (extra || "") + (periodes().some(function (p) { return w.coupes && w.coupes[p[0]] != null && w.coupes[p[0]] < w.common; }) ? '<p class="note" data-k="historique-commun">Historique commun depuis le ' + frDate(w.common) + (w.courts && w.courts.length ? " ; retire " + w.courts.map(esc).join(", ") + " pour voir plus loin" : "") + ".</p>" : "") + '<div class="lecture" id="lectureC" data-k="bulle" role="status" aria-live="polite"></div><div class="chart" id="chartC" data-k="graphique" tabindex="0" role="group" aria-label="Évolution comparée jour par jour. Glisser, survoler ou utiliser les flèches gauche et droite pour lire une date.">' + chart(w) + '</div>' +
      bornes(w) + '<ul class="cmp-leg" data-k="legende">' + w.keys.map(function (t, i) { return '<li><span class="cmp-sw cmp-l' + ci(w, i) + '" aria-hidden="true"></span><b>' + esc(w.labels[i]) + '</b></li>'; }).join("") + '</ul>' +
      '<p class="note" data-k="aide-courbe" style="margin:6px 0 0">La courbe se lit au toucher, à la souris ou aux flèches du clavier.</p>' +
      '<p class="note" data-k="base">' + baseNote(w) + ' Dernier ' + (w.pf ? 'jour commun' : 'cours commun') + ' le ' + frDate(w.end) + '. ' + (w.pf ? 'Versements et retraits neutralisés.' : 'Cours ajustés des fractionnements.') + '</p>' + (w.pf ? pfPhrase(w) : '') + '</section>';
  }
  function html() {
    if (C.mode === "pf" && canPf()) return pfHtml();
    var chips =C.picks.map(function (t, i) { return '<span class="chip cmp-c' + i + '" data-k="choisi-' + esc(t) + '"><b>' + esc(t) + '</b> ' + esc(name(t)) + detenu(t) + ' <button type="button" class="cmp-x" data-cmp-del="' + esc(t) + '" aria-label="Retirer ' + esc(t) + '">×</button></span>'; }).join("");
    var head = '<section class="card" aria-labelledby="cTitre"><h2 id="cTitre">Titres à comparer</h2><div class="chips" data-k="choisis">' + (chips || '<span class="muted">Aucun titre choisi</span>') + '</div>' +
      (C.picks.length ? '<p class="count" data-k="compte-choisis" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px">' + C.picks.length + (C.picks.length > 1 ? " titres comparés" : " titre comparé") + ' <button type="button" class="btn" data-cmp-clear>Tout effacer</button></p>' : "") + picker() + '</section>';
    if (C.picks.length < MIN) return '<div class="cmp">' + modeBar() + head + '<p class="note" data-k="min">Choisis au moins ' + MIN + ' titres pour les comparer.</p></div>';
    var states = C.picks.map(function (t) { return slot(C.hist, t).p; });
    var body;
    if (states.some(function (p) { return p === "idle" || p === "loading"; })) body = '<div role="status" aria-live="polite"><p class="note" data-k="chargement">Chargement des historiques…</p><div class="skel" aria-hidden="true"><i></i><i></i><i></i></div></div>';
    else if (states.some(function (p) { return p === "error"; })) body = '<div role="alert"><p class="note" data-k="erreur">Un historique ne se charge pas pour l’instant.</p><button type="button" class="btn" data-cmp-retry>' + NEXT.txt.reessayer + '</button></div>' + table(null);
    else {
      var w = windowOf();
      if (!w) body = '<p class="note" data-k="sans-historique">Un des titres n’a pas assez d’historique pour être comparé. Les autres chiffres restent ci-dessous.</p>' + table(null);
      else if (w.empty) body = '<p class="note" data-k="sans-commun">Ces titres n’ont pas de période commune assez longue pour une courbe.</p>' + table(null);
      else body = courbeCard(avecRepere(w), repereBouton()) + enBrefTitres(w) + bars(w) + table(w);
    }
    return '<div class="cmp">' + modeBar() + head + body + (NEXT.scanner && NEXT.scanner.comparer ? NEXT.scanner.comparer(C.picks) : "") + '</div>';
  }

  function add(t) { if (C.picks.length >= MAX || C.picks.indexOf(t) >= 0 || !quote(t)) return; C.picks.push(t); C.q = ""; NEXT.refresh(); }
  function del(t) { C.picks = C.picks.filter(function (x) { return x !== t; }); NEXT.refresh(); }
  NEXT.compareAvec = function (t) {
    if (!quote(t) || !NEXT.openCompare()) return false;
    C.mode = "titres"; var sorti = "";
    if (C.picks.indexOf(t) < 0) { if (C.picks.length >= MAX) sorti = C.picks.pop(); add(t); }
    NEXT.refresh(); if (sorti && NEXT.toast) NEXT.toast(MAX + (C.v2 ? " sociétés" : " titres") + " au plus : " + sorti + " a laissé la place à " + t + "."); return true;
  };

  NEXT.compareListe = function (liste) {
    var l = []; (Array.isArray(liste) ? liste : []).forEach(function (t) { t = String(t || ""); if (l.indexOf(t) < 0 && quote(t)) l.push(t); });
    l = l.slice(0, MAX); if (l.length < MIN || !NEXT.openCompare()) return false;
    C.mode = "titres"; C.picks = l; C.q = ""; NEXT.refresh(); return true;
  };

  document.addEventListener("click", function (e) { var sm = e.target && e.target.closest && e.target.closest("summary"), d = sm && sm.parentNode; if (d && d.getAttribute && d.getAttribute("data-k") === "pf-def") C.defOuvert = !d.open; }, true);
  document.addEventListener("toggle", function (e) { var d = e.target; if (d && d.getAttribute && d.getAttribute("data-k") === "pf-def") C.defOuvert = d.open === true; }, true);
  document.addEventListener("click", function (e) {
    var S = NEXT.state; if (S.phase !== "ready" || !S.sub || S.sub.kind !== "compare") return;
    var t = e.target, el;
    if ((el = t.closest("[data-cmp-mode]"))) { C.mode = el.getAttribute("data-cmp-mode") === "pf" && canPf() ? "pf" : "titres"; ensurePf(); NEXT.refresh(); return; }
    if (t.closest("[data-cmp-repere]")) { C.repere = !C.repere; NEXT.refresh(); return; }
    if (t.closest("[data-cmp-communs]")) { C.communsTous = !C.communsTous; NEXT.refresh(); return; }
    if ((el = t.closest("[data-cmp-fiche]"))) { NEXT.openFiche(el.getAttribute("data-cmp-fiche")); return; }
    if ((el = t.closest("[data-cmp-pf]"))) { var id = el.getAttribute("data-cmp-pf"), cur = pfIds().slice(), at = cur.indexOf(id); C.pfMsg = ""; if (at >= 0) { if (cur.length > MIN) cur.splice(at, 1); else C.pfMsg = "Il faut au moins " + MIN + " portefeuilles pour comparer : ajoute-en un autre avant de retirer celui-ci."; } else if (cur.length < MAX) cur.push(id); else C.pfMsg = MAX + " portefeuilles au plus : retire-en un pour en ajouter un autre."; C.pfPicks = cur; ensurePf(); NEXT.refresh(); return; }
    if (t.closest("[data-cmp-pfretry]")) { pfIds().forEach(function (x) { var sl = slot(C.pf, x), sh = slot(C.pfh, x); if (sl.p === "error" || sl.p === "none") sl.p = "idle"; if (sh.p === "error" || sh.p === "none") sh.p = "idle"; }); ensurePf(); NEXT.refresh(); return; }
    if ((el = t.closest("[data-cmp-add]"))) { add(el.getAttribute("data-cmp-add")); return; }
    if (t.closest("[data-cmp-clear]")) { C.picks = []; C.q = ""; NEXT.refresh(); var qi = document.getElementById("cq"); if (qi) qi.focus(); return; }
    if ((el = t.closest("[data-cmp-del]"))) { del(el.getAttribute("data-cmp-del")); return; }
    if ((el = t.closest("[data-cmp-per]"))) { C.period = el.getAttribute("data-cmp-per"); NEXT.refresh(); return; }
    if (t.closest("[data-cmp-retry]")) { C.picks.forEach(function (x) { if (slot(C.hist, x).p === "error") slot(C.hist, x).p = "idle"; if (slot(C.card, x).p === "error") slot(C.card, x).p = "idle"; }); ensure(); NEXT.refresh(); return; }
  });
  document.addEventListener("input", function (e) {
    var S = NEXT.state; if (S.phase !== "ready" || !S.sub || S.sub.kind !== "compare" || !e.target || e.target.id !== "cq") return;
    C.q = e.target.value; var el = document.querySelector('[data-k="ajout"]'); if (el) { var keep = e.target.selectionStart; NEXT.refresh(); var i2 = document.getElementById("cq"); if (i2) { i2.focus(); try { i2.setSelectionRange(keep, keep); } catch (x) { } } }
  });

  function hintSync() {
    var hs = document.querySelectorAll('.cmp [data-k="defile"]');
    for (var i = 0; i < hs.length; i++) { var w = hs[i].nextElementSibling; hs[i].hidden = !(w && w.scrollWidth > w.clientWidth + 1); }
  }
  window.addEventListener("resize", hintSync);
  window.addEventListener("resize", function () { base100(); });

  function base100() {
    var el = document.getElementById("chartC"), g = CG.geo, b = el && el.querySelector('[data-k="repere-100"]'), svg = el && el.querySelector("svg"); if (!b || !g || !svg) return;
    var r = svg.getBoundingClientRect(); if (!(r.width > 0)) return;
    var k = r.width / g.W, y0 = g.Y(100) * k, w = b.offsetWidth, h = b.offsetHeight, bot = g.bot * k, mg = 3, segs = [];
    g.lines.forEach(function (l) { for (var i = 1; i < l.pts.length; i++) segs.push([g.X(l.pts[i - 1].d) * k, g.Y(l.pts[i - 1].v) * k, g.X(l.pts[i].d) * k, g.Y(l.pts[i].v) * k]); });
    function hit(x, y) {
      for (var i = 0; i < segs.length; i++) {
        var s = segs[i], n = Math.max(2, Math.ceil(Math.abs(s[2] - s[0]) / 2));
        for (var j = 0; j <= n; j++) { var px = s[0] + (s[2] - s[0]) * j / n, py = s[1] + (s[3] - s[1]) * j / n; if (px > x - mg && px < x + w + mg && py > y - mg && py < y + h + mg) return true; }
      }
      return false;
    }
    var xs = [r.width - w - 4, 4], i; for (i = 1; i < 12; i++) xs.push(4 + (r.width - w - 8) * i / 12);
    var best = null;
    for (i = 0; i < xs.length && !best; i++) { [y0 - h - 2, y0 + 2].forEach(function (y) { if (!best && y >= 0 && y + h <= bot && !hit(xs[i], y)) best = [xs[i], y]; }); }
    if (!best) best = [xs[0], Math.max(0, y0 - h - 2)];
    b.style.left = best[0].toFixed(1) + "px"; b.style.top = best[1].toFixed(1) + "px";
  }

  var CG = { geo: null };
  function cgNear(el, clientX) {
    var g = CG.geo; if (!g) return 0; var r = el.getBoundingClientRect(); if (!(r.width > 0)) return 0;
    var xv = (clientX - r.left) / r.width * g.W, fr = Math.max(0, Math.min(1, (xv - g.pl) / (g.W - g.pl - g.pr))), t = g.d0 + fr * (g.d1 - g.d0), best = 0, bd = Infinity;
    g.dates.forEach(function (d, i) { var e = Math.abs(Date.parse(d + "T12:00:00Z") - t); if (e < bd) { bd = e; best = i; } });
    return best;
  }
  function cgShow(k) {
    var el = document.getElementById("chartC"), lect = document.getElementById("lectureC"), g = CG.geo; if (!el || !lect || !g) return;
    k = Math.max(0, Math.min(g.dates.length - 1, k));
    var d = g.dates[k], x = g.X(d), gr = el.querySelector(".curs"); if (!gr) return;
    gr.querySelector("line").setAttribute("x1", x); gr.querySelector("line").setAttribute("x2", x);
    var rows = [];
    g.lines.forEach(function (l, i) {
      var v = null; l.pts.forEach(function (p) { if (p.d <= d) v = p.v; });
      var dot = gr.querySelector('circle[data-i="' + i + '"]'); if (dot && v != null) { dot.setAttribute("cx", x); dot.setAttribute("cy", g.Y(v)); }
      rows.push({ i: i, v: v });
    });
    rows.sort(function (a, b) { return b.v - a.v; });
    lect.innerHTML = '<b data-k="b-date">' + frDate(d) + '</b>' + rows.map(function (r) { return '<span data-k="b-l" data-t="' + esc(g.keys[r.i]) + '"><i class="cmp-sw cmp-l' + (g.keys[r.i] === "BRVMC" ? "x" : r.i) + '" aria-hidden="true"></i><b>' + esc(g.labels[r.i]) + '</b> ' + sPct(r.v - 100, 1) + '</span>'; }).join("");
  }
  function cgPose() {
    var el = document.getElementById("chartC"), g = CG.geo; if (!el || !g || !el.querySelector("svg")) return;
    el.setAttribute("data-graphe", "comparer");
    NEXT.graphe.pose(el, { n: g.dates.length, index: function (x, conteneur) { return cgNear(conteneur, x); }, montre: cgShow });
  }

  NEXT.compareTitres = function () { C.mode = "titres"; return NEXT.openCompare(); };
  NEXT.screens.compare = { html: html, mount: function () { ensure(); ensurePf(); if (!(C.mode === "pf" && canPf()) && NEXT.scanner && NEXT.scanner.monterComparer) NEXT.scanner.monterComparer(C.picks); hintSync(); base100(); cgPose(); if (window.requestAnimationFrame) window.requestAnimationFrame(function () { hintSync(); base100(); }); }, hintSync: hintSync, model: { C: C, pfLoad: pfLoad, slot: slot, series: series, ensure: ensure, comptesOuverts: open, cmpOf: cmpOf, anneeOf: anneeOf, cardOf: cardOf, bankOf: bankOf, rendTexte: rendTexte, payTexte: payTexte, payRaison: payRaison, raisonDe: raisonDe, traded: traded, avecRepere: avecRepere, canPf: canPf, pfHtml: pfHtml, pfSeries: pfSeries, invalidate: function () { C.pf = {}; C.pfh = {}; }, pfIds: pfIds, windowOf: windowOf, add: add, del: del } };
})();
;
window.STONE_COMPTES_VISITEUR();
;
(function () {
  "use strict";
  var F = Object.freeze, SYM = window.NEXT.f.symbole;
  var NOMS = F({ per: "PER", perDit: "prix pour 1 " + SYM + " de bénéfice", roe: "ROE", roeDit: "rentabilité" });
  window.NEXT.v2R = F({
    mesures: NOMS,
    logos: F({ adresse: "https://stoneinvest.ci/logos.json", cle: "STONE_LOGOS", attenteMs: 12000, etroit: 0.86, arrondi: 0.28, tailles: F({ liste: 34, petit: 22, choix: 30, fiche: 44, feuille: 40 }) }),
    periodesPassees: F({ mois: F(["{Mois}", "en {mois}", "En {mois}"]), janvier: F(["{annee}", "en {annee}", "En {annee}"]) }),
    division: F({ prendre: "Prendre en compte la division", prendreNom: "Mettre {nom} à jour", aide: "Vérifie ces trois lignes, puis enregistre. Ton nombre d’actions et ton prix d’achat seront mis à la nouvelle échelle. Ton argent ne change pas.", ordre: "Prends d’abord la division en compte : ton nombre d’actions a changé.", pasComptee: "Sans {noms} : une division est à prendre en compte.",
      doute: F({ saisi: "Tu as écrit 1 pour {saisi}.", avis: "La Bourse a publié 1 pour {attendu}, le {date}.", cours: "D’après le cours du {date}, c’est plutôt 1 pour {attendu}.", avisAutre: "La division publiée le {date} a un autre rapport.", aucune: "Le cours n’a pas baissé autour de cette date : Stone n’y voit pas de division.", regroupement: "Le {date}, ces actions ont été regroupées : tu en aurais moins, pas plus.",
        effet: "Tes {avant} actions deviendraient {apres}.", effetCorrige: "Avec 1 pour {attendu}, elles deviennent {apresAttendu}.", corriger: "Corriger : 1 pour {attendu}", modifier: "Modifier", garder: "Garder ma saisie" }) }),
    horsTotal: F({ suspendue: "{noms}, cotation suspendue depuis le {date}", silencieuse: "{noms}, sans échange depuis le {date}", attendue: "{noms}, cours pas arrivé", et: ", et sans ",
      total: "Total sans {quoi}.", gain: "Gain pas calculé : une action manque au total.", parts: "Parts calculées sans {quoi}.", objectif: "Avancement sans {quoi}.", depart: "Départ compté sans {quoi}.", calcul: "Calcul sans {quoi}.", rien: "Rien à vendre : portefeuille sans {quoi}.", resume: "Résumé pas disponible : total sans {quoi}.", point: "Action hors du total", dit: "Sans {quoi}",
      ligneSuspendue: "Suspendue", ligneSilencieuse: "Sans échange", dernier: "{cours} le {date}", seance: "{noms} : pas d’échange à cette séance.", fiche: "Hors du total de ton portefeuille.", recherche: "Cotation suspendue depuis le {date}" }),
    accueil: F(["entete", "valeur", "graphe", "periodes", "signaux", "actions", "repartition", "acces", "objectif", "pied"]),
    periodes: F([F(["mois", "Mois", "ce mois"]), F(["janvier", "Cette année", "cette année"]), F(["an", "1 an", "sur un an"]), F(["debut", "Début", "depuis le début"])]),
    periodeDefaut: "debut",
    masqueCle: "stone.montants.masques",
    indices: F([F({ officiel: true, avec: true }), F({ motif: "composite", avec: false })]),
    decimales: F({ titre: 1, ligne: 1 }),
    annees: F({ recentes: true, societes: 3, barreMini: 3,
      mots: F({ titre: "Année par année", toi: "Toi", bourse: "La Bourse", depuis: "depuis le {date}", jusque: "jusqu’au {date}", feuille: "Ton année {annee}",
        avec: "La Bourse, dividendes compris", sans: "La Bourse, sans les dividendes", pasMesure: "Non mesuré",
        devant: "Tu as fait mieux que la Bourse : {ecart} F de plus pour 100 F placés.", derriere: "La Bourse a fait mieux que toi : {ecart} F de plus pour 100 F placés.", egal: "Tu as fait comme la Bourse.", environ: "environ {n}", petit: "moins de 1",
        verse: "Argent ajouté", retire: "Argent retiré", dividendes: "Dividendes reçus", plus: "A le plus rapporté", moins: "A fait baisser ton gain", estimation: "Pour cette année, l’indice avec dividendes est en partie une estimation de Stone." }) }),
    ecart: F({ avance: true, attenteMs: 600, jours: 10, margeJours: 12, egal: 0.1, partMin: 0.15, noms: 3, societes: 3, lignes: 7,
      mots: F({ ecran: "Toi et la Bourse", titreMoins: "Pourquoi moins que la Bourse ?", titrePlus: "Pourquoi mieux que la Bourse ?", titreEgal: "À égalité avec la Bourse", surtout: "Surtout {noms}", voir: "Voir le détail, société par société", et: " et ", argentNom: "l’argent resté de côté",
        duAu: "Du {a} au {z}", unJour: "Un seul jour", jourAvant: "Séance d’avant", jourApres: "Séance d’après",
        gagne: "Tu as gagné {v}.", perdu: "Tu as perdu {v}.", rien: "Tu n’as rien gagné ni perdu.", memeSomme: "Avec la même somme, la Bourse", memeSommeJours: "Avec le même argent, versé les mêmes jours, la Bourse",
        bourseGagne: "aurait fait gagner {v}", boursePerdu: "aurait fait perdre {v}", bourseRien: "n’aurait rien fait gagner ni perdre", soit: ", soit {v} que toi", soitPerte: " : tu as perdu {v}", deplus: "de plus", demoins: "de moins",
        contraire: "Les pourcentages disent l’inverse : la différence vient du moment où tu as versé ton argent.",
        pourquoi: "Pourquoi ?", faceBourse: "face à la Bourse", ecartTotal: "Écart avec la Bourse", actionsMoins: "Ensemble, elles ont fait moins bien que la Bourse, surtout {noms}.", actionsPlus: "Ensemble, elles ont fait mieux que la Bourse, surtout {noms}.", actionsEgal: "Ensemble, elles ont fait comme la Bourse.", uneMoins: "Elle a fait moins bien que la Bourse.", unePlus: "Elle a fait mieux que la Bourse.",
        argentCote: "Argent resté de côté", argentMonte: "En moyenne, {v} n’étaient pas dans des actions pendant que la Bourse montait. Rien n’est perdu : c’est un gain en moins.", argentBaisse: "En moyenne, {v} n’étaient pas dans des actions pendant que la Bourse baissait. C’est une perte évitée.", argentMonteJour: "Ce jour-là, {v} n’étaient pas dans des actions pendant que la Bourse montait. Rien n’est perdu : c’est un gain en moins.", argentBaisseJour: "Ce jour-là, {v} n’étaient pas dans des actions pendant que la Bourse baissait. C’est une perte évitée.", argentFrais: "Frais de compte et dividendes sans société.",
        pasMonte: "Tu n’as pas {nom}, qui a monté de {pct}.", pasBaisse: "Tu n’as pas {nom}, qui a baissé de {pct}.",
        actions: "Tes actions", parSociete: "Société par société", presque: "presque 0 %", aElleSeule: "a fait bouger la Bourse de {pct}", compte: "Le compte, ligne par ligne", valaitLe: "Valeur le {date}", verse: "Argent versé depuis", retire: "Argent retiré depuis", gagneMot: "Gagné", perduMot: "Perdu", vautLe: "Valeur le {date}", gagneOuPerdu: "gagné ou perdu", comparer: "Pour comparer, la Bourse : {pct}", vendue: "vendue", lesAutres: "Les {n} autres sociétés", toucher: "Touche pour les voir", argentLigne: "Argent disponible : {v}", pasDansActions: "Il n’est pas dans des actions : il ne gagne rien et ne perd rien.", ordreMoins: "Du plus petit au plus grand montant.", ordrePlus: "Du plus grand au plus petit montant.", total: "Total",
        quiMonte: "Qui a le plus fait monter la Bourse ?", quiBaisse: "Qui a le plus fait baisser la Bourse ?", grosse: "Plus une société est grande, plus elle fait bouger la Bourse.", tuLas: "tu l’as", tuNeLasPas: "tu ne l’as pas",
        sensAvec: "La Bourse, ici : toutes ses sociétés ensemble, dividendes compris.", sensSans: "La Bourse, ici : toutes ses sociétés ensemble, sans les dividendes.", attente: "Stone compare ton portefeuille à la Bourse.", indisponible: "Le détail n’est pas disponible pour cette période." }) }),
    moisCourts: F(["jan", "fév", "mar", "avr", "mai", "juin", "juil", "aoû", "sep", "oct", "nov", "déc"]),
    noms: F({ SNTS: "Sonatel", BOAC: "BOA Côte d’Ivoire", BOAB: "BOA Bénin", BOABF: "BOA Burkina", BOAM: "BOA Mali", BOAN: "BOA Niger", BOAS: "BOA Sénégal", SGBC: "SGB Côte d’Ivoire", CBIBF: "Coris Bank Burkina", NSBC: "NSIA Banque", ORAC: "Orange CI", ONTBF: "Onatel Burkina", TTLC: "TotalEnergies", TTLS: "TotalEnergies Sénégal", SDSC: "AGL Côte d’Ivoire", ECOC: "Ecobank CI", SIBC: "SIB", SOGC: "SOGB", SPHC: "SAPH", PALC: "Palm CI", SDCC: "SODECI", CIEC: "CIE", STBC: "SITAB", SLBC: "Solibra", NTLC: "Nestlé CI", SHEC: "Vivo Energy CI", UNXC: "Uniwax", BICC: "BICI CI", SEMC: "Sonoco CI" }),
    nomsSansCours: F({ ABJC: "Servair Abidjan", BBGC: "Bridge Bank", BICB: "BIIC Bénin", BNBC: "Bernabé CI", CABC: "Sicable CI", CFAC: "CFAO Motors CI", ETIT: "Ecobank Transnational", FTSC: "Filtisac CI", LNBB: "Loterie du Bénin", NEIC: "NEI-CEDA CI", ORGT: "Oragroup", PRSC: "Tractafric Motors", SAFC: "Safca", SCRC: "Sucrivoire", SICC: "Sicor CI", SIVC: "Erium CI", SMBC: "SMB CI", STAC: "Setao CI", UNLC: "Unilever CI" }),
    nomsRecherche: F({ SEMC: "Crown Siem", SIVC: "Air Liquide", SDSC: "Africa Global Logistics Bolloré", SGBC: "Société Générale SGBCI", SDCC: "Sode CI", SIBC: "Société Ivoirienne de Banque", PALC: "PalmCI", SHEC: "Shell", NSBC: "BIAO" }),
    evolution: F({ phrase: true, annees: true, place: "sousAnnee", foisDes: 3, petitDepart: 0.05, mots: F({ perte: "perte", retour: "retour", repris: "repris", perteDit: "en perte", retourDit: "de retour en bénéfice", reprisDit: "dividende repris", dit: "{v} en un an",
      unAn: "{v} en un an", depuis: "{v} depuis {an}", passe: "passe en perte en {an}", reste: "encore en perte en {an}", revient: "de retour en bénéfice en {an}", reprend: "dividende repris en {an}", supprime: "aucun dividende pour {an}", pertes: F(["", "une année de perte", "deux années de perte", "trois années de perte", "quatre années de perte", "cinq années de perte"]), lien: " · " }) }),
    pasEchangee: "Pas échangée",
    secteurs: F({ "Télécommunications": "Télécoms" }),
    anneau: F({ parts: 4, opacites: F([1, 0.72, 0.5, 0.3]) }),
    graphe: F({ hauteur: 236, marge: 46, points: 120, miniPoints: 40, spark: 22, anneeJours: 370, large: 600 }),
    marche: F({
      longTexte: 14,
      accueil: F(["entete", "seance", "graphe", "periodes", "alertes", "cherche", "liste", "outils"]),
      periodes: F([F(["mois", "Mois", "ce mois"]), F(["janvier", "Cette année", "cette année"]), F(["an", "1 an", "sur un an"]), F(["an3", "3 ans", "sur trois ans"])]),
      repli: F(["tout", "Tout", "depuis le {date}"]),
      variations: F(["semaine", "mois", "janvier", "an", "an3", "tout"]),
      motsPeriodes: F({ semaine: "Cette semaine", mois: "Ce mois", janvier: "Cette année", an: "Sur un an", an3: "Sur trois ans", tout: "Depuis le {date}" }),
      periodeDefaut: "mois", periodeIndices: "janvier",
      lignes: 4, seancesMini: 30, hauteur: 176, hauteurComparer: 190, vus: 5,
      filtres: F([F(["tous", "Tous"]), F(["favoris", "Mes favoris"]), F(["mes", "Mes actions"]), F(["hausse", "En hausse"]), F(["baisse", "En baisse"])]),
      tris: F([F(["echange", "Plus échangées"]), F(["nom", "Nom"]), F(["hausse", "Plus fortes hausses"]), F(["baisse", "Plus fortes baisses"])]),
      triDefaut: "echange", cleTri: "stone.invest.marche.tri",
      indices: F([
        F({ motif: "dividende|total[ ._-]?return|rendement global", avec: true, nom: "Toute la Bourse, dividendes compris" }),
        F({ motif: "composite|\\bBRVM-?C\\b", principal: true, nom: "Toute la Bourse" }),
        F({ motif: "(^|[^0-9])30($|[^0-9])", nom: "Les 30 plus échangées" }),
        F({ motif: "prestige", nom: "Prestige" }), F({ motif: "principal", nom: "Principal" }),
        F({ motif: "t[ée]l[ée]com", secteur: "TEL", nom: "Télécommunications" }), F({ motif: "financ", secteur: "FIN", nom: "Banques et assurances" }),
        F({ motif: "discr", secteur: "CD", nom: "Consommation discrétionnaire" }), F({ motif: "consommation", secteur: "CB", nom: "Consommation de base" }),
        F({ motif: "[ée]nerg", secteur: "ENE", nom: "Énergie" }), F({ motif: "industri", secteur: "IND", nom: "Industrie" }), F({ motif: "public", secteur: "SPU", nom: "Services publics" })
      ]),
      criteres: F([
        F({ id: "rendement", axe: "rendement", mot: "Rapporte le plus ?", colonne: "Dividende net", court: true }),
        F({ id: "valeur", axe: "valeur", mot: "Moins chère ?", colonne: NOMS.per, colonneDit: NOMS.perDit, court: true, sens: -1 }),
        F({ id: "qualite", axe: "qualite", mot: "Gagne le mieux ?", colonne: NOMS.roe, colonneDit: NOMS.roeDit, court: true, mesure: "roe" }),
        F({ id: "sante", axe: "sante", mot: "Dettes et bilan ?", colonne: "Solidité", mesure: "solidite", parNote: true }),
        F({ id: "croissance", axe: "croissance", mot: "Bénéfice en hausse", colonne: "Bénéfice par an", mesure: "rn5" }),
        F({ id: "dynamique", axe: "dynamique", mot: "Cours en hausse", colonne: "Sur 12 mois", mesure: "an" }),
        F({ id: "liquidite", axe: "liquidite", mot: "La plus facile à échanger", colonne: "Par séance", mesure: "valeur" }),
        F({ id: "notes", mot: "Le plus de bonnes notes", colonne: "Notes A et B" }),
        F({ id: "nom", mot: "Par nom", colonne: "Notes A et B" })
      ]),
      critereDefaut: "rendement",
      cherche: F([
        F({ mot: "Un revenu", sous: "Des sociétés qui versent un dividende", icone: "argent", critere: "rendement", angle: "" }),
        F({ mot: "De la croissance", sous: "Des sociétés dont le bénéfice grandit", icone: "barres", critere: "croissance", angle: "" }),
        F({ mot: "Un prix raisonnable", sous: "Des sociétés pas trop chères pour ce qu’elles gagnent", icone: "balance", critere: "valeur", angle: "" })
      ]),
      axes: F({
        rendement: F({ nom: "Dividende", sous: "{v} net par an" }), valeur: F({ nom: "Prix", sous: "{v} pour 1 F de bénéfice" }), qualite: F({ nom: "Rentabilité", mesure: "roe", sous: "{v} par an" }),
        sante: F({ nom: "Solidité", mesure: "solidite", sous: "{k} : {v}" }), croissance: F({ nom: "Croissance", mesure: "rn5", sous: "Bénéfice {v} par an" }),
        dynamique: F({ nom: "Cours", mesure: "an", sous: "{v} sur {k}" }), liquidite: F({ nom: "Échanges", mesure: "valeur", sous: "{v} par séance" })
      }),
      echelons: F({ A: 5, B: 4, C: 3, D: 2, E: 1, N: 0 }),
      comparer: F({ absences: F(["TICKER_INVALID", "FICHE_UNKNOWN_TICKER", "FICHE_NOT_AVAILABLE"]), periodes: F([F(["1M", 1, "1 mois", "1 mois"]), F(["6M", 6, "6 mois", "6 mois"]), F(["1A", 12, "1 an", "1 an"]), F(["3A", 36, "3 ans", "3 ans"]), F(["TOUT", 0, "Tout", "Tout"])]), periodeDefaut: "6M", points: 120,
        traits: F([F({ couleur: "var(--accent)", epaisseur: 3.2, cls: "" }), F({ couleur: "var(--text)", epaisseur: 2.4, cls: "" }), F({ couleur: "var(--accent)", epaisseur: 2.4, cls: "v2m-tirets" }), F({ couleur: "var(--text)", epaisseur: 2.4, cls: "v2m-points" })]),
        repere: F({ couleur: "var(--muted)", epaisseur: 1.8, cls: "v2m-fin" }) }),
      mots: F({
        ecran: "Marché", lieu: "Bourse de l’Afrique de l’Ouest, prix en francs CFA", classees: F({ echange: "Les plus échangées d’abord.", hausse: "Les plus fortes hausses d’abord.", baisse: "Les plus fortes baisses d’abord.", nom: "Par ordre alphabétique." }), chercher: "Chercher une société", aujourdhui: "Aujourd’hui, {date}", seanceDu: "Dernière séance, {date}", seanceBourse: "Toute la Bourse, séance du {date}", sansSeance: "Cours pas arrivés",
        monte: "monte", montent: "montent", baisse: "baisse", baissent: "baissent", stable: "stable", stables: "stables", sansVariation: "{n} sans variation publiée", pasEchangees: "{n} sociétés n’ont pas été échangées à cette séance.", pasEchangee: "Une société n’a pas été échangée à cette séance.", suspendues: "{n} sociétés ne s’échangent pas en ce moment : cotation suspendue.", suspendue: "Une société ne s’échange pas en ce moment : cotation suspendue.",
        toute: "Toute la Bourse", indiceLe: "au {date}", sansIndice: "indice indisponible", attente: "Chargement des indices", indicesErreur: "Les indices ne se chargent pas pour l’instant.", indicesVides: "Aucun indice disponible pour l’instant.",
        periode: "Période de la courbe", courbe: "{nom}, variation en pourcentage. Glisser, survoler ou utiliser les flèches pour lire une date.", leJour: "Le {date}", sansHistorique: "Historique trop court pour cette période.",
        horsLigne: "Hors connexion : ce sont les derniers cours reçus, ceux du {date}.", vieux: "Ces cours datent de {n} jours : ils se mettront à jour après la prochaine séance.",
        filtrer: "Filtrer les sociétés", trier: "Trier par", colonneSociete: "Société", colonneCourbe: "{n} séances", colonneJour: "Aujourd’hui", colonneLe: "Le {date}",
        toi: "tu en as", toiLecteur: "en portefeuille", mesLecteur: "Ses actions", ancien: "cours du {date}", sansCours: "pas de cours", voir: "Voir les {n} sociétés", voirMoins: "Réduire la liste", compte: "{n} sociétés", compteUn: "1 société", compteZero: "Aucune société",
        videFavoris: "Aucun favori pour l’instant. Touche la loupe, puis l’étoile d’une société.", videMes: "Tu n’as aucune action pour l’instant.", videTout: "Les cours ne se sont pas chargés.", videFiltre: "Aucune société ne passe ces filtres. Touche « Tout effacer » pour toutes les revoir.", videMesLecteur: "Aucune action dans ce portefeuille.", videHausse: "Aucune société n’a monté à cette séance.", videBaisse: "Aucune société n’a baissé à cette séance.", videVariations: "Les variations de cette séance ne sont pas encore connues.",
          videMethode: "Aucune société ne remplit toutes les conditions. Voici le détail :", videAngle: "Stone ne peut pas encore répondre à cette question : il lui manque des informations.",
        gererFavoris: "Choisir mes favoris", favoriEchec: "Le favori n’a pas pu être modifié. Rien n’a changé.", suivre: "Ajouter {nom} à mes favoris", retirer: "Retirer {nom} de mes favoris",
        motifsPer: F({ "hors échelle": "Bénéfice trop petit pour que ce prix veuille dire quelque chose." }), chercheTitre: "Tu cherches quoi ?", cherchePied: "A est la meilleure note. Ce n’est pas un conseil.", outilTrier: "Trouver des sociétés", outilTrierSous: "Qui rapporte le plus, qui est la moins chère…", outilComparer: "Comparer des sociétés", outilComparerSous: "Mets {min} à {max} sociétés côte à côte", outils: "Autres outils",
        champ: "Nom ou code", vus: "Dernières sociétés vues", toutes: "Toutes les sociétés", rien: "Aucune société ne correspond.",
        indices: "Tous les indices", grands: "Grands indices", parSecteur: "Par secteur", ceJour: "{v} ce jour", estimation: "estimation de Stone", publieAvec: "Indice publié par la BRVM du {debut} au {fin} ; hors de ces dates, estimation de Stone.", publieAvecSimple: "Indice publié par la BRVM, dividendes compris.",
        estimeAvec: "Estimation de Stone : l’indice de la BRVM auquel on ajoute les dividendes nets, remis en actions.", publieSans: "Indice publié par la BRVM, sans les dividendes.", plage: "Sur 12 mois, au plus bas {bas}, au plus haut {haut}.",
        variationsTitre: "Ses variations", depuis: "depuis le {date}", insuffisant: "historique trop court", sesSocietes: "Ses sociétés", indiceAbsent: "Cet indice n’est plus disponible.",
        plus: "Plus", moins: "Moins", note: "Note", noteAide: "Une note de comparaison, jamais un conseil.", commentLire: "Comment lire la note", commentNote: "Comment c’est noté", commentCalcule: "Comment c’est calculé", enTeteAide: "Le chiffre en gras sur fond doux est le mieux placé de sa ligne : le plus haut, ou le plus bas pour le prix. Ce n’est pas un conseil.", filtres: "Filtrer", filtresTitre: "Filtrer les sociétés", effacer: "Tout effacer", retirerFiltre: "Retirer le filtre {nom}", nonNotee: "non notée",
        noteDe: "Pourquoi cette note pour {nom} : {note}", pourquoi: "{nom}, pourquoi {note} ?", pourquoiSans: "{nom}, sans note", ses: "{nom}, ses notes", critere: "Critère : {nom}", surSept: "{n} sur {total}",
        toucheCritere: "Touche un critère pour voir les chiffres qui font sa note.", avertit: "La note compare avec les autres sociétés, elle ne dit pas d’acheter.", comptesDe: "comptes de {an}", confiance: "Informations connues sur cette société : {mot}.", confianceFaible: "peu d’informations", voirSociete: "Voir la société", comparerAvec: "Comparer avec une autre", laPlace: "Sa place parmi les {n} sociétés comparées : à droite, c’est mieux.", mediane: "le trait marque le milieu de son secteur",
        cocher: "Cocher pour comparer", finir: "Ne plus cocher", cocherUne: "Choisir {nom} pour comparer", choisie: "{n} choisie", choisies: "{n} choisies", encore: "choisis-en une deuxième", plafond: "{n} au plus", comparerCes: "Comparer ces {n} sociétés", decocher: "Tout décocher",
        notesAttente: "Stone prépare les notes. Cela peut prendre 30 secondes.", notesRelecture: "Lecture des notes en cours.", sansPortefeuille: "Choisis le portefeuille dont tu veux voir les actions.", solideBanque: "fonds propres sur bilan", solideAutre: "dettes à long terme sur fonds propres", detteCourte: "Dettes à long terme seulement : cette note ne compte pas encore la dette bancaire courte.", notesVides: "Les notes des sociétés ne sont pas encore publiées. Rien n’est à faire de ton côté.", notesFermees: "Les notes ne sont pas disponibles avec ce compte.", actualiser: "Actualiser les notes",
        cours: "Cours du {date}", comptes: "comptes relevés le {date}", marcheAu: "Les cours ont du retard : les mesures s’arrêtent au {date}.", marcheAbsent: "Les mesures de marché manquent : Cours et Échanges peuvent être sans note.", marcheEchec: "Les chiffres du marché n’ont pas pu être mis à jour.", nonAjuste: "Les cours ne tiennent pas compte des fractionnements.",
        angle: "Ta question", angleNombre: "{nom} ({n})", secteur: "Secteur", tousSecteurs: "Tous", noteMin: "Au moins cette note (A est la meilleure)", aucune: "Peu importe", ouMieux: "{nom} : {note} ou mieux", depuisAn: "depuis {an}", echanges: "Facile à échanger", touteCote: "Peu importe", auPlus: "{n} au plus", montant: "Montant que je veux placer", portefeuille: "Portefeuille", choisir: "Choisir", mesActions: "Mes actions seulement",
        carte: "Les comptes des sociétés", carteSous: "D’après ce qu’elles ont publié", echelle: "Les lettres", lesCriteres: "Les critères", limites: "Limites actuelles",
        comparer: "Comparer", choisirUne: "Choisir une société", ajouterUne: "Ajouter une société", changer: "Changer {nom}", oter: "Retirer {nom}", minimum: "Choisis au moins {n} sociétés pour les comparer.", historiqueAttente: "Chargement des cours", historiqueErreur: "Un historique de cours ne se charge pas pour l’instant.",
        historiqueCourt: "Une de ces sociétés n’a pas assez d’historique pour la courbe. Les autres chiffres restent ci-dessous.", courbeComparer: "Évolution comparée en pourcentage. Glisser, survoler ou utiliser les flèches pour lire une date.", depart: "Même départ le {date}, cours ajustés des fractionnements.", departAncien: "{nom} part de son cours du {date}.",
        limite: "Cours connus depuis le {date} ; retire {nom} pour voir plus loin.", limiteSimple: "Cours connus depuis le {date}.", brvm: "La BRVM", ajouterBrvm: "+ BRVM", ajouterCourt: "+ Société", enTete: "en tête", autres: "Voir les autres chiffres", autresMoins: "Moins de chiffres", comptesFermes: "Les comptes des sociétés ne sont pas ouverts sur ce compte : seuls les cours sont comparés.",
        ratiosAu: "Dividende et prix au cours du {date}.", ratiosEntre: "Dividende et prix aux cours du {date} au {fin}.", enCours: "en cours", comptesErreur: "Les comptes d’une société ne se chargent pas pour l’instant.", depuisRien: "pas encore de résultat", motAvecBanque: NOMS.roeDit.charAt(0).toUpperCase() + NOMS.roeDit.slice(1), surBilan: "du bilan", surFonds: "des fonds propres", notesTitre: "Leurs notes", mesPortefeuilles: "Comparer mes portefeuilles", titrePf: "Mes portefeuilles", voirNotes: "Voir leurs notes", voirNotesSous: "Critère par critère", sansDonnee: "pas de chiffre", sansEchange: "pas d’échange", sansHistorique: "pas assez d’historique", coursInconnu: "cours inconnu", nonCharge: "non chargé"
      }),
      motsPf: F([F([" (pastille pleine avec une coche = comparé)", ""]), F(["Évolution en base 100", "Évolution"]), F(["Base 100 le", "Départ commun le"]), F(["Titres en commun", "Actions en commun"]), F(["titres sont détenus", "sociétés sont détenues"]), F(["titre est détenu", "société est détenue"]), F(["Aucun titre n’est détenu", "Aucune société n’est détenue"]), F(["titres valorisés", "actions valorisées"]), F(["de chaque titre", "de chaque société"]), F(["Touche un titre pour ouvrir", "Touche une société pour ouvrir"]), F(["\">Titre", "\">Société"])]),
      lexique: F({
        dividende: F(["Dividende net", "Ce que tu reçois, impôt déjà retiré, pour un particulier : le dernier dividende, en pourcentage du cours du jour. Le taux de l’impôt dépend du pays de la société. Le dividende de l’an prochain peut être différent."]),
        prix: F([NOMS.per + " : " + NOMS.perDit, "Le cours divisé par le bénéfice par action. À 10 F, on paie dix ans de bénéfices au rythme actuel. Plus bas veut dire moins cher, pas forcément meilleur."]),
        rentabilite: F([NOMS.roe + " : " + NOMS.roeDit, "Ce que la société gagne en un an avec l’argent de ses actionnaires. 20 % veut dire 20 F gagnés pour 100 F. Pour une banque, on compare avec tout ce qu’elle possède : le chiffre est donc beaucoup plus petit."]),
        depuis: F(["Depuis, dans l’année", "Le dernier résultat publié après l’exercice, comparé aux mêmes mois de l’année d’avant. Il peut dire le contraire de la progression sur plusieurs années."]),
        benefice: F(["Bénéfice, par an", "La progression moyenne du bénéfice par an, sur les derniers exercices publiés."]),
        cours: F(["Cours", "Le prix d’une action à la dernière séance."]), seance: F(["Dernière séance", "La variation du cours à la dernière séance, publiée par la BRVM."]), evolution: F(["Sur la période", "La variation du cours entre le départ et la fin de la courbe, sans les dividendes."]),
        echange: F(["Échangé à la séance", "La valeur des actions échangées à la dernière séance. Plus elle est grande, plus il est facile d’acheter ou de vendre."]),
        rendement: F(["Dividende, brut et net", "Brut : l’argent que la société sort, avant l’impôt. Net : ce que tu reçois, impôt déjà retiré. Le taux dépend du pays de la société."]), distribue: F(["Part du bénéfice versée, brut", "L’argent que la société sort, avant l’impôt, comparé à son bénéfice. 60 % veut dire 60 F versés sur 100 F gagnés. Au-dessus de 100 %, la société verse plus qu’elle ne gagne."])
      })
    }),
    moi: F({
      liens: F({
        portefeuilles: F({ si: "operations", vue: "portefeuilles", repli: 'data-v2-vue="mescomptes"' }),
        partage: F({ si: "operations", vue: "partage", repli: 'data-v2-vue="mescomptes"' }),
        objectifs: F({ si: "plan", vue: "objectifs", repli: 'data-v2r-suivre="objectifs"' })
      }),
      semaineJours: 7, notifsParPage: 12, evenements: 10,
      courrielsInfo: F([F(["Ta Bourse du jour", "Du lundi au jeudi, le soir"]), F(["Ta semaine", "Le vendredi soir"])]),
      prevenirAussi: F([F(["dividende", "Un dividende est annoncé"]), F(["publication", "Une société publie ses comptes"])]),
      icones: F({
        aide: '<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.6a2.4 2.4 0 1 1 3.3 2.3c-.7.3-1 .8-1 1.6M12 16.6h.01"/>',
        cadenas: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'
      }),
      iconesNotif: F({ alerte: "alerte", dividende: "argent", publication: "document", blog: "document", plan: "cible", annonce: "etoile", video: "etoile", defi: "etoile", nouveaute: "etoile" }),
      mots: F({
        nomEcran: "Moi", portefeuilles: "Mes portefeuilles", objectifs: "Mes objectifs", alertes: "Mes alertes", partage: "Partager un portefeuille", reglages: "Réglages", reglagesSous: "Courriels, affichage, clair ou sombre", aide: "Aide", aideSous: "Un problème, une question", connecte: "Connecté avec Google", progression: "Ma progression",
        attente: "Un instant…", garder: "Garder", ferme: "Cet écran n’est pas ouvert en lecture seule.",
        creer: "Créer", creerAria: "Créer une alerte", cours: "Cours", autresAlertes: "Mes montants", vide: "Aucune alerte pour l’instant. Touche « Créer » pour être prévenu quand un cours passe le prix que tu choisis.", erreurAlertes: "Tes alertes ne se chargent pas pour l’instant.",
        siPasse: "Si le cours passe {m}", siSous: "Si le cours descend sous {m}", siDeux: "Sous {b} ou au-dessus de {m}", siMasque: "Seuil masqué", prevenirAussi: "Me prévenir aussi",
        limite: "Tu as atteint la limite de {n} alertes : supprime-en une pour en créer une autre.", franchis: "Derniers franchissements", activeAria: "Alerte {nom} active", mesMontants: "Mon portefeuille",
        alerteCourriel: "Par courriel", alerteCourrielSous: "Le soir, si un seuil est franchi", unSoir: "Stone regarde les cours une fois par soir, après la clôture.", sansCourriel: "Sans le courriel, une alerte ne t’écrit pas : elle se lit ici.",
        alerteTitre: "Alerte", alerteAbsente: "Cette alerte n’existe plus.", active: "Alerte active", enPause: "En pause", dernier: "Dernier franchissement", jamais: "Pas encore franchi", note: "Ma note", seuils: "Changer les seuils", auDessus: "Prévenir au-dessus de", enDessous: "Prévenir en dessous de", facultatif: "Facultatif",
        enregistrer: "Enregistrer", supprimer: "Supprimer cette alerte", supprimerQuestion: "Supprimer cette alerte ?", supprimerTexte: "Elle ne pourra pas être récupérée.", supprimerOui: "Oui, supprimer", voirSociete: "Voir la société",
        nouvelle: "Nouvelle alerte", typeAria: "Type de seuil", unPrix: "Un prix", variation: "Une variation", sensAria: "Sens de l’alerte", monte: "Monte d’au moins", baisse: "Baisse d’au moins", societe: "Société", enPct: "Variation, en %", depuis: "Depuis", depuisVeille: "la clôture de la séance d’avant", depuisCreation: "le cours du jour où je crée l’alerte",
        deuxSeuils: "Un seuil, ou les deux. Tu es prévenu dès que la clôture franchit l’un d’eux.", coursJour: "Dernier cours : {m}, le {date}", creerAlerte: "Créer l’alerte", exHaut: "4 500", exBas: "3 500", exPct: "5",
        notifs: "Notifications", notifsReglages: "Réglages des notifications", aujourdhui: "Aujourd’hui", semaine: "Cette semaine", avant: "Plus ancien", nonLu: "Non lu", toutLu: "Tout marquer comme lu", voirPlus: "Voir les plus anciennes", ecrire: "Écrire à tous", reserve: "Réservé à toi",
        videMesActions: "Rien de neuf sur tes actions. Pour voir toute la cote, ouvre les réglages.", porteeMes: "Seulement mes actions (achetées ou suivies)",
        aPasse: "{nom} a passé {m}", estSous: "{nom} est passé sous {m}", tonAlerte: "Ton alerte, à la clôture", tonAlerteDu: "Ton alerte, à la clôture du {date}", dividendeAnnonce: "Dividende annoncé", alerteDe: "Alerte {nom}", detenu: "Tu en as", suivi: "Tu la suis", source: "Source : {s}", voirDocument: "Voir le document", ouvrirLien: "Ouvrir",
        courriels: "Courriels", courrielAlertes: "Mes alertes de cours", courrielOui: "Oui, envoyez-moi ces messages", courrielNon: "Pas maintenant", courrielRien: "Aucun courriel à choisir ici pour l’instant.", courrielErreur: "Ton réglage des courriels ne se charge pas pour l’instant.", courrielRetirer: "Effacer mon adresse de la liste d’envoi", courrielLien: "Pour arrêter un courriel de Stone, touche le lien en bas du message.",
        affichage: "Affichage", clairSombre: "Clair ou sombre", commeTelephone: "Comme le téléphone", clair: "Clair", sombre: "Sombre", clairSombreAide: "Ton choix te suit sur tous tes appareils.", masquer: "Masquer mes montants à l’ouverture", habillage: "Habillage", nomEspace: "Nom de mon espace",
        sgi: "Ma SGI et mes frais", sgiAucune: "SGI à choisir", sgiEnsemble: "Choisis un portefeuille : la SGI se règle portefeuille par portefeuille.", donnees: "Mes données", donneesSous: "Exporter, supprimer mon espace", cloche: "Réglages des notifications", clocheSous: "La cloche et le téléphone", nonLues: "{n} non lues", nonLue: "1 non lue", proprietaire: "Outils du propriétaire", proprietaireSous: "Annonce, mesure d’usage, jeton",
        sgiDe: "SGI de « {nom} »", sgiExplique: "La SGI est ta société de Bourse : c’est elle qui passe tes ordres et prend des frais.", sgiEnregistrer: "Enregistrer la SGI", fraisTitre: "Mes frais", fraisConstates: "Frais constatés", fraisDapres: "D’après {n} de tes opérations", fraisFixe: "Part fixe par ordre", fraisTarif: "Tarif de ta SGI", fraisPourquoi: { MINIMUM: "Tes ordres sont trop petits pour montrer ton taux.", DEUX_TAUX: "Tes opérations montrent deux taux différents.", LOIN_DU_TARIF: "Les frais que tu as notés sont loin de ce tarif.", DISPERSES: "Les frais que tu as notés varient trop." }, fraisInconnus: "Stone apprendra tes frais avec tes prochaines opérations.", sgiSource: "Source : {s}.", sgiGrille: "Grille de la SGI, hors taxes et hors commissions de Bourse :",
        nomLabel: "Nom", nomEnregistrer: "Enregistrer le nom", nomDefaut: "Remettre « {nom} »",
        exporter: "Exporter mes opérations", exporterTexte: "Le fichier est fabriqué sur ton appareil : rien n’est envoyé ailleurs.", format: "Format du fichier", csv: "CSV", excel: "Excel", exporterBouton: "Exporter", encore: "Télécharger à nouveau", exporterEnsemble: "Ouvre un seul portefeuille pour exporter.",
        accordIa: "Lecture d’un relevé par Anthropic", accordIaSous: "Mon accord, et comment le retirer", session: "Tu es connecté avec Google. Pour te déconnecter, ferme ta session Google sur cet appareil.",
        effacer: "Supprimer mon espace", effacerTexte: "Efface tes portefeuilles, opérations, objectifs et alertes. Il n’y a aucun moyen de les récupérer ensuite.", effacerMot: "Pour confirmer, tape SUPPRIMER", effacerOui: "Supprimer définitivement mon espace",
        effaceFini: "Ton espace est vide. Pour finir, supprime le fichier dans ton Google Drive.", effacePartiel: "Ton espace est fermé, mais tout n’est pas effacé.", effaceVide: "Supprime aussi le fichier vidé dans ton Google Drive.", ouvrirFichier: "Ouvrir le fichier", fichierPartage: "Fichier de partage : {nom}", terminer: "Terminer",
        commencer: "Pour commencer", commencerTexte: F(["Ajoute tes opérations au fil des jours, ou importe le relevé de ta SGI : ton tableau se construit petit à petit.", "Tes alertes te préviennent quand un cours passe le prix que tu as choisi.", "Rien ici n’est un conseil d’achat ou de vente."]),
        probleme: "Un problème ?", problemeTexte: "Écris-nous : nous répondons sous 7 jours. Le message ne contient ni tes opérations ni tes montants.", signaler: "Signaler par courriel",
        installation: "Vérifier l’installation", installationComplete: "Installation complète : tout ce qui est requis est en place.", installationManque: "Il manque {n} réglage requis.", installationManquent: "Il manque {n} réglages requis.", installationNote: "Aucune valeur n’est affichée, seulement la présence.", installationErreur: "Vérification impossible pour le moment.", present: "Présent", manquant: "Manquant", absentOk: "Absent, facultatif", version: "Version du code : {v}"
      })
    }),
    outils: F({
      remplaces: F({ scanner: "marche", comptes: "marche", radar: "dividendes", saison: "outils", cashout: "outils", ia: "outils" }),
      reserves: F(["revue", "conseil"]),
      iconesOutils: F({ scanner: "barres", comptes: "liste", radar: "argent", periode: "calendrier", revue: "coeur", conseil: "cible" }),
      propositions: 3, perdantesMax: 5, secteurFort: 0.3,
      expliquer: F({ gagnantes: 3, annees: 5, dividendes: 3, exemplePct: 10, pourCentMax: 10, ecartDit: 1, parties: F(["etat", "origine", "societes", "pertes", "bourse", "annees", "repartition", "dividendes"]) }), delaiChoixMs: 500,
      parts: F([F([0.9, "Presque tout ce gain vient de {nom}."]), F([0.55, "Plus de la moitié de ce gain vient de {nom}."]), F([0.48, "La moitié de ce gain vient de {nom}."]), F([0.4, "Presque la moitié de ce gain vient de {nom}."]), F([0.29, "Environ un tiers de ce gain vient de {nom}."]), F([0.21, "Environ un quart de ce gain vient de {nom}."])]),
      secteurs: F({ "Finance": "la finance", "Télécommunications": "les télécoms", "Énergie": "l’énergie", "Industrie": "l’industrie", "Services publics": "les services publics", "Consommation de base": "la consommation de base", "Consommation discrétionnaire": "le commerce et les loisirs" }),
      nombres: F(["", "Une", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit", "Neuf", "Dix"]),
      icones: F({ calendrier: '<rect x="4" y="5.5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>', aide: '<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.6a2.4 2.4 0 1 1 3.3 2.3c-.7.3-1 .8-1 1.6M12 16.6h.01"/>' }),
      mots: F({
        titre: "Autres outils", besoin: "J’ai besoin d’argent", besoinSous: "Ce qu’il faudrait vendre", saison: "Saisonnalité", saisonSous: "Ce que chaque mois a donné par le passé", expliquer: "Expliquer mon portefeuille", expliquerSous: "Un résumé à lire ou à copier", pied: "Pour aller plus loin. Rien d’indispensable ici.", reserve: "Réservé à toi", ferme: "Ces outils ne sont pas ouverts en lecture seule.",
        ilFaut: "Il me faut", gainVoulu: "Je veux encaisser un gain de", montantAria: "Montant voulu", disponible: "Déjà disponible", manque: "Il manque", dejaAssez: "Tu as déjà cette somme : rien à vendre.", pourObtenir: "Pour l’obtenir, je pourrais vendre", reste: "Il t’en resterait {n}", resteZero: "Il ne t’en resterait plus",
        enPerte: "vendue à perte", frais: "Frais {m}", delai: "environ {n} séance de Bourse", delais: "environ {n} séances de Bourse", uneSuffit: "Une seule de ces ventes suffit. Frais compris.", uneSuffitSansFrais: "Une seule de ces ventes suffit. Frais non comptés : choisis ta SGI dans Réglages.", uneSuffitFraisInconnus: "Une seule de ces ventes suffit. Frais non comptés : Stone ne les connaît pas encore.", sansCours: "Tes actions sans cours du jour ne sont pas comptées.",
        autres: "Voir les autres", moins: "Voir moins", aucuneSeule: "Aucune société ne suffit à elle seule.", plusieurs: "En vendant dans plusieurs sociétés", spread: "Un peu de chaque société", heavy: "D’abord les plus grosses", recois: "Tu recevrais", dontFrais: "dont {m} de frais déduits", dontGain: "gain réalisé {m}", dontPerte: "perte réalisée {m}",
        tropHaut: "C’est trop : en vendant tout, tu aurais environ {m}.", tropHautGain: "C’est trop : en vendant tout ce qui est en hausse, tu gagnerais environ {m}.", maximum: "Au plus, environ {m} en vendant tout.", maximumGain: "Au plus, environ {m} de gain.", versGain: "Je veux plutôt encaisser un gain", versSomme: "Je veux plutôt une somme",
        rienAVendre: "Aucune action cotée à vendre pour l’instant.", coursAbsents: "Impossible de calculer : les cours ne sont pas arrivés.", aucunGain: "Aucune de tes sociétés n’est en hausse depuis ton achat.", ensemble: "Choisis un seul portefeuille : une vente se fait chez une SGI.", note: "Un calcul, pas un conseil. Il part du dernier cours connu ; sur la BRVM, on ne vend pas toujours à ce prix. Aucun impôt n’est compté.", delaiNote: "Délai estimé sans dépasser {p} des échanges habituels.",
        bourse: "Toute la Bourse", uneSociete: "Une société", porteeAria: "Bourse ou société", mesSocietes: "Mes sociétés", societes: "Sociétés", indices: "Indices", anciens: "Anciens indices", base: "Dividendes", avec: "Avec dividendes", sans: "Cours seul", graphe: "Ce que chaque mois a donné en moyenne. Toucher un mois, ou utiliser les flèches, pour le lire.",
        dividendesOui: "Dividendes nets compris.", dividendesNon: "Les dividendes ne sont pas comptés : seul le cours l’est.", meilleur: "Meilleur mois", faible: "Mois le plus faible", hausse: "En hausse {h} fois sur {n}", baisse: "En baisse {h} fois sur {n}", moyenne: "Moyenne de {de} à {a}.", moyenneUne: "Une seule année comptée, {de}.", passe: "Le passé ne se répète pas toujours.", mediane: "{mois} : une année sur deux a fait mieux que {m}.", enMoyenne: "{mois}, en moyenne", sansDonnee: "Pas de donnée", indice: "Indice", affiche: "Ce qui est affiché", commentLire: "Comment lire", legBaisse: "Baisse", legStable: "Stable", legHausse: "Hausse", compris: "Comptés", nonCompris: "Non comptés", peu: "Trop peu d’années pour conclure", annees: "Année par année", methode: "Comment c’est calculé", essai: "Chiffres d’exemple", ecarteesUne: "Séances douteuses écartées dans 1 année.", ecartees: "Séances douteuses écartées dans {n} années.", averifierUne: "1 année à vérifier, non comptée.", averifier: "{n} années à vérifier, non comptées.", aucunMois: "Aucune année complète à montrer.", seance: "Cours jusqu’au {date}.",
        vaut: "Ton portefeuille vaut {m}.", vautAu: "Ton portefeuille vaut {m}, aux cours du {date}.", verseGagne: "Tu as versé {v}, donc tu gagnes {g}.", versePerd: "Tu as versé {v}, donc tu perds {g}.", verseEgal: "Tu as versé {v} : tu es à l’équilibre.", repris: "Tu as déjà repris {v} de plus que tes versements.", argentSeul: "Tout est en argent disponible, sans action.", plusRapporte: "{nom} est ce qui t’a le plus rapporté.", perdUne: "Une société te fait perdre de l’argent pour l’instant :", perdent: "{n} sociétés te font perdre de l’argent pour l’instant :", autresPerdent: "Et {n} autres, pour {m}.", autrePerd: "Et une autre, pour {m}.",
        xEtat: "Où tu en es", pourCent: "Autrement dit : pour 100 F versés, tu as aujourd’hui {n} F.", dontArgent: "Ce total comprend {m} d’argent disponible, pas encore placé en actions.",
        xOrigine: "D’où vient ton gain", xOriginePerte: "D’où vient ta perte", xHausse: "Le cours de tes actions", hausseSous: "Ce qu’elles valent de plus ou de moins que leur prix d’achat", hausseVentesSous: "Actions gardées et actions vendues", dividendes: "Les dividendes reçus", dividendesSous: "La part des bénéfices que les sociétés t’ont versée", fraisCompte: "Les frais de ton compte", fraisCompteSous: "Ce que ta SGI prend pour le tenir", fraisOrdres: "Tes frais d’achat et de vente ({m}) sont déjà retirés du chiffre « Le cours de tes actions ».",
        encaisse: "Les dividendes sont déjà encaissés. Le cours, lui, change à chaque séance : ce chiffre bougera encore.",
        xSocietes: "Ce qui a le plus compté", compteTout: "Chaque montant compte le cours, les dividendes reçus et les frais.",
        xPertes: "Ce qui est en baisse", perteLatente: "Tant que tu gardes tes actions, ce montant change avec le cours. Il devient définitif seulement si tu vends.",
        xBourse: "Face à la Bourse", depuisBourse: "Depuis le {date}, ton portefeuille a fait {toi}. La Bourse a fait {bourse}, {sorte}.", avecDiv: "dividendes compris", sansDiv: "sans ses dividendes", autreIndice: "mesurée par l’indice {nom}",
        mieux: "Tu as donc fait mieux qu’elle.", moinsBien: "Elle a donc fait mieux que toi.", mieuxDit: "Pour 100 F placés, tu as environ {n} F de plus qu’elle.", moinsBienDit: "Pour 100 F placés, tu as environ {n} F de moins qu’elle.", ecartPetit: "L’écart est tout petit : moins de 1 F pour 100 F placés.", pareil: "Vous êtes à égalité.",
        bourseSens: "La Bourse, ici, c’est toutes les sociétés cotées prises ensemble. ", deuxPct: "Ton gain fait {gain} de tout l’argent versé. Mais l’argent arrivé plus tard a eu moins de temps pour grandir. {toi} en tient compte : c’est ce chiffre qui se compare à la Bourse.",
        xAnnees: "Année par année", anneeDeux: "Toi {toi}, la Bourse {bourse}", anneeUne: "Toi {toi}",
        xSeance: "À la dernière séance", seanceBouge: "Le {date}, ton portefeuille a fait {m}.", seanceRien: "Le {date}, ton portefeuille n’a pas bougé.", seanceSurtout: "{nom} a le plus compté : {m}.", seanceSens: "Une seule séance ne dit presque rien. Regarde plutôt tes années.",
        xRepartition: "Où est ton argent", secteurSens: "Un secteur, c’est un métier en commun. Quand il va mal, ses sociétés peuvent baisser ensemble.", grosse: "Ta plus grosse société est {nom} : {p} de ton portefeuille.", xUneSociete: "Tu as une seule société, {nom} : {p} de ton portefeuille.", exemple: "Si son cours bouge de {x} %, ton portefeuille bouge d’environ {m}.", xReste: "Tu as aussi {m} d’argent disponible, {p} : il n’est pas placé, il ne monte pas et ne baisse pas.",
        xDividendes: "Les dividendes à venir", divTotal: "Sur les 12 prochains mois, tu pourrais recevoir environ {m}, impôt déjà retiré.", divAnnonce: "Annoncé, paiement le {date}", divAnnonceSansDate: "Annoncé, date de paiement pas encore connue", divAcquis: "Déjà à toi, paiement le {date}", divAcquisSansDate: "Déjà à toi, date de paiement pas encore connue", divEstime: "D’après l’an dernier, vers {mois}", divRetard: "D’après l’an dernier, pas encore annoncé", divSens: "« D’après l’an dernier » : la société n’a encore rien annoncé. Elle peut verser plus, moins, ou rien.",
        surtout: "Ton argent est surtout dans {s}, {p}.", plusGros: "Ta plus grosse part est dans {s}, {p}.", copier: "Copier ce résumé", copie: "Résumé copié.", copieNon: "La copie n’a pas marché : garde le doigt appuyé sur le texte pour le copier.", partiel: "Une de tes actions n’a pas de cours du jour : le résumé attend.", videResume: "Ajoute une première opération : le résumé se construira tout seul.", iaTitre: "Ce que Stone remarque dans tes chiffres", iaMasque: "Montre tes montants avec l’œil du Portefeuille pour lire cette partie.", attenteGain: "Calcul du détail par société…"
      })
    }),
    mots: F({
      moinsUn: "moins de 1\u00a0%",
      moinsUnCourt: "<\u00a01\u00a0%",
      dividendePhrase: "dividende {base} de {dividende} pour un bénéfice de {benefice} par action", dividendeBases: F({ brut: "brut", nette: "net" }),
      premierTitre: "Qu’est-ce que tu possèdes ?", premierLead: "Ajoute tes actions, et Stone te dit ce qu’elles valent chaque soir.",
      premierReleve: "Importer un relevé", premierReleveSous: "Le plus rapide, avec le PDF de ta SGI", premierMain: "Ajouter une action à la main",
      titre: "Mon portefeuille", ajouter: "Ajouter", ajouterAria: "Ajouter une opération", reglages: "Réglages", retour: "Retour", fermer: "Compris",
      vaut: "Ton portefeuille vaut, au {date}", vautSansDate: "Ton portefeuille vaut", coursAbsents: "Cours pas arrivés", coursAbsentsTexte: "La valeur de ton portefeuille reviendra dès qu’ils seront là. Tes actions n’ont pas bougé.", ligneSansCours: "Cours pas arrivé", leJour: "Le {date}", aCetteDate: "à cette date",
      verse: "Tu as versé", depuisLeDebut: "depuis le début", gainIndisponible: "Gain non mesurable sur cette période pour l’instant.",
      courbeArretee: "Courbe arrêtée au {date} : il manque ensuite un cours.", courbeDivision: "Courbe arrêtée au {date} : une division est à prendre en compte ensuite.", alertes: "Mes alertes et objectifs",
      gainInconnu: "Valorisation incomplète : une ligne n’a pas de cours du jour.", divisionTotal: "Total incomplet : une division est à prendre en compte pour {noms}. En attendant, tu vois le prix d’achat, sans gain ni perte.", divisionCourt: "Division à prendre en compte", auPrixAchat: "prix d’achat", seanceSansDivision: "Total incomplet", divisionPasComptee: "Séance comptée sans {noms} : une division est à prendre en compte.", divisionParts: "Parts provisoires : prix d’achat pour {noms}, en attendant de prendre la division en compte.", courbeDivisionVide: "Pas de courbe pour l’instant : une division est à prendre en compte.", commencePlusTard: "Ton portefeuille a commencé le {date} : la période est mesurée depuis cette date.",
      masquer: "Masquer les montants", montrer: "Montrer les montants", masque: "•••••",
      graphe: "Toi et la Bourse, en pourcentage. Glisser, survoler ou utiliser les flèches pour lire une date.",
      face: "Face à la Bourse", toi: "Toi", brvm: "La Bourse", sansIndice: "pas de chiffre", indiceAttente: "en cours", infoIndiceAttente: "La comparaison avec la Bourse arrive dans un instant.", infoIndiceErreur: "La comparaison avec la Bourse ne se charge pas pour l’instant.", nonCharge: "Non chargé", gainNonCharge: "Ce gain ne se charge pas pour l’instant.", grapheAttente: "Ta courbe se prépare.", grapheVide: "Pas encore assez d’historique pour tracer la courbe.",
      grapheErreur: "L’historique n’a pas pu être calculé pour l’instant.",
      periode: "Période", dates: "Choisir mes dates", aide: "Comment c’est calculé",
      prochainDividende: "Prochain dividende", detachement: "{nom}, détachement le {date}", paiement: "{nom}, paiement le {date}",
      mesActions: "Mes actions", depuisAchat: "Depuis l’achat", gainPeriode: "Gain {fin}", ligneAttente: "En attente de cotation", ligneInconnue: "Pas de cours reçu", ancienCours: "cours du {date}",
      aucuneLigne: "Aucune action pour l’instant.",
      repartition: "Répartition", parSecteur: "Par secteur", parSociete: "Par société", argent: "Argent disponible", autres: "Autres", sansSecteur: "Secteur non classé",
      societe: "société", societes: "sociétés", plusGrosse: "Ta plus grosse société : {nom}, {pct}", repartitionAria: "Répartition du portefeuille",
      seance: "Dernière séance", seanceJour: "Aujourd’hui", seanceActions: "Tes actions ce jour-là", sansVariation: "{n} sans variation publiée, non comptées.",
      dividendes: "Dividendes", recus: "Reçus {montant}", bilan: "Bilan de santé", aRevoir: "{n} à revoir", point: "point", points: "points", mesRegles: "Tes règles", operations: "Opérations",
      gainTitre: "D’où vient le gain", gagne: "Gagné {fin}", perdu: "Perdu {fin}", hausse: "Hausse de tes actions", haussesVentes: "Hausse de tes actions, ventes comprises", fraisPayes: "Frais payés en tout : {montant}",
      dividendesRecus: "Dividendes reçus", fraisCompte: "Frais de compte", parSocieteTitre: "Par société", dividendesCompris: "Dividendes compris", autreChose: "Frais de compte et dividendes sans société",
      net: "{montant} net", achat: "Payé à l’achat", dontFrais: "Dont frais : {montant}", valeur: "Vaut aujourd’hui", vendue: "Tu n’as plus d’actions de cette société.", voirFiche: "Voir la société",
      calcul: "Calcul en cours", nonMesure: "Non mesuré", vendueCourt: "Vendue",
      gainPasDecompose: "Le gain ne peut pas être détaillé tant que la valorisation est partielle.", pasDeDetail: "Le détail par société n’est pas disponible pour l’instant.", arreteAu: "Détail arrêté au {date}.",
      infoTitre: "Toi et la Bourse",
      infoToi: "Ton pourcentage tient compte de la date de chaque versement : il ne se retrouve pas en divisant ton gain par ce que tu as versé.",
      infoAvec: "La ligne grise, c’est toute la Bourse, dividendes compris. Les deux partent du même jour.",
      infoAvant: "Avant {annee}, c’est une estimation : la Bourse ne publiait pas encore cet indice chaque jour.",
      infoRepli: "L’indice avec dividendes n’est pas disponible pour cette période.",
      infoSans: "La ligne grise, c’est l’indice {indice}, sans les dividendes : ton pourcentage, lui, les compte. Les deux partent du même jour.",
      infoSansIndice: "L’indice de la Bourse n’est pas disponible pour l’instant.",
      autreIndice: "Comparer à un autre indice", indiceDefaut: "Toute la Bourse (conseillé)"
    }),
    societe: F({
      absences: F(["TICKER_INVALID"]),
      onglets: F([F(["cours", "Cours"]), F(["societe", "Société"]), F(["documents", "Documents"])]),
      ongletDefaut: "cours",
      periodes: F([F(["1M", "Mois", "sur un mois"]), F(["6M", "6 mois", "sur 6 mois"]), F(["1A", "1 an", "sur un an"]), F(["3A", "3 ans", "sur 3 ans"])]),
      cacheSiCourt: F({ "2A": true, "3A": true }),
      periodesReperes: F([F(["SEM", "Semaine"]), F(["1M", "1 mois"]), F(["3M", "3 mois"]), F(["6M", "6 mois"]), F(["YTD", "Janvier"]), F(["1A", "1 an"]), F(["2A", "2 ans"]), F(["3A", "3 ans"])]),
      periodeDefaut: "6M",
      graphe: F({ hauteur: 176, marge: 46, etendueMin: 10, volumes: 44, rsi: 56, bord: 16 }),
      blocsCours: F(["prix", "courbe", "detail", "position", "agir", "plus"]),
      blocsSociete: F(["detail", "cases", "benefice", "dividende", "suite"]),
      cases: F([F({ id: "div", decimales: 1, unite: "%" }), F({ id: "per", decimales: 1, unite: "montant" }), F({ id: "roe", decimales: 0, unite: "%" }), F({ id: "part", decimales: 0, unite: "%" })]),
      barres: F({ annees: 5, hauteur: 74, hauteurPerte: 100, passe: 0.55, milliardMin: 50, millionMax: 100000 }),
      annees: F([F(["rn", "Bénéfice"]), F(["coupon", "Dividende net"]), F(["bnpa", "Bénéfice par action"]), F(["roe", NOMS.roe + " (" + NOMS.roeDit + ")"]), F(["marge", "Marge"]), F(["fp", "Fonds propres"]), F(["payout", "Part versée, brut"]), F(["total", "Dividende total, brut"]), F(["roa", "Rentabilité du bilan"])]),
      documents: F({
        types: F([F(["^Avis de dividende", "", "DIV", "Avis de dividende {an}"]), F(["commissaires", "conventions", "CONV", "Rapport spécial des commissaires {an}"]), F(["^(Rapport|Attestation)[^,]*commissaires.*(1er semestre|2e trimestre)", "", "CAC_S1", "Contrôle du premier semestre {an}"]), F(["^(Rapport|Rapport spécial|Attestation) des commissaires", "", "CAC", "Rapport des commissaires aux comptes {an}"]),
          F(["1er semestre|2e trimestre", "", "S1", "Premier semestre {an}"]), F(["1er trimestre", "", "T1", "Premier trimestre {an}"]), F(["3e trimestre", "", "T3", "Troisième trimestre {an}"]), F(["4e trimestre", "", "T4", "Quatrième trimestre {an}"]), F(["2e semestre", "", "S2", "Deuxième semestre {an}"]),
          F(["^Rapport annuel", "", "RA", "Rapport annuel {an}"]), F(["^Rapport de gestion", "", "RG", "Rapport de gestion {an}"]), F(["^Rapport d’activité", "etats_financiers", "AN", "Comptes {an}"]), F(["^Rapport d’activité", "", "ACT", "Rapport d’activité {an}"]), F(["^(États financiers|Comptes|Résultats financiers)", "", "AN", "Comptes {an}"]), F(["^Communiqué", "", "COM", "Communiqué"])]),
        normes: F([F(["ifrs", "Règle internationale (IFRS)"]), F(["syscohada", "Règle ouest-africaine (SYSCOHADA)"])]),
        exclus: F(["20250627_-_etats_financiers_-_exercice_2024_-_bidc.pdf"]),
        annees: F({ "20260612_-_rapport_dactivites_annuel_et_etats_financiers_-_exercice_2025_-_sicor_ci.pdf": "2024" })
      }),
      historiquePas: 20,
      comparerMax: 3,
      ancienneteMax: 1,
      nouvelles: F({ titre: "Nouvelle de la société", jours: 60, montrees: 1 }),
      partPlafond: 200,
      partNotes: F({ "SDSC|2025": "Le bénéfice a vraiment baissé : 785 millions en 2025 contre 21 069 en 2024, comptes de la société seule les deux années." }),
      partCoteMin: 0.5, lecturePhrases: 4 ,
      causeSeuil: 0.02 ,
      detteAlerte: 200 ,
      changeDit: 1e9 ,
      presMilieu: 0.05 ,
      plageMin: 3 ,
      solvabiliteMin: 11.5 ,
      reperes: F({ mine: "Mes opérations", sma20: "Moyenne de 20 séances", sma50: "Moyenne de 50 séances", vol: "Volumes", sr: "Support et résistance", y52: "Plus haut et plus bas sur un an", ytd: "Plus haut et plus bas depuis janvier", rsi: "RSI 14", fib: "Fibonacci", boll: "Bollinger" }),
      ordre: F({ validiteJours: 7, sens: F(["acheter", "vendre"]) }),
      remplace: F([F(["de ce titre", "de cette action"]), F(["de titres échangés", "d’actions échangées"])]),
      mots: F({
        onglets: "Parties de la fiche", favori: "Mettre {nom} dans mes favoris", retirer: "Retirer {nom} de mes favoris", favoriMis: "Ajouté à tes favoris", favoriRetire: "Retiré de tes favoris",
        coursDu: "Cours du {date}", cours: "Cours", aCetteDate: "au {date}", seance: "Dernière séance", variationInconnue: "variation pas encore dans Stone", depuisLe: "depuis le {date}", periodeDepuis: "{p} (depuis le {date})",
        pasCote: "Pas encore cotée", pasCoteTexte: "Aucun cours connu pour cette société. Si elle vient d’entrer en Bourse, il apparaîtra à sa première séance.",
        grapheAria: "Cours de {nom}. Glisser, survoler ou utiliser les flèches pour lire une date.", grapheAttente: "Chargement des cours", grapheErreur: "Les cours passés n’ont pas pu être chargés.", grapheVide: "Pas encore assez de séances pour tracer la courbe.",
        periodeCourte: "Cours connus depuis le {date} seulement.", periode: "Période",
        horsConnexion: "Hors connexion : derniers chiffres reçus.", coursAncien: "Pas d’échange depuis le {date} : la Bourse en est à la séance du {bourse}.",
        divise: "Action divisée par {ratio} le {date} : les cours d’avant sont ramenés à la même échelle.", regroupe: "{ratio} actions regroupées en une le {date} : les cours d’avant sont ramenés à la même échelle.",
        position: "Ma position", positionLecteur: "La position", action: "action", actions: "actions", positionNombre: "{n} {actions}", positionTexte: "{n} {actions}, {valeur}", hausse: "Hausse du cours", baisse: "Baisse du cours", stable: "Frais de ton achat", haussePru: "frais d’achat compris", recus: "Dividendes reçus", total: "Total",
        sansPosition: "Tu n’as pas cette action dans ce portefeuille.", enAttente: "En attente de cotation", ventesAPart: "Tes ventes déjà faites ne sont pas comptées ici.",
        pru: "Prix de revient par action", pruFrais: "dont {frais} de frais d’achat en tout, {sans} sans eux", poids: "Part dans le portefeuille", seanceGain: "Effet de la dernière séance", valeur: "Valeur",
        ordre: "Préparer un ordre", ordreSous: "Le message pour ta SGI", alerte: "Créer une alerte", historique: "Historique des cours",
        reperes: "Repères", reperesSous: "Moyennes, plus haut, plus bas, volumes", comparer: "Comparer", comparerSous: "Avec une autre société", ajouter: "Ajouter une opération",
        lectureSeule: "Lecture seule ici : ouvre un seul portefeuille actif pour ajouter une opération ou créer une alerte.",
        autres: "Autres sociétés", precedente: "Société précédente : {nom}", suivante: "Société suivante : {nom}", chercher: "Chercher",
        case_div: "Dividende net", case_per: NOMS.per, case_per_sous: NOMS.perDit, case_roe: NOMS.roe, case_roe_sous: NOMS.roeDit, case_part: "Part du bénéfice versée, brut", mot_div: "Ce que tu reçois, impôt déjà retiré, pour un particulier. Le taux dépend du pays de la société.", mot_part: "L’argent que la société sort, avant l’impôt.", calcule: "calculé", divisionPaye: "Ce que tu as payé", aucunAn: "aucun", pasCotee: "pas cotée", divInconnu: "pas encore dans Stone", attendu: "pas encore", projet: "Projet, pas encore approuvé.", calculeDit: "Stone a calculé ce brut avec le taux officiel de l’impôt.",
        secteur: "Secteur : {v}", bourse: "Bourse : {v}", legendeCases: "Le rond, c’est {nom}. Le petit trait, c’est le repère écrit dessous.", nonMesure: "Non mesuré", ceJour: "Ce jour", nonPublie: "pas de chiffre",
        dit_div: "Le dividende de {nom} rapporte environ *{p} par an* au cours du jour, impôt déjà retiré ({v} pour {cent} placés).",
        dit_per: "Au cours du jour, tu paies *{v}* pour *{un}* de bénéfice gagné en un an par {nom}. Plus c’est bas, moins l’action est chère face à ce que gagne la société.",
        dit_roe: "En {an}, {nom} a gagné *{p}* avec l’argent de ses actionnaires ({v} pour {cent}).",
        dit_part: "{nom} a versé *{p}* de son bénéfice de {an} à ses actionnaires, avant impôt ({v} sur {cent} gagnés). Elle garde le reste.",
        dit_partPlus: "{nom} a versé *{p}* de son bénéfice de {an}, avant impôt ({v} pour {cent} gagnés) : plus que son bénéfice, une partie vient de ses réserves.", dit_partZero: "{nom} n’a versé aucun dividende pour l’année {an}.", attente: "Chargement", brutInconnu: "Montant avant impôt inconnu", partPlus: "Plus que son bénéfice", nonCharge: "Pas chargé", divAConfirmer: "montant à confirmer", sourceComptes: "Comptes publiés jusqu’à {an}, relevés le {date}.", sourceDividende: "Dividendes relevés jusqu’à {an}, le {date}.", bulletin: "Le bulletin de la BRVM peut afficher un autre chiffre : il ne compte pas toujours le même bénéfice. Stone divise le cours par le bénéfice de {an} qui revient aux actionnaires.", non_attente: "Les comptes de {nom} arrivent.", non_charge: "Ce chiffre ne s’est pas chargé. Réessaie.", non_plus: "Même après impôt, {nom} a versé plus que son bénéfice de l’année {an}. Stone n’a pas trouvé le montant avant impôt dans un document publié : le pourcentage exact n’est donc pas écrit.", non_brut: "Le montant net est connu, mais Stone n’a pas trouvé dans un document publié le montant avant impôt du dividende de {nom}. Sans lui, la part du bénéfice versée ne se calcule pas.",
        dit_roePerte: "En {an}, {nom} a perdu *{p}* de l’argent de ses actionnaires ({v} sur {cent}).", enFrancs: "{v} pour {cent}",
        sansDividende: "Pas de dividende", dividendeAncien: "Rien de récent", dividendeException: "Exceptionnel", enPerte: "En perte", non_aucun: "Aucun dividende versé par {nom} n’est connu depuis 2015.", non_ancien: "Pour {nom}, le dernier dividende connu est celui de l’année {an} : trop ancien pour en tirer un chiffre d’aujourd’hui.", non_exception: "Pour {nom}, le dernier dividende connu, celui de l’année {an}, était exceptionnel : il ne dit pas ce que l’action rapporte chaque année.", non_perte: "{nom} a perdu de l’argent sur son dernier exercice connu : ce chiffre n’a pas de sens cette année-là.", non_ecarte: "Pour {nom}, le bénéfice est trop faible face au cours, ou trop ancien : ce chiffre ne voudrait rien dire.", non_compte: "Stone ne peut pas calculer ce chiffre pour {nom} : il lui manque un compte.",
        non_fonds: "Les fonds propres de {nom} sont négatifs : elle doit plus qu’elle ne possède. Une rentabilité n’a alors pas de sens.", fondsNegatifs: "Fonds propres négatifs",
        non_norme: "{nom} a changé de règle comptable : la rentabilité ne se compare pas entre ces deux années et ne se calcule pas.", regleChangee: "Règle changée",
        sonSecteur: "Son secteur", sonSecteurN: "{secteur}, {n} sociétés", lectureSuite: "Lire la suite", secteurSansChiffre: "Stone n’a pas encore ce chiffre pour assez de sociétés : pas de moyenne.", secteurRien: "La moitié des sociétés de son secteur, ou plus, n’a rien versé : pas de comparaison.", secteurRienCase: "Secteur : pas de comparaison", etDepuis: F({ titre: "Et depuis ?", mois: "Sur les {m} premiers mois de {an}", autre: "{periode}", hausse: "Bénéfice en hausse de {v}", baisse: "Bénéfice en baisse de {v}", stable: "Bénéfice presque stable ({v})", p_perte: "La société est passée en perte", p_perteDeNul: "La société est passée en perte", p_creusee: "Perte plus grande qu’un an avant", p_reduite: "Encore en perte, mais moins", p_benefice: "De nouveau en bénéfice", p_beneficeDeNul: "La société est en bénéfice", p_nul: "Résultat nul", p_nulDePerte: "La perte est effacée", base: "Comparé aux mêmes mois de {an}.", baseAutre: "Comparé à la même période de {an}.", rien: "Stone n’a pas encore les comptes de toute l’année {an}.", doc: "Voir le document", docs: "Voir les documents", documents: F({ 9: "3e trimestre", 6: "1er semestre", 3: "1er trimestre" }) }), secteurPetit: "Trop peu de sociétés comparables dans son secteur ({n}) pour une moyenne juste.", touteBourse: "Toute la Bourse", touteBourseN: "{n} sociétés",
        milieu: "Secteur et Bourse : la valeur du milieu, autant de sociétés au-dessus qu’en dessous.",
        cause: "Depuis fin {an}, {sens} parce que {raison}.", monte: "ça monte", descend: "ça baisse", bougePeu: "ne bouge presque pas", causeMonte: "monte", causeDescend: "baisse",
        causeBaisse: "Depuis fin {an}, {chose} a baissé de {p}. {cours} : {mesure} {sens}.", causeStable: "Depuis fin {an}, {chose} n’a presque pas changé. {cours} : {mesure} {sens}.", chose_div: "le dividende", chose_per: "le bénéfice",
        causeRebond: "Mais depuis fin {an}, {mesure} {sens}.", causeRemonte: "remonte", causeRedescend: "redescend",
        div_mesure: "le rendement", per_mesure: "le prix pour 1 " + SYM + " de bénéfice", causeCoursBaisse: "Le cours, lui, a baissé",
        causeCoursMonte: "Le cours, lui, a monté", causeCoursStable: "Le cours a peu bougé", causeCoursMoins: "Le cours a moins baissé", causeCoursPlus: "Le cours a baissé encore plus", causeCoursAutant: "Le cours a baissé autant",
        div_coursHaut: "le cours a monté plus vite que le dividende", div_coursBas: "le cours a baissé plus que le dividende", div_plus: "le dividende a monté plus vite que le cours", div_moins: "le dividende a baissé plus que le cours",
        per_coursHaut: "le cours a monté plus vite que le bénéfice", per_coursBas: "le cours a baissé plus que le bénéfice", per_plus: "le bénéfice a monté plus vite que le cours", per_moins: "le bénéfice a baissé plus que le cours",
        base_div: "Chaque année : le dividende de l’année, divisé par le cours de fin décembre.", base_per: "Chaque année : le cours de fin décembre, divisé par le bénéfice de l’année.", base_roe: "Bénéfice de l’année, divisé par l’argent des actionnaires.", base_part: "Dividende total de l’année, avant impôt, divisé par le bénéfice de l’année.", methode: "Comment c’est calculé",
        comptesAu: "Comptes relevés le {date}.", comptesDe: "comptes de {an}",
        aSavoirDette: "À savoir : ses dettes financières représentent {p} de ses fonds propres ({an}).",
        benefice: "Bénéfice", milliards: "Milliards de " + SYM, millions: "Millions de " + SYM, dividende: "Dividende par action", dividendeNet: "Net, en " + SYM, barresAria: "{nom} : {liste}",
        prochainDiv: "Prochain dividende", divEnCours: "Dividende détaché, pas encore versé", dernierDiv: "Dernier dividende versé", dernierDetache: "Dernier dividende", detacheSens: "Pour le recevoir, il fallait avoir l’action avant cette date.", divNet: "{montant} net", detachement: "détachement le {date}", detache: "détaché le {date}", paiement: "paiement le {date}", paye: "payé le {date}", sansPaiement: "date de paiement non publiée",
        pourToi: "Pour tes {n} {actions} : environ {montant} net.", calendrierAttente: "Lecture du calendrier des dividendes.", aucunDiv: "Aucun dividende annoncé pour l’instant.", annonceMontant: "{montant} net par action pour l’année {an} : la date n’est pas encore au calendrier.", annonceSans: "Un dividende est annoncé pour l’année {an} : Stone n’a pas encore le montant par action.", calendrierErreur: "Le calendrier des dividendes n’est pas disponible pour l’instant.",
        faceSecteur: "Face à son secteur", tousComptes: "Analyse détaillée", tousComptesSous: "Comptes, dettes, argent qui entre et sort, dividendes",
        comptesAttente: "Chargement des comptes publiés", comptesErreur: "Les comptes n’ont pas pu être chargés.", comptesAbsents: "Les comptes de cette société ne sont pas dans notre base pour l’instant.", comptesFermes: "Les comptes des sociétés ne sont pas ouverts sur un portefeuille partagé.",
        sansDate: "Date pas encore dans Stone", documentsPied: "Les derniers documents officiels publiés par la BRVM. Les plus anciens ne sont pas repris ici.", publieLe: "Publié le {date}", deuxRegles: "Deux présentations des mêmes comptes : choisis.", documentsAucun: "Aucun document publié connu pour cette société.", documentsErreur: "Les documents n’ont pas pu être chargés.", documentsAttente: "Chargement des documents", nouvelOnglet: "ouvre le PDF dans un nouvel onglet", aConfirmer: "type à confirmer",
        historiqueSous: "{nom}, {n} séances, les plus récentes d’abord", ouverture: "Ouverture", plusHaut: "Plus haut", plusBas: "Plus bas", volume: "Actions échangées", echange: "Montant échangé", estime: "environ {v}", plusDeSeances: "Voir {n} séances de plus", exporter: "Exporter pour Excel (CSV)", fourchette: "Plus haut et plus bas masqués : la source les donne en désaccord avec la clôture.", retard: "L’historique s’arrête au {date} : il se met à jour avec un peu de retard.",
        surCourbe: "Les voir sur la courbe", moyenne20: "Moyenne de 20 séances", moyenne50: "Moyenne de 50 séances", haut52: "Plus haut sur un an", bas52: "Plus bas sur un an", volumeJour: "Actions échangées, dernière séance", volumeMoyen: "En moyenne par jour, sur 20 séances", troisPasAssez: "pas assez de séances", simple: "Simple", avance: "Avancé", choixReperes: "Repères affichés", definition: "Définition : {nom}",
        lectureNote: "Lecture automatique des chiffres, ni prévision ni conseil.", aucuneOperation: "aucune sur cette période", achat: "achat", achats: "achats", vente: "vente", ventes: "ventes", operationsPartielles: "les plus anciennes ne sont pas affichées", operationsLecture: "lecture des plus anciennes en cours", operationsErreur: "les plus anciennes n’ont pas pu être lues", support: "bas {bas}, haut {haut}", supportDate: "bas {bas} le {jbas}, haut {haut} le {jhaut}", historiqueCourt: "historique trop court", fenetre: "Du {debut} au {fin}, {n} séances.", sourceCours: "Source : BRVM, cours de clôture.", monPrix: "mon prix {v}", niveauPru: "Mon prix", niveauHaut: "Haut", niveauBas: "Bas", niveauHaut52: "Haut 1 an", niveauBas52: "Bas 1 an", niveauHautAn: "Haut année", niveauBasAn: "Bas année", volumes: "Volumes", rsi: "RSI 14",
        secteurTitre: "Face à son secteur", rang: "{rang} sur {n}", premier: "1er", premiere: "1re", enieme: "e", mediane: "Au milieu du secteur : {v}", comparerListe: "Comparer avec les mieux placées", mesureChoix: "Chiffre comparé", auCours: "Au cours du {date}.", coursAncienDe: "{nom} : au cours du {date}.", auxComptes: "Comptes de l’année {an} ou, à défaut, les derniers publiés.", sansMesure: "Non mesuré : {liste}.",
        comptesTitre: "Analyse détaillée", enBref: "En bref", pourquoi: "Pourquoi ce classement", reserve: "Sous réserve : {texte}", attention: "Attention : {texte}", dernierResultat: "Dernier résultat publié", tendanceFond: "Tendance de fond", tendanceFondSous: "signaux de plusieurs années", derniere: "Dernière publication", publieeLe: "publiée le {date}", autreResultat: "La part versée se calcule parfois sur un autre résultat que le bénéfice affiché (avec ou sans la part des autres actionnaires des filiales).", milieuCritere: "Le point : cette société. Le trait : la société du milieu.", sensCritere: "À gauche, c’est moins favorable ; à droite, plus favorable.", alerteNon: "Pas d’alerte « {nom} »", alerteNonAnnees: "{nom} : non, sur les années complètes", alerteSousSeuil: "{nom} : sous le seuil d’alerte", alerteSansDonnee: "{nom} : pas mesuré", signeNon: "Pas encore de signe « {nom} »", diverge: "Les deux lectures divergent : la tendance de fond ne tient pas compte du dernier résultat.", source: "Source : {texte}",
        anneeParAnnee: "Année par année", chiffreChoix: "Chiffre affiché", criteres: "Les critères, un par un", testPasse: "Le test sur le passé, 2018 à 2025", calcul: "Le calcul", autresConcernees: "Aussi concernées", aucuneAutre: "Aucune autre société.", valeurCritere: "Valeur : {v}", nonFranchi: "seuil non franchi",
        lecture: "Lecture des chiffres", chiffres: "Les chiffres", banque: "Fiche banque", banqueAutres: "Banque : autres chiffres",
        argentTitre: "Dettes et trésorerie", dettes: "Dettes", dettesSous: "{f} empruntés pour 100 " + SYM + " d’argent des actionnaires, fin {an}.", dettesNegatif: "Fin {an}, ses dettes dépassaient tout ce qu’elle possédait : ses pertes avaient mangé tout l’argent des actionnaires. C’est le dernier bilan que Stone a pu lire.", argentActivite: "Flux d’activité", argentActiviteSous: "l’argent que son métier a fait entrer, moins celui qu’il a fait sortir.", argentInvesti: "Investissements", argentInvestiSous: "machines, immeubles, sociétés : − quand elle achète, + quand elle vend.", argentFinance: "Financement", argentFinanceSous: "+ quand elle emprunte, − quand elle rembourse ou paie des dividendes.", argentFin: "En caisse", argentFinSous: "ce qui reste fin {an}, après avoir retiré ce qu’elle doit à court terme à sa banque.", argentFinNegatif: "Sous zéro : ses découverts à la banque dépassent l’argent qu’elle a.", argentChange: "Le reste de l’écart de caisse ({v}) vient surtout du change des monnaies étrangères.",
        argentAvant: "En {an} : {v}.", argentLuPaye: "En {an}, l’argent de son activité a suffi à payer ses investissements.", argentLuPasPaye: "En {an}, l’argent de son activité n’a pas suffi à payer ses investissements : le reste vient de sa caisse ou d’emprunts.", argentLuNegatif: "En {an}, son activité a fait sortir plus d’argent qu’elle n’en a fait entrer. Cela peut arriver même avec un bénéfice, par exemple quand des clients n’ont pas encore payé.", argentGroupe: "Chiffres du groupe : la société et ses filiales.", argentAbsent: "L’argent qui entre et qui sort : Stone n’a pas encore ce tableau pour cette société.", milliardMot: "milliard", milliardsMot: "milliards", millionsMot: "millions",
        solvabilite: "Solvabilité", solvabiliteSous: "son coussin de sécurité en cas de coup dur, comparé à ses risques.", plancherDit: "Chiffre exact non publié.", solvabiliteMin: "Minimum exigé : {v}.", plusDe: "plus de", souffrance: "Prêts mal remboursés", souffranceSous: "« créances en souffrance », sur 100 " + SYM + " prêtés.", risque: "Coût des impayés", risqueSous: "« coût du risque » : ce que les impayés lui ont coûté dans l’année, pour 100 " + SYM + " prêtés.", risqueRepris: "cette année, elle a repris de l’argent mis de côté avant, pour 100 " + SYM + " prêtés.", fondsBanque: "Argent des actionnaires", fondsBanqueSous: "« fonds propres », pour 100 " + SYM + " de tout ce que la banque possède.", fraisBanque: "Frais", fraisBanqueSous: "« coefficient d’exploitation » : ce qu’elle dépense pour gagner 100 " + SYM + ".",
        banqueMieuxLigne: "Milieu des banques cotées : {v}. Ici, c’est mieux.", banqueMoinsLigne: "Milieu des banques cotées : {v}. Ici, c’est moins bien.", banqueEgalLigne: "Milieu des banques cotées : {v}. Ici, c’est presque pareil.", banquePlage: "Les {n} banques où ce chiffre est connu vont de {a} à {b}.", banquePlageBas: "C’est le plus bas des {n} banques où ce chiffre est connu.", banquePlageHaut: "C’est le plus haut des {n} banques où ce chiffre est connu.", banqueDessus: "Son coussin de sécurité dépasse le minimum exigé.", banqueDessous: "Son coussin de sécurité est sous le minimum exigé.", banqueFace: "Face aux autres banques cotées : {l}.", banqueMieux: "mieux placée sur {l}", banqueMoins: "moins bien placée sur {l}", banqueNoms: F({ risque: "le coût des impayés", fonds: "l’argent des actionnaires", frais: "les frais" }), banqueEt: " et ", banqueAnnee: "Chiffre de {an}.", banqueCalcule: "Calculé par Stone.", pasTrouve: "pas publié", banqueNote: "Une banque ne se juge pas sur ses dettes : les dépôts de ses clients sont des dettes. C’est normal : les recevoir est son métier.", banqueNotePas: "« Pas publié » : absent des documents que nous avons lus.", tendance: "Tendance du cours", dividendesVerses: "Dividendes versés", exercice: "Année", brut: "Brut", net: "Net", dividendesNote: "Par action, ramenés à la même échelle après une division. Brut : ce que la société sort. Net : ce que tu reçois, impôt déjà retiré.", aucunVerse: "Aucun dividende connu depuis 2015.",
        plusLoin: "Pour aller plus loin", theorique: "Le calcul du cours théorique", ancre1: "Dividende net ÷ rendement visé", ancre2: "Bénéfice par action × prix visé", moyenneTheo: "Cours théorique, la moyenne", ecartTheo: "Prix comparé au cours théorique", score: "Score à points", scoreTexte: "Un autre calcul que le classement : les deux peuvent différer. Points en plus, alertes ; points en moins, signaux favorables.", scoreVide: "Aucun signal.", aSavoir: "À savoir sur ces chiffres", qualite: "Qualité des données : {texte}.", rienOuvert: "rien à signaler", siege: "Siège : {pays}, risque pays {note} sur 5.", dejaAlerte: "Était-elle déjà en alerte ?",
        version: "Depuis la dernière version", versionSous: "{n} sociétés ont changé depuis le {date}", versionUne: "Une société a changé depuis le {date}", versionZero: "Aucun changement depuis le {date}", versionElle: "{avant}, puis {apres}", toutesSocietes: "Toutes les sociétés", toutesSocietesSous: "La carte, les signaux et la méthode",
        ordreTitre: "Préparer mon ordre", acheter: "Acheter", vendre: "Vendre", sensAria: "Acheter ou vendre", depuis: "Depuis", sgiAChoisir: "SGI à choisir dans Réglages", societe: "Société", nombre: "Nombre d’actions", echangees: "{n} échangées par jour", detenues: "Tu en as {n}", prixMax: "Prix maximum", prixMin: "Prix minimum", dernierCours: "Dernier cours : {v}", jusquau: "Valable jusqu’au",
        totalFrais: "Total avec les frais", totalSans: "Total sans les frais", recevrais: "Tu recevrais, frais retirés", recevraisSans: "Tu recevrais, avant les frais", fraisEstimes: "Frais estimés : {v}", fraisEstimesTarif: "Frais, tarif de ta SGI : {v}", fraisInconnus: "Frais non comptés : Stone les apprend de tes opérations, une fois ta SGI choisie.", disponible: "Disponible : {v}", manque: "Il te manque {v}.", tropVendre: "Tu n’as que {n} {actions} dans ce portefeuille.", grosVolume: "C’est plus que ce qui s’échange en un jour : ton ordre peut prendre plusieurs séances.",
        incomplet: "Écris un nombre d’actions entier et un prix, par exemple 1 500.", datePassee: "Choisis une date à venir.", message: "Message pour ma SGI", copier: "Copier le message", copie: "Message copié", copieImpossible: "Copie impossible ici : sélectionne le texte du message.", passe: "Je l’ai passé", rien: "Stone n’envoie rien : c’est toi qui transmets l’ordre à ta SGI.",
        texteAcheter: "Bonjour, merci d’acheter {n} {actions} {nom} ({code}) au prix maximum de {prix}, ordre valable jusqu’au {date}.", texteVendre: "Bonjour, merci de vendre {n} {actions} {nom} ({code}) au prix minimum de {prix}, ordre valable jusqu’au {date}.",
        choisirPf: "Quel portefeuille ?", choisirPfTexte: "Un ordre part d’un seul portefeuille, chez une seule SGI."
      })
    }),
    dividendes: F({
      blocs: F(["total", "mois", "prochains", "recus", "aEnregistrer", "surveiller", "calendrier", "source"]),
      prochains: 4, recus: 3,
      horizonJours: 365, rapprocheJours: 120, retardJours: 45,
      sansPaiementJours: 30,
      fragiles: F(["ROUGE"]), aSurveiller: F(["ORANGE"]),
      mots: F({
        titre: "Dividendes", attendus: "Attendus dans les 12 prochains mois, net", aucunAttendu: "Aucun dividende attendu pour l’instant : Stone n’en voit ni d’annoncé ni de probable pour tes actions.", sansAction: "Tes dividendes apparaîtront ici quand tu auras des actions.",
        moisAria: "Dividendes attendus, mois par mois", moisVide: "rien d’attendu", moisVideLong: "Rien d’attendu ce mois-là.", moisAttendu: "{mois}, attendu, net", societeUne: "1 société, touche un mois pour le lire", societesN: "{n} sociétés, touche un mois pour le lire", tousMois: "Les 12 mois", deA: "{debut} à {fin}", attente: "Lecture du calendrier des dividendes", erreur: "Le calendrier des dividendes ne se charge pas pour l’instant.", indisponible: "Le calendrier des dividendes n’est pas disponible pour l’instant.",
        prochains: "Prochains", estime: "D’après l’an dernier", vers: "Vers {mois}", versEstime: "Vers {mois}, d’après l’an dernier", retard: "Attendu vers {mois}, pas encore publié",
        detacheSansDate: "Détaché le {date}, paiement pas encore daté", detacheNonLu: "Détaché le {date}, date de paiement non lue par Stone", calendrierNonLu: "Stone n’a pas pu lire le calendrier. Des dates peuvent manquer.", detachement: "Détachement le {date}", paiement: "Paiement le {date}", voirTout: "Voir les {n}", voirMoins: "Voir moins",
        recus: "Reçus", aucunRecu: "Aucun dividende enregistré pour l’instant.", sansSociete: "Sans société",
        aEnregistrer: "À enregistrer", aEnregistrerUn: "1 dividende à confirmer", aEnregistrerN: "{n} dividendes à confirmer",
        surveiller: "À surveiller", fragileUn: "1 dividende fragile", fragileN: "{n} dividendes fragiles", surveilleUn: "1 à surveiller", surveilleN: "{n} à surveiller", rienASurveiller: "Rien de fragile parmi {n}", rienEvalue: "Pas encore d’avis sur tes sociétés",
        surveillerIntro: "Un dividende est fragile quand la société verse beaucoup par rapport à ce qu’elle gagne ou à ses réserves.", surveillerSuite: "Voir toute la couverture",
        calendrier: "Calendrier", calendrierUn: "1 date à venir", calendrierN: "{n} dates à venir", calendrierZero: "Aucune date publiée pour l’instant", calendrierTitre: "Calendrier des dividendes",
        aVenir: "À venir", passes: "Déjà détachés, sur 12 mois", suivi: "Suivi", parAction: "Net par action", soit: "soit {montant} par action d’aujourd’hui", detacheLe: "Détaché le {date}", payeLe: "payé le {date}", paiementInconnu: "date de paiement pas encore publiée", aucuneDate: "Aucune date publiée pour tes actions et celles que tu suis.",
        vieux: "Le calendrier n’a pas été mis à jour depuis le {date} : des dividendes publiés depuis peuvent manquer.",
        net: "{montant} net", combien: "{n} actions × {montant} net", combienUn: "1 action × {montant} net", echelle: "Montant ramené à l’action d’aujourd’hui : elle a été divisée par {rapport} le {date}.", echelleAttribution: "Montant ramené à l’action d’aujourd’hui, après l’attribution d’actions du {date}.",
        ouEstime: "Ce n’est qu’une estimation : la société n’a encore rien publié. Son dernier dividende a été détaché le {ex}.", ouEstimePaye: "Ce n’est qu’une estimation : la société n’a encore rien publié. Son dernier dividende a été détaché le {ex} et payé le {pay}.",
        ouAnnonce: "Date publiée par la BRVM.", limite: "Pour toucher ce dividende, il faut avoir tes actions avant le {date}, jour du détachement.", droitAcquis: "Le détachement a eu lieu le {date} : ce dividende te revient, même si tu vends.",
        voirSociete: "Voir {nom}"
      })
    }),
    plan: F({
      suivi: F(["entete", "mois", "verse", "rattrapages", "bouton", "rappel"]), mene: F(["projection", "courbe", "legende", "durees", "hypothese", "objectif"]),
      montants: F([25000, 50000, 100000]),
      durees: F([1, 5, 10]), dureeDefaut: 10, pasRattrapage: 500,
      horizons: F([5, 10, 20]), horizonDefaut: 10, tauxDefaut: 8, tauxMax: 20, pointsParAn: 4,
      jourDefaut: 5, jourMax: 28, pasRythme: 100, rythmeMoisMin: 3, operationsMax: 5000,
      arrondis: F([F([1000000, 100000]), F([100000, 10000]), F([0, 1000])]),
      graphe: F({ hauteur: 176, marge: 46 }),
      mots: F({
        titre: "Mon plan", vues: "Mon plan", suivi: "Mon suivi", mene: "Où ça mène", sousLigne: "Mes versements, mois par mois",
        jeVerse: "Je verse {montant} par mois", modifier: "Modifier", tenus: "{n} mois tenus sur {total}", tenu: "1 mois tenu sur {total}", aucunTenu: "Ton plan commence", rienEncore: "Le premier mois se remplira avec ton versement.",
        rien: "Rien", aVenir: "À venir", pause: "Voulu", avant: "–", anneePrec: "Année précédente", anneeSuiv: "Année suivante",
        ariaVerse: "{mois} : {montant} versés", ariaPartiel: "{mois} : {montant} versés sur {prevu}", ariaRien: "{mois} : rien de versé", ariaVoulu: "{mois} : mois laissé de côté", ariaRattrape: "{mois} : rattrapé", ariaEnCours: "{mois} : rattrapage en cours", ariaAVenir: "{mois} : à venir",
        verseAnnee: "Versé cette année", verseEn: "Versé en {annee}", verseDepuis: "Versé depuis {mois}", prevu: "Prévu à fin {mois} : {montant}", rienDePrevu: "Rien de prévu avant fin {mois}", barreAria: "Versé par rapport au prévu",
        rattrapageLigne: "Rattrapage de {mois}", rattrapageReste: "Encore {montant} à rattraper", rattrape: "Rattrapé",
        jaiVerse: "J’ai versé en {mois}", autreVersement: "Ajouter un autre versement", choisirPortefeuille: "Ouvre un seul portefeuille pour ajouter un versement.",
        rappel: "Me le rappeler", rappelJour: "Le {jour} de chaque mois", rappelOu: "Le rappel arrive dans la cloche de l’application.",
        debutTitre: "Combien veux-tu verser chaque mois ?", debutTexte: "Même un peu : ce qui compte, c’est de continuer. Tes vrais versements se rangent tout seuls, mois par mois.", debutFait: "En {annee}, tu as déjà versé {montant}.", montant: "Montant par mois, en {symbole}", exemple: "Ex. 50 000", commencer: "Commencer mon plan",
        manque: "{mois} : rien de versé", manqueTexte: "Ça arrive. Un mois manqué n’arrête pas ton plan.", partiel: "{mois} : {montant} versés", partielTexte: "Il manque {reste} sur les {prevu} prévus. Ça arrive.", verse: "{mois} : {montant} versés", vouluTitre: "{mois} : laissé de côté", vouluTexte: "Tu l’as voulu ainsi. Ce mois ne compte plus.", avenirTitre: "{mois} : pas encore versé", avenirTexte: "Tu as jusqu’à la fin du mois.",
        enCoursTitre: "{mois} : rattrapage en cours", enCoursTexte: "{fait} rattrapés sur {total}. Ce que tu verses en plus du montant prévu compte tout seul.", rattrapeTitre: "{mois} : rattrapé", rattrapeTexte: "Tes versements en plus ont comblé ce mois.",
        ajoute: "J’avais versé, je l’ajoute", ajouteSous: "Un versement oublié", rattraper: "Je rattrape {mois}", voulu: "C’était voulu", vouluSous: "Ce mois ne compte plus", recompter: "Le compter de nouveau", recompterSous: "Il revient dans ton plan", arreter: "Arrêter ce rattrapage", arreterSous: "Le mois redevient à rattraper",
        enUneFois: "{montant} de plus, en une fois", pendant: "{montant} de plus pendant {n} mois", pendantPuis: "{montant} de plus pendant {n} mois, puis {reste}", dureeAria: "Rattraper en combien de mois", uneFois: "1 mois", nMois: "{n} mois", voirOperations: "Voir mes opérations",
        reglages: "Régler mon plan", depuis: "Compter depuis", depuisMois: "Mois de départ", depuisAnnee: "Année de départ", nouveauMontant: "Un nouveau montant compte à partir de {mois}. Les mois passés ne changent pas.", jour: "Jour du rappel", taux: "Ce que la Bourse donnerait par an, en %", tauxNote: "Une hypothèse, rien ne la garantit. Mets 0 pour ne compter que tes versements.", enregistrer: "Enregistrer", arreterPlan: "Arrêter mon plan", arreterConfirme: "Arrêter ton plan ? Tes versements restent dans tes opérations ; seuls le montant prévu et tes choix sont oubliés.", ouiArreter: "Oui, arrêter", annuler: "Annuler",
        fait: "C’est noté.", encours: "Enregistrement…", echec: "Ce n’est pas enregistré. Vérifie ta connexion, puis réessaie.", arrete: "Ton plan est arrêté.", change: "Ton plan a changé sur un autre appareil. Le voici à jour.", coupe: "La connexion a coupé. Vérifie ton plan, le voici relu.", autreCompte: "Ce n’est pas le même compte Google. Recharge la page. Rien n’a été modifié.", montantFaux: "Écris un montant en chiffres, supérieur à zéro.", tauxFaux: "Écris un pourcentage entre 0 et {max}.", departFaux: "Choisis un mois de départ qui n’est pas dans le futur.",
        attente: "Lecture de ton plan", erreur: "Ton plan ne se charge pas pour l’instant.", illisible: "Ton plan gardé ne se lit plus. Rien n’a été modifié. Écris-nous.", lecteur: "Lecture seule : le plan appartient à la personne qui partage ce portefeuille.", incomplet: "Tes opérations les plus anciennes ne sont pas toutes lues : un mois peut manquer.",
        dansTemps: "Dans {temps}, à mon rythme réel", dansPrevu: "Dans {temps}, si je tiens mon plan", an: "1 an", ans: "{n} ans", etMois: "{ans} et {n} mois", moisSeuls: "{n} mois", aujourdhui: "Aujourd’hui",
        partant: "En partant de ce que j’ai, avec {rythme} par mois", rythmeSource: "C’est ma moyenne sur {n} mois finis. Mon tout premier versement et mes retraits ne sont pas comptés.", grapheAria: "Ton portefeuille dans le temps, avec et sans gain. Glisser ou utiliser les flèches pour lire une date.", siDonne: "Bourse à {taux}", siRien: "Sans gain :",
        hypothese: "{taux} par an est une hypothèse. Rien ne le garantit.", changer: "Changer l’hypothèse", horizon: "Dans combien d’années", sansCours: "Ton avancement reviendra avec les cours.", incompletDivision: "Une division d’actions est à prendre en compte : ce chiffre est provisoire.", incompletValeur: "Une action n’a pas de cours : la projection part d’une valeur incomplète.",
        relier: "Relier à mon objectif", relierVide: "Choisir ce que je vise", atteint: "{nom} : déjà atteint", versDate: "{nom} : vers {date}", horsPortee: "{nom} : pas encore atteint dans {n} ans",
        objectifs: "Mes objectifs", creer: "Créer", surTotal: "{valeur} sur {cible}", combienVerser: "Combien verser pour y arriver", pourYArriver: "Pour y être en {date} : {montant} par mois sans aucun gain", pourYArriverTaux: ", {montant} si la Bourse donne {taux}", ceMois: "C’est pour ce mois-ci : il reste {montant}.", tempsPasse: "La date visée est passée. Tu peux la changer.",
        aucunObjectif: "Une somme, une date : dis ce que tu vises, et suis ton avancée.", autrePortefeuille: "Ouvre {nom} pour voir l’avancée.", objAtteint: "Objectif atteint.", limiteObjectifs: "Tu as {n} objectifs, le maximum. Archive-en un pour en créer un autre.",
        nouvelObjectif: "Nouvel objectif", modifierObjectif: "Modifier l’objectif", nom: "Nom", nomExemple: "Ex. Études des enfants", cible: "Montant visé, en {symbole}", cibleExemple: "Ex. 5 000 000", moisVise: "Mois visé (facultatif)", mois: "Mois", annee: "Année", portefeuille: "Portefeuille", vueEnsemble: "Vue d’ensemble", archiver: "Archiver", archiverConfirme: "Archiver cet objectif ? Il disparaîtra de ta liste.", ouiArchiver: "Oui, archiver", suivreIci: "Suivi avec mon plan", suivre: "Le suivre avec mon plan"
      })
    }),
    operations: F({
      moisMontres: 3,
      moisDePlus: 6,
      doublonsVisibles: 3,
      avisSecondes: 10,
      types: F([F(["ACHAT", "Achat"]), F(["VENTE", "Vente"]), F(["DIVIDENDE", "Dividende"]), F(["APPORT", "Versement"]), F(["RETRAIT", "Retrait"]), F(["AUTRE", "Autre"])]),
      autres: F([
        F(["souscription", "Souscription", "Des actions achetées à l’introduction en bourse d’une société.", "ACHAT", true]),
        F(["offertes", "Actions offertes", "La société t’a donné des actions, sans rien payer.", "FRACTIONNEMENT", false]),
        F(["fractionnement", "Fractionnement", "Une action est partagée en plusieurs, ton argent ne change pas.", "FRACTIONNEMENT", false]),
        F(["frais", "Frais de compte", "Ce que ta SGI prélève pour tenir ton compte, hors achats et ventes.", "FRAIS", false])
      ]),
      filtres: F([F(["ALL", "Tout"]), F(["ATTENTE", "En attente"]), F(["ACHAT", "Achats"]), F(["VENTE", "Ventes"]), F(["DIVIDENDE", "Dividendes"]), F(["APPORT", "Versements"]), F(["RETRAIT", "Retraits"]), F(["FRAIS", "Frais"]), F(["SPLIT", "Autres"]), F(["TWIN", "Doublons probables"])]),
      noms: F({ ACHAT: "Achat", VENTE: "Vente", DIVIDENDE: "Dividende", APPORT: "Versement", RETRAIT: "Retrait", FRAIS: "Frais de compte", SPLIT: "Fractionnement", IPO: "Souscription" }),
      exemple: F({ verse: 500000, lignes: F([F(["Société A", 210000, 12.4]), F(["Société B", 184000, 8.1]), F(["Société C", 121000, -3.2])]), argent: 32000, courbe: F([0, 1.2, 0.6, 2.4, 3.1, 2.7, 4.6, 5.2, 6.9, 6.4, 8.2, 9.4]) }),
      mots: F({
        titre: "Opérations", ajouter: "Ajouter", ajouterAria: "Ajouter une opération", filtrer: "Filtrer les opérations", compte: "Compte", action: "action", actions: "actions",
        vide: "Aucune opération pour l’instant.", videTexte: "Importe le relevé de ta SGI (ta société de bourse), ou ajoute une opération à la main.",
        partiel: "Compteurs et doublons calculés sur les {n} opérations chargées, sur {total}.", lecteurPartiel: "Tu vois les {n} opérations les plus récentes, sur {total}.",
        plus: "Voir les mois précédents", plusCharge: "Chargement…", plusErreur: "La suite ne se charge pas pour l’instant. Rien n’a changé.", tout: "Tout est affiché.",
        doublon: "Doublon probable, déjà saisi le {date}", doublonJour: "Doublon probable, déjà saisi ce jour-là", doublonRegle: "Même type, même montant, à quelques jours près. Ouvre une ligne pour l’annuler si elle est en trop.", depasse: "Plus d’actions vendues que détenues à cette date",
        ensemble: "Tous tes portefeuilles. Pour ajouter ou annuler une opération, ouvre un seul portefeuille.", choisir: "Choisir un portefeuille",
        importer: "Importer un relevé de ma SGI", exporter: "Exporter mes opérations", annulees: "Opérations annulées", annuleesSous: "Tu peux les rétablir",
        attenteTitre: "Dividendes à confirmer", attenteTexte: "Tu avais ces actions la veille du détachement. Compare avec ton relevé, puis enregistre.", attenteLigne: "{n} actions, {par} net chacune", verseLe: "versé le {date}", sansPaiement: "détaché le {date}, paiement non daté", enregistrer: "Enregistrer", toutEnregistrer: "Tout enregistrer ({n})",
        attentePlusTard: "{n} de plus à venir après leur paiement.", plusTard: "{n} à venir : dividende détaché, pas encore payé.", attenteErreur: "Le calendrier des dividendes ne répond pas pour l’instant. Tu peux saisir le dividende à la main.", attenteVide: "Aucun dividende à confirmer.",
        date: "Date", quantite: "Actions", prix: "Prix d’une action", frais: "Frais", fraisEstimes: "Frais estimés", total: "Total payé", recu: "Reçu", montant: "Montant", brut: "Avant impôt", portefeuille: "Portefeuille", rapport: "Rapport", rapportValeur: "1 pour {n}",
        corriger: "Corriger", retirer: "Annuler cette opération", retablir: "Rétablir", auto: "Ajouté par Stone d’après l’avis de la BRVM : il change ton nombre d’actions, il ne s’annule pas ici.",
        retirerQuestion: "Annuler cette opération ?", retirerTexte: "Tes chiffres seront recalculés. Elle reste dans « Opérations annulées » et tu peux la rétablir.", retirerOui: "Oui, l’annuler", garder: "Garder",
        corrigerQuestion: "Corriger cette opération ?", corrigerTexte: "Stone l’annule, puis ouvre la saisie déjà remplie. Si tu t’arrêtes en route, tu peux rétablir l’ancienne.", corrigerOui: "Oui, la corriger", retireeTexte: "Cette opération n’est plus dans tes chiffres.",
        corrigerEnCours: "L’ancienne opération est annulée. Enregistre la bonne, ou rétablis l’ancienne.", retablirAncienne: "Rétablir l’ancienne",
        annuleesTexte: "Rien n’est effacé : une opération annulée sort de tes chiffres et peut y revenir.", annuleesVide: "Aucune opération annulée.", annuleesErreur: "La liste ne se charge pas pour l’instant. Rien n’a changé.", annuleesAttente: "Chargement de la liste", retireeLe: "annulée le {date}", annuleesPartiel: "{n} affichées sur {total}, les plus récentes.",
        exportTexte: "Le fichier est fabriqué sur ton appareil, rien n’est envoyé ailleurs.", format: "Format", exportBouton: "Créer le fichier", exportEncore: "Télécharger à nouveau", exportEnsemble: "Ouvre un seul portefeuille pour exporter.",
        quoi: "Type d’opération", autreQuoi: "Quelle opération ?", sur: "Sur", sansSgi: "SGI à choisir", societe: "Société", nombre: "Nombre d’actions", coursDuJour: "Cours du jour", coursDu: "Cours du {date}", utiliser: "Mettre {cours}", sansCours: "Les cours ne sont pas là : recharge la page pour choisir une société.",
        fraisCalcules: "Calculés pour ta SGI", fraisTarif: "D’après le tarif de ta SGI", fraisAMoi: "Saisis par toi", fraisSansSgi: "Choisis ta SGI pour les calculer", totalAchat: "Total", totalVente: "Tu reçois", montantRecu: "Montant reçu", montantBrut: "Avant impôt, facultatif", datePaiement: "Date de paiement", montantVerse: "Montant versé", montantRetire: "Montant retiré", montantFrais: "Montant prélevé",
        aideDividende: "Écris ce qui est arrivé sur ton compte, impôt déjà retiré, à la date où l’argent est arrivé.", aideApport: "De l’argent que tu ajoutes sur ton compte de bourse.", aideRetrait: "De l’argent que tu sors de ton compte de bourse.",
        rapportFraction: "Une action devient", rapportOffertes: "Pour une action, tu en as maintenant", rapportUnite: "actions", rapportAide: "Écris 10 si une action est partagée en dix. Ton prix moyen est divisé d’autant.", rapportOffertesAide: "Une action offerte pour une détenue : écris 2. Pour un autre partage (une offerte pour cinq, par exemple), Stone ne sait pas encore l’enregistrer.",
        exNombre: "20", exPrix: "3 900", exMontant: "150 000", exRapport: "10",
        enregistrement: "Enregistrement…", quandMeme: "Enregistrer quand même", brouillon: "Ta saisie en cours a été gardée.", zero: "Repartir de zéro", saisirAutre: "Saisir une autre opération", voirOperations: "Voir mes opérations", fait: "Opération enregistrée",
        enregistre: "Enregistré : {quoi}.", enregistree: "Opération enregistrée.", enregistreeDans: "Opération enregistrée dans {nom}.", nonConfirme: "Enregistrement non confirmé dans {nom}. Regarde dans Opérations avant de recommencer.", annuler: "Annuler", annule: "Opération annulée.", fermerAvis: "Fermer ce message",
        importerCourt: "Importer un relevé", importerSous: "CSV, Excel, PDF ou photo de ta SGI", avis: "Lire un avis d’opéré", avisSous: "Le papier de ta SGI après un achat ou une vente",
        horsLigne: "Pas de connexion. Tu peux préparer, l’envoi attendra le réseau.", horsLigneListe: "Pas de connexion. Tu vois les dernières données chargées.",
        importTitre: "Importer un relevé", avisTitre: "Lire un avis d’opéré", importTexte: "Choisis le relevé de ta SGI, en CSV ou en Excel. Il est lu sur ton appareil, sans envoi.", importTexte2: "Un PDF ou une photo marche aussi. Rien ne s’ajoute avant ton accord.",
        avisTexte: "Choisis la photo ou le PDF reçu après ton ordre. Tu vérifies tout avant d’ajouter.", fichier: "Choisir un fichier", photo: "Choisir une photo ou un PDF", changerFichier: "Changer de fichier", main: "Je préfère saisir à la main",
        accordDonne: "Lecture par un service extérieur", accordDonneSous: "Tu as donné ton accord", accordRetirer: "Retirer", accordRetire: "Accord retiré. Plus rien ne part sans un nouveau oui, et les lectures gardées sont effacées.", accordErreur: "Ton choix n’a pas pu être enregistré. Réessaie.", accordAttente: "Retrait en cours…",
        lireTitre: "Lire mon relevé", lireAvisTitre: "Lire mon avis d’opéré", lireGrand: "Ton relevé est lu par un service extérieur", lireAvisGrand: "Ton avis est lu par un service extérieur",
        lireTexte: "Ce document contient ton nom et tes numéros de compte. Pour reconnaître tes opérations, Stone l’envoie à Anthropic, un service d’intelligence artificielle situé hors de la zone UEMOA. Stone ne garde pas le document.", lireTexte2: "Rien n’est enregistré avant que tu aies tout vérifié.",
        cacher: "Cacher ce que je veux", cacherSous: "Nom, numéro de compte, avant l’envoi", cacherChoisir: "Choisir", cacherFait: "{n} zone cachée", cacherFaits: "{n} zones cachées", cacherPdf: "Possible sur une photo, pas sur un PDF",
        changerAvis: "Changer d’avis", changerAvisSous: "Quand je veux, ici, dans « Importer un relevé »", accord: "D’accord, lire mon relevé", accordAvis: "D’accord, lire mon avis", accordRetenu: "Stone retient ton accord pour les prochaines lectures.",
        cacheTitre: "Cacher ce que je veux", cacheTexte: "Passe le doigt sur ce que tu veux cacher. Le noir fait partie de l’image envoyée.", cacheHaut: "Cacher le haut", cacheBas: "Cacher le bas", cacheEffacer: "Tout montrer", cacheImage: "Ton document. Glisse pour cacher une zone.", cacheAttente: "Ouverture de l’image",
        lecture: "Lecture en cours", lectureTexte: "Vingt à quarante secondes en général. Garde cette page ouverte.", controle: "Vérification du relevé", controleTexte: "Stone compare chaque ligne avec ton portefeuille.",
        verifier: "Vérifier avant d’ajouter", trouvee: "{n} opération trouvée", trouvees: "{n} opérations trouvées", aucuneTrouvee: "Aucune opération trouvée", rienAjoute: "Rien n’est encore ajouté.",
        dejaSans: "Déjà importée.", dejaPeutEtre: "Tu as déjà noté une opération pareille, le {date}.", dejaPeutEtreSans: "Tu as déjà noté une opération pareille.", dejaDeux: "Coche si ce sont deux opérations.", dejaTitre: "Déjà enregistrées ({n})", dejaTexte: "Elles sont dans ton portefeuille : les ajouter ferait un doublon.", attendUne: "{n} opération attend sa société. Les autres s’ajoutent sans attendre.", attendN: "{n} opérations attendent leur société. Les autres s’ajoutent sans attendre.", choisirSociete: "Choisir la société", societeInconnue: "Société non reconnue, à choisir", illisible: "{n} ligne illisible", illisibles: "{n} lignes illisibles", illisibleTexte: "Le solde ne peut pas être vérifié. Ajoute-les à la main, ou corrige le fichier.",
        devise: "Ce relevé est en {a}, ton compte en {b}", deviseTexte: "Les montants sont lus tels quels, sans conversion.", soldeOk: "Tout est repris", soldeOkTexte: "Après l’ajout, tu auras {montant} d’espèces, comme sur ton relevé.", soldeAutre: "Après l’ajout, tu auras {a} d’espèces. Ton relevé finit à {b}.", soldeDeja: "Tu as {a} d’espèces. Ton relevé finit à {b}.", soldeDepart: "Ton relevé commençait avec {montant}, pas encore notés ici.",
        manqueUne: "Il manque une ligne de ton relevé", manqueN: "Il manque {n} lignes de ton relevé", ecartTrop: "Tu aurais {montant} de trop en espèces.", ecartMoins: "Il te manquerait {montant} en espèces.", regarde: "Regarde les lignes ci-dessous.", soldeAbsent: "Ce relevé n’indique pas de solde", soldeAbsentTexte: "Compare toi-même les lignes avec ton document.",
        aVoirUne: "{n} ligne à vérifier avant d’ajouter", aVoirN: "{n} lignes à vérifier avant d’ajouter", netTexte: "Montant reçu", exNet: "Écris-le ici", coursRepere: "Cours connus autour de cette date : {a} à {b}.", netErreur: "Écris un montant, par exemple 8 500.", echanger: "Échanger quantité et prix", rejouer: "Coche si l’ordre des lignes est différent.", achatAncien: "Il manque peut-être un achat plus ancien.", decochee: "Tu as décoché cette ligne.", nonComprise: "Stone n’a pas compris cette ligne.", aLaMain: "L’ajouter à la main", noteeMain: "Ajoutée à la main.", ligneReleve: "Ligne de ton relevé", ligneReleveAide: "Recopie-la ci-dessous.",
        fraisUne: "Une opération est notée sans frais", fraisN: "{n} opérations sont notées sans frais", fraisTexte: "Ton relevé donne ces frais. Veux-tu les reprendre ?", fraisDe: "{montant} de frais", fraisGros: "Ces frais sont élevés pour cet ordre. Vérifie-les.", fraisOui: "Reprendre ces frais", fraisNon: "Non, laisser à {montant}", fraisEnvoi: "Mise à jour en cours", fraisFait: "C’est fait. Ton prix de revient est à jour.", fraisCoupure: "La connexion a coupé. Réessaie : rien ne sera compté deux fois.",
        finJuste: "Tes espèces sont les mêmes que sur ton relevé.", finManqueUne: "{n} ligne de ton relevé n’est pas reprise.", finManqueN: "{n} lignes de ton relevé ne sont pas reprises.", finEcart: "Tes espèces diffèrent de {montant}.", soldeKo: "Le solde ne tombe pas juste", soldeKoTexte: "Tes lignes donnent {a}, le relevé dit {b}. Une ligne a peut-être été mal lue.",
        datesOrdre: "Vérifie les dates : jour et mois peuvent être inversés dans ce fichier. Stone lit 03/02 comme le 3 février.", datesAnnee: "Les années sont sur deux chiffres : Stone lit 26 comme 2026.",
        decouvert: "Avancer les versements arrivés trop tard", decouvertTexte: "Sur ton relevé, le solde passe sous zéro. Stone avance ces versements au jour de l’achat, ou reporte les frais. Le total ne change pas.",
        toutCocher: "Tout cocher", toutDecocher: "Tout décocher", pasRepris: "Lignes non reprises ({n})", ajouterUne: "Ajouter l’opération cochée", ajouterN: "Ajouter les {n} opérations cochées", quandMemeUne: "Ajouter quand même l’opération", quandMemeTout: "Ajouter quand même les {n} opérations", ajouterZero: "Coche au moins une ligne", changerDoc: "Changer de document",
        recuLe: "reçu le {date} sur le relevé", debiteLe: "débité le {date} sur le relevé", ajoutEnCours: "Ajout en cours", ajoutee: "{n} opération ajoutée", ajoutees: "{n} opérations ajoutées", aucuneAjoutee: "Aucune opération ajoutée", dans: "Dans {nom}.",
        coupure: "L’ajout s’est arrêté : {raison} Ce qui est ajouté l’est bien. Relance l’import : rien ne sera ajouté deux fois.", coupureReseau: "la connexion s’est coupée.", nonAjoutees: "Non ajoutées ({n})", defaire: "Annuler cet import", defaireQuestion: "Annuler ce que cet import vient d’ajouter ?", defaireTexte: "Les opérations restent dans « Opérations annulées », tu peux les rétablir.", defaireOui: "Oui, tout annuler", defaireNon: "Non, les garder", defaireEnCours: "Annulation en cours", defaireDeja: "Cet import était déjà annulé.", defaiteUne: "Import annulé : {n} opération retirée.", defaiteN: "Import annulé : {n} opérations retirées.", defaireDivision: "La division de l’action est revue avec.",
        defaireLaisseeUne: "{n} opération, déjà retirée ou corrigée par toi, reste comme tu l’as laissée.", defaireLaisseeN: "{n} opérations, déjà retirées ou corrigées par toi, restent comme tu les as laissées.", defaireChangeUne: "Tu as changé les frais de {n} opération depuis.", defaireChangeN: "Tu as changé les frais de {n} opérations depuis.",
        derniers: "Tes derniers imports", derniersVide: "Aucun import pour l’instant.", derniersErreur: "La liste ne se charge pas pour l’instant.", derniersEncore: "Réessayer", importAnnule: "annulé", operationUne: "{n} opération", operationN: "{n} opérations", terminer: "Terminer",
        pfTitre: "Mes portefeuilles", attendsFin: "Un envoi est en cours. Attends la fin pour changer de portefeuille.", creer: "Créer", creerAria: "Créer un portefeuille", ensembleTitre: "Tous ensemble", un: "Ton portefeuille", depuisDebut: "depuis le début", attenteTotal: "Calcul du total", totalErreur: "Le total ne se charge pas pour l’instant.", apart: "À part, hors du total", affiche: "affiché", reglagesDe: "Régler {nom}", reglagesSous: "Nom, SGI, à part, partage, archivage", archives: "Portefeuilles archivés", partages: "Partager {nom}", partagesSous: "En lecture seule, à un proche",
        nom: "Nom", nomNouveau: "Nom du portefeuille", exNom: "Ex. Enfants", sgi: "SGI (ta société de bourse)", sgiAide: "Stone calcule tes frais avec ses tarifs.", renommer: "Enregistrer le nom", sgiEnregistrer: "Enregistrer la SGI", dansTotal: "Compté dans le total", horsTotal: "À part, hors du total", mettreApart: "Mettre à part", remettre: "Remettre dans le total",
        archiver: "Archiver ce portefeuille", archiverQuestion: "Archiver « {nom} » ?", archiverTexte: "Ses opérations sont gardées, tu peux le restaurer.", archiverOui: "Oui, l’archiver", restaurer: "Restaurer", supprimer: "Supprimer…", supprimerQuestion: "Supprimer « {nom} » pour de bon ?", supprimerTexte: "Ses opérations, objectifs et alertes seront effacés. On ne peut pas revenir en arrière.", retaper: "Retape son nom pour confirmer", supprimerOui: "Supprimer pour toujours", archivesVide: "Aucun portefeuille archivé.",
        partageTexte: "La personne voit tes montants, tes opérations et tes notes. Elle ne peut rien changer.", partageAdresse: "Son adresse Gmail", partageNom: "Son nom, pour toi", partagePrenom: "Ton prénom, pour le courriel", partageCreer: "Partager en lecture seule", partageAttente: "Chargement des partages", partageListeErreur: "La liste des partages ne se charge pas pour l’instant.", partageAucun: "Personne pour l’instant.", partageAVider: "Partage retiré, copie pas encore vidée.", partageAjour: "à jour au {date}", partageEchec: "mise à jour en échec", partageActualiser: "Mettre à jour", partageRetirer: "Retirer", partageRetirerQuestion: "Retirer ce partage ?", partageRetirerTexte: "Pense aussi à retirer son accès au fichier dans Google Drive.", partageRetirerOui: "Oui, le retirer",
        jourTitre: "Mon portefeuille", jourGrand: "Qu’est-ce que tu possèdes ?", jourTexte: "Ajoute tes actions, et Stone te dit ce qu’elles valent chaque soir.", jourImporter: "Importer un relevé", jourImporterSous: "Le plus rapide, avec le relevé de ta SGI", jourMain: "Ajouter une action à la main", jourExemple: "Voir un exemple", jourExempleSous: "Sans rien enregistrer", jourArgent: "Argent disponible", jourLecteur: "Ce portefeuille ne contient pas encore d’action.",
        exempleTitre: "Un exemple", exempleBandeau: "Chiffres inventés. Rien n’est enregistré.", exempleVaut: "Le portefeuille vaut", exempleVerse: "Versé", exempleActions: "Les actions", exempleCourbe: "Courbe d’exemple, en pourcentage", exempleSuite: "À toi : ajoute ta première opération."
      })
    }),
    bilan: F({
      points: F(["division", "regles", "operations", "attente", "doublons", "cours", "societe", "secteurs", "argent"]),
      regleModele: 30,
      types: F({ MAX_WEIGHT: "Limiter le poids d’une société", GAIN_REVIEW: "Me signaler un gain", LOSS_LIMIT: "Me signaler une perte" }),
      mots: F({ division: "Division à prendre en compte", divisionTexte: "Pour {noms} : le nombre d’actions a changé, pas encore ici.", regleDivision: "Une société a partagé ses actions. Ouvre sa fiche pour mettre ton nombre d’actions à jour. Ton argent ne change pas.", regleAttend: "Règle en attente",
        titre: "Bilan de santé", intro: "À regarder en premier", rien: "Rien à revoir", un: "{n} point à revoir sur {total}", plusieurs: "{n} points à revoir sur {total}", faits: "Des faits et tes propres règles. C’est toi qui décides.",
        aRevoir: "à revoir", bon: "rien à signaler", repere: "repère, sans limite de ta part",
        ensemble: "Le bilan se lit portefeuille par portefeuille.", choisir: "Choisir un portefeuille", vide: "Ton bilan apparaîtra avec ta première action.", ajouter: "Ajouter une opération",
        mesRegles: "Mes règles", mesReglesSous: "Les limites que je me fixe", aucuneRegle: "Aucune pour l’instant",
        regleDepassee: "Règle dépassée", gainDepasse: "Seuil de gain dépassé", poids: "Tu voulais {seuil} au plus, {nom} pèse {valeur}", gain: "{nom} a pris {valeur}, ta règle dit {seuil}", perte: "{nom} a perdu {valeur}, ta règle dit {seuil}", poidsBon: "Pas trop sur une société", poidsUne: "Pas trop sur {nom}", gainBon: "Gains sous ton seuil", perteBon: "Pertes sous ta limite", poidsJuste: "{nom} pèse {valeur}, juste au-dessus de ta limite de {seuil}", poidsTenuJuste: "{nom} pèse {valeur}, juste sous ta limite de {seuil}", poidsTenu: "{nom} pèse {valeur}, ta limite est {seuil}", gainTenu: "Aucun gain n’atteint {seuil}", perteTenue: "Aucune perte n’atteint {seuil}", surUne: "sur {nom}",
        regleNonLue: "Aucune action concernée pour l’instant",
        comptesTitre: "Dans les comptes publiés", dividende: "Dividende à surveiller",
        operations: "Tes opérations", derniere: "Dernière saisie le {date}",
        attente: "Dividende à enregistrer", attentes: "Dividendes à enregistrer", attenteTexte: "{noms}, pas encore dans tes chiffres",
        doublons: "Doublons probables", doublonsTexte: "{n} opérations se ressemblent", depasse: "Vente à vérifier", depasseTexte: "Plus d’actions vendues que détenues",
        cours: "Cours manquant", coursTexte: "{noms}, sans cours pour l’instant",
        societe: "Ta plus grosse société", societeTexte: "{nom} pèse {valeur}", secteurs: "Tes secteurs", secteurTexte: "Un seul secteur", secteursTexte: "{n} secteurs différents", argent: "Argent en attente", argentTexte: "{valeur} de ton portefeuille",
        constat: "Le constat", regle: "La règle", faire: "Ce que tu peux faire", regleToi: "C’est la limite que tu t’es fixée : {regle}.", regleAucune: "Tu n’as pas fixé de limite : c’est un simple repère.", regleOperationsSans: "Tes chiffres sont justes si toutes tes opérations y sont.", verification: "Vérification en cours", verificationErreur: "Les dividendes à enregistrer n’ont pas pu être vérifiés.", regleAttente: "Stone compare le calendrier des dividendes avec tes actions.", regleDoublons: "Même type, même montant, à quelques jours près.", regleCours: "Sans cours, la valeur et le gain de cette action ne sont pas complets.", regleDividende: "D’après les comptes que la société a publiés. Ce n’est pas un conseil.",
        voirRegles: "Voir mes règles", voirFiche: "Voir {nom}", voirOperations: "Voir mes opérations", voirRepartition: "Voir la répartition", fixer: "Me fixer une limite",
        reglesTexte: "Écris tes limites. Stone te dit quand une action les atteint, il ne recommande rien.", reglesVide: "Aucune règle pour l’instant.", modele: "Pas plus de {seuil} sur une société", ajouterRegle: "Ajouter une règle", nouvelle: "Nouvelle règle", changer: "Changer la règle", type: "Je veux", seuil: "Seuil, en %", surQuoi: "Sur", toutes: "Toutes mes actions", enregistrer: "Enregistrer", annuler: "Annuler", exSeuil: "30", eteinte: "En pause", allumer: "Remettre", eteindre: "Mettre en pause", modifier: "Changer", supprimer: "Retirer", supprimerQuestion: "Retirer cette règle ?", supprimerOui: "Oui, la retirer", garder: "Garder",
        poidsPhrase: "Pas plus de {seuil} {sur}", gainPhrase: "Me signaler un gain de {seuil} {sur}", pertePhrase: "Me signaler une perte de {seuil} {sur}", surToutes: "par société", surPlus: "sur une action", atteinte: "dépassée", tenue: "respectée"
      })
    })
  });
})();
;
(function () {
  "use strict";
  var NEXT = window.NEXT, R = NEXT.v2R, M = R.mots;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function dire(t, vars) { return String(t).replace(/\{([a-z]+)\}/g, function (m, k) { return vars && vars[k] !== undefined ? vars[k] : m; }); }
  var IC = {
    plus: '<path d="M12 5v14M5 12h14"/>', chevron: '<path d="m9 6 6 6-6 6"/>', bas: '<path d="m7 10 5 5 5-5"/>', retour: '<path d="m15 5-7 7 7 7"/>',
    oeil: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',
    oeilNon: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><path d="M4 20 20 4"/>',
    barres: '<path d="M4 20V10m5 10V4m5 16v-7m5 7V8"/>', argent: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.5 10h4a1.6 1.6 0 0 1 0 3.2h-3"/>',
    cible: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/>', liste: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    releve: '<path d="M6.5 3.5h7l4 4v13h-11zM13.5 3.5v4h4M9 12h6M9 15.5h6"/>',
    coeur: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>', alerte: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5h4"/>',
    etoile: '<path d="m12 4 2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.8-5 2.8 1.1-5.5L4 9.7l5.6-.7z"/>',
    document: '<path d="M7 3.5h7l4 4v13H7zM14 3.5v4h4M9.5 12h5.5M9.5 15.5h5.5"/>',
    balance: '<path d="M12 4v16M6 20h12M5 8h14M5 8l-2.5 6h5zM19 8l-2.5 6h5z"/>', loupe: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
    gens: '<circle cx="9" cy="8.5" r="3.5"/><path d="M3 19c.8-3.5 3-5 6-5s5.2 1.5 6 5M16 5.5a3.5 3.5 0 0 1 0 6.2M17.5 14.5c2 .6 3 2.2 3.5 4.5"/>',
    reglages: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>', retablir: '<path d="M8 5 4 9l4 4M4 9h10a5 5 0 0 1 0 10h-4"/>'
  };
  function icone(nom, cls) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + (cls ? ' class="' + cls + '"' : "") + '>' + (IC[nom] || "") + '</svg>'; }
  function chevron() { return icone("chevron", "v2-ch"); }
  function ligne(o) {
    var dedans = (o.logo && logo(o.logo, "liste") || (o.icone ? '<span class="v2-ic">' + icone(o.icone) + '</span>' : "")) + '<span class="v2-t">' + o.nom + (o.sous ? '<small>' + o.sous + '</small>' : "") + '</span>' +
      (o.valeur ? '<span class="v2-v num' + (o.classe ? " " + o.classe : "") + '">' + o.valeur + '</span>' : "") + (o.attrs ? chevron() : "");
    return o.attrs ? '<button type="button" class="v2-li" ' + o.attrs + '>' + dedans + '</button>' : '<span class="v2-li">' + dedans + '</span>';
  }
  function carte(html, cls, attrs) { return '<section class="card v2-carte' + (cls ? " " + cls : "") + '"' + (attrs ? " " + attrs : "") + '>' + html + '</section>'; }
  function attente(mot, hauteurs, k) {
    return '<div role="status"' + (k ? ' data-k="' + k + '"' : "") + '><p class="v2-note" data-mot-attente>' + esc(mot) + '</p><div class="skel" aria-hidden="true">' + [].concat(hauteurs).map(function (h) { return '<i class="card-sk" style="width:100%;height:' + h + 'px"></i>'; }).join("") + '</div></div>';
  }
  function tete(h, droite) { return '<div class="v2-tete"><h2>' + h + '</h2>' + (droite || "") + '</div>'; }
  function periodeDite(p, fin) {
    var mots = R.periodesPassees[p[0]], n = p[0] === "janvier" ? 4 : 7, v; if (!mots || !fin || String(fin).slice(0, n) >= NEXT.localDay().slice(0, n)) return p;
    v = { annee: String(fin).slice(0, 4), mois: date(String(fin).slice(0, 7) + "-15", { month: "long" }) }; v.Mois = v.mois.charAt(0).toUpperCase() + v.mois.slice(1);
    return [p[0]].concat(mots.map(function (m) { return dire(m.replace("{Mois}", v.Mois), v); }));
  }
  function segment(options, actif, attr, label) {
    return '<div class="seg v2-seg" role="group" aria-label="' + esc(label) + '">' + options.map(function (o) { return '<button type="button" aria-pressed="' + (o[0] === actif) + '" ' + attr + '="' + esc(o[0]) + '">' + esc(o[1]) + '</button>'; }).join("") + '</div>';
  }
  function retour(h, code) { return '<div class="v2-retour"><button type="button" class="iconbtn" data-back aria-label="' + esc(M.retour) + '">' + icone("retour") + '</button><h2 data-v2-titre>' + (code ? avec(code, "fiche", esc(h)) : esc(h)) + '</h2><span></span></div>'; }
  function boutonDivision(x, nomme) { var d = x.divisionAPrendre; return '<button type="button" class="btn v2-prendre" data-k="prendre-division" data-v2-vue="ajouter:FRACTIONNEMENT;' + esc(x.ticker) + ';' + esc(d.ratio) + ';' + esc(d.date) + '">' + esc(dire(nomme ? R.division.prendreNom : R.division.prendre, { nom: nom(x.ticker) })) + '</button>'; }
  function parts(valeurs) {
    var v = valeurs.map(function (x) { return Math.max(0, Number(x) || 0); }), tot = v.reduce(function (a, b) { return a + b; }, 0);
    if (!(tot > 0)) return v.map(function () { return 0; });
    var brut = v.map(function (x) { return x * 100 / tot; }), bas = brut.map(Math.floor), reste = 100 - bas.reduce(function (a, b) { return a + b; }, 0);
    brut.map(function (x, i) { return { i: i, r: x - bas[i] }; }).sort(function (a, b) { return b.r - a.r || a.i - b.i; }).slice(0, reste).forEach(function (o) { bas[o.i]++; });
    return bas;
  }
  function partsPortefeuille() {
    var p = (NEXT.state.data || {}).portfolio || {}, n = function (x) { return Number(x) || 0; }, l = (p.positions || []).filter(function (x) { return n(x.quantity) > 0 && n(x.valueXOF) > 0; }).sort(function (a, b) { return n(b.valueXOF) - n(a.valueXOF); }), arg = Math.max(0, n(p.cashXOF)), v = l.map(function (x) { return n(x.valueXOF); }), e = parts(arg > 0 ? v.concat([arg]) : v), o = { CASH: arg > 0 ? e[l.length] : 0 };
    l.forEach(function (x, i) { o[x.ticker] = e[i]; }); return o;
  }
  function grand(html) { return String(html).replace(/([\u00a0\u202f\u2009])(?=\d{3})/g, "$1<wbr>"); }
  function part(entier, exact) { return exact > 0 && exact < 1 ? M.moinsUn : NEXT.fmt.sPct(entier, 0).replace(/^\+/, ""); }
  function clair(texte) {
    return String(texte == null ? "" : texte).replace(/(c)oupon (brut|nette) ([\d\s\u00a0\u202f.,]+F) pour un bénéfice de ([\d\s\u00a0\u202f.,]+F) par action : versé (?:surtout|en partie) sur les réserves \(\d+\s%\s(?:brut |nette )?du BNPA\)/gi, function (tout, c, base, div, ben) {
      var t = dire(M.dividendePhrase, { base: M.dividendeBases[base], dividende: div, benefice: ben }); return c === "C" ? t.charAt(0).toUpperCase() + t.slice(1) : t;
    });
  }
  function anneau(liste, taille, ep, centre) {
    var tot = liste.reduce(function (a, x) { return a + Math.max(0, x.v); }, 0), r = 50 - ep / 2, long = 2 * Math.PI * r, passe = 0, s = "";
    liste.forEach(function (x) {
      var l = tot > 0 ? Math.max(0, x.v) / tot * long : 0, trait = liste.length > 1 ? Math.max(0, l - 1.2) : l;
      s += '<circle cx="50" cy="50" r="' + r + '" stroke="' + (x.cash ? "var(--muted)" : "var(--accent)") + '" stroke-opacity="' + (x.cash ? 1 : x.op) + '" stroke-width="' + ep + '" stroke-dasharray="' + trait.toFixed(2) + " " + (long - trait).toFixed(2) + '" stroke-dashoffset="' + (-passe).toFixed(2) + '" transform="rotate(-90 50 50)"' + (x.attrs ? " " + x.attrs : "") + '/>';
      passe += l;
    });
    return '<svg class="v2-dn" width="' + taille + '" height="' + taille + '" viewBox="0 0 100 100" role="img" aria-label="' + esc(M.repartitionAria) + '">' + s + (centre || "") + '</svg>';
  }
  function graduations(lo, hi, entier) {
    var k = Math.pow(10, Math.floor(Math.log(hi - lo) / Math.LN10) - 1), mieux = null, net = function (v) { return Number(v.toPrecision(12)) || 0; };
    [1, 2, 2.5, 5, 10, 20, 25, 50].forEach(function (m) {
      var p = m * k, l = [], z, e; if (entier && Math.abs(p - Math.round(p)) > 1e-9) return;
      for (z = Math.ceil((lo - p * 0.15) / p - 1e-9); z * p <= hi + p * 0.15 + 1e-9; z++) l.push(net(z * p));
      e = l.length < 4 ? 4 - l.length : l.length > 5 ? l.length - 5 : 0;
      if (l.length === 3) { e = 0.5; if (lo >= 0 || (hi > 0 && l[2] + p - hi <= lo - l[0] + p)) l.push(net(l[2] + p)); else l.unshift(net(l[0] - p)); }
      if (l.length > 1 && (!mieux || e < mieux.e)) mieux = { l: l, e: e };
    });
    return mieux ? mieux.l : [net(lo), net(hi)];
  }
  function courbe(o) {
    var W = o.largeur, H = o.hauteur, droite = o.marge, n = o.series[0].v.length, vals = o.zero === false ? [] : [0];
    o.series.forEach(function (s) { s.v.forEach(function (v) { if (v != null && isFinite(v)) vals.push(v); }); });
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    var mini = o.etendueMin == null ? 2 : o.etendueMin; if (hi - lo < mini || hi === lo) { hi += mini / 2 || 1; lo -= mini / 2 || 1; }
    var et = hi - lo, rep = graduations(lo, hi, o.zero === false);
    var min = Math.min(lo - et * 0.03, rep[0]), max = Math.max(hi + et * 0.05, rep[rep.length - 1]);
    var X = function (i) { return n < 2 ? 0 : i * (W - droite - 6) / (n - 1); }, Y = function (v) { return 14 + (max - v) / (max - min || 1) * (H - 30); };
    var s = "";
    rep.forEach(function (v) {
      s += '<path d="M0,' + Y(v).toFixed(1) + 'H' + (W - droite) + '" stroke="var(--' + (v === 0 ? "muted" : "line") + ')"' + (v === 0 ? ' stroke-dasharray="2 5" opacity=".7"' : "") + ' fill="none"/>' +
        '<text x="' + (W - 4) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end" data-v="' + v + '">' + esc(o.etiquette(v)) + '</text>';
    });
    var chemin = function (v) { var d = "", leve = true; v.forEach(function (x, i) { if (x == null || !isFinite(x)) { leve = true; return; } d += (leve ? "M" : "L") + X(i).toFixed(1) + "," + Y(x).toFixed(1); leve = false; }); return d; };
    o.series.slice().reverse().forEach(function (serie) {
      s += '<path class="' + (serie.cls || "") + '" d="' + chemin(serie.v) + '" fill="none" stroke="' + serie.couleur + '" stroke-width="' + serie.epaisseur + '" stroke-linejoin="round" stroke-linecap="round" opacity="' + (serie.opacite || 1) + '"/>';
    });
    var fin = n - 1; while (fin > 0 && o.series[0].v[fin] == null) fin--;
    var a = o.series[0].v[fin] || 0, c = o.series[0].couleur;
    s += '<g data-v2-curseur hidden><rect x="0" y="0" width="0" height="' + H + '" fill="var(--bg)" opacity=".7"/><line x1="0" x2="0" y1="0" y2="' + H + '" stroke="var(--text)" stroke-width="1.2" opacity=".5"/></g>';
    s += '<circle data-v2-halo cx="' + X(fin).toFixed(1) + '" cy="' + Y(a).toFixed(1) + '" r="11" fill="' + c + '" opacity=".18"/><circle data-v2-point="0" cx="' + X(fin).toFixed(1) + '" cy="' + Y(a).toFixed(1) + '" r="5.5" fill="' + c + '" stroke="var(--bg)" stroke-width="2.5"/>';
    if (o.series.length > 1) s += '<circle data-v2-point="1" r="4.5" cx="0" cy="0" fill="' + o.series[1].couleur + '" stroke="var(--bg)" stroke-width="2" hidden/>';
    return { svg: '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(o.label) + '">' + s + '</svg>', X: X, Y: Y };
  }
  function dater(el, c, o) {
    var l = o.jours, d = o.dates || el.nextElementSibling, n = l ? l.length : 0; if (!n || !d || !d.classList.contains("v2-dt")) return;
    d.classList.add("v2-jours");
    var W = d.clientWidth, an = String(l[0]).slice(0, 4) !== String(l[n - 1]).slice(0, 4), long = Date.parse(l[n - 1]) - Date.parse(l[0]) > R.graphe.anneeJours * 864e5, boite = d.getBoundingClientRect(), ecart = el.getBoundingClientRect().left - boite.left, bord = boite.left < 8 ? 6 : 0;
    var fmt = long ? { month: "short", year: "numeric" } : an ? { day: "numeric", month: "short", year: "numeric" } : { day: "numeric", month: "short" };
    function poser(idx) {
      var droite = -99, libre = true;
      d.innerHTML = idx.map(function (x) { return '<span data-i="' + x + '">' + esc(date(l[x], fmt)) + '</span>'; }).join("");
      Array.prototype.forEach.call(d.children, function (e, x) { var w = e.offsetWidth, g = Math.max(bord, Math.min(W - w - bord, c.X(idx[x]) + ecart - w / 2)); e.style.left = g.toFixed(1) + "px"; if (g < droite + 6) libre = false; droite = g + w; });
      return libre;
    }
    var m = n - 1, a, z;
    if (m < 2) { poser(m ? [0, 1] : [0]); return; }
    if (W >= R.graphe.large && m >= 4 && poser([0, Math.round(m / 4), Math.round(m / 2), Math.round(m * 3 / 4), m])) return;
    if (poser([0, Math.round(m / 2), m])) return;
    a = d.children[0].offsetLeft + d.children[0].offsetWidth; z = d.children[2].offsetLeft;
    if (!poser([0, Math.max(1, Math.min(m - 1, Math.round(((a + z) / 2 - ecart) / (c.X(m) || 1) * m))), m])) poser([0, m]);
  }
  function tracer(el, o) {
    if (!el) return null; if (!el.id) el.id = "v2Courbe" + (++rang);
    var W = Math.max(el.clientWidth, 240), c, n = o.series[0].v.length; o.largeur = W; c = courbe(o); el.innerHTML = c.svg; dater(el, c, o);
    var svg = el.querySelector("svg"), curseur = el.querySelector("[data-v2-curseur]"), halo = el.querySelector("[data-v2-halo]"), pt = el.querySelectorAll("[data-v2-point]");
    function placer(x, cx, cy) { if (x) { x.setAttribute("cx", cx); x.setAttribute("cy", cy); } }
    var g = { n: n,
      index: function (clientX) { var r = svg.getBoundingClientRect(), x = (clientX - r.left) * (r.width ? W / r.width : 1), best = 0, bd = 1e9; for (var i = 0; i < n; i++) { var d = Math.abs(c.X(i) - x); if (d < bd) { bd = d; best = i; } } return best; },
      montre: function (i) {
        var bout = i === n - 1, x = c.X(i), a = o.series[0].v[i], b = o.series[1] ? o.series[1].v[i] : null, l = curseur.querySelector("line");
        curseur.toggleAttribute("hidden", bout); l.setAttribute("x1", x); l.setAttribute("x2", x);
        var f = curseur.querySelector("rect"); f.setAttribute("x", x); f.setAttribute("width", Math.max(0, W - o.marge - x));
        if (a != null) { placer(halo, x, c.Y(a)); placer(pt[0], x, c.Y(a)); }
        if (pt[1]) { pt[1].toggleAttribute("hidden", bout || b == null); if (b != null) placer(pt[1], x, c.Y(b)); }
        if (o.lire) o.lire(i, bout);
      } };
    el.setAttribute("data-graphe", el.id); el.__v2 = g; NEXT.graphe.pose(el, g); return c;
  }
  function reperesBarres(lo, hi) {
    var u = [], e, p, a, b, l = []; for (e = -1; e < 12; e++) [1, 2, 5].forEach(function (z) { u.push(z * Math.pow(10, e)); });
    var pas = function (x, arrondi) { return x > 0 ? Math.max(1, arrondi(x / p + (arrondi === Math.floor ? 1e-9 : -1e-9))) : 0; };
    for (e = 0; e < u.length; e++) { p = u[e]; a = pas(-lo, Math.floor); b = pas(hi, Math.floor); if (a + b + 1 <= 5) break; }
    if (a + b + 1 < 4) { if (hi >= -lo) b = pas(hi, Math.ceil); else a = pas(-lo, Math.ceil); }
    while (a + b + 1 < 4) { if (hi >= -lo) b += 1; else a += 1; }
    for (e = -a; e <= b; e++) l.push(e * p);
    return { l: l, pas: p };
  }
  function barresMois(el, o, axeLu) {
    if (!el) return; if (!el.id) el.id = "v2Barres" + (++rang);
    var W = Math.max(el.clientWidth, 240), petit = W < 360, police, x0 = petit ? 10 : 16, axe = Math.max(axeLu || 0, o.marge || (petit ? 33 : 36)), n = o.valeurs.length, pas = (W - x0 * 2 - axe) / n, h = 206, s = "", b = "", t = "", pret = false;
    var connues = o.valeurs.filter(function (v) { return v != null && isFinite(v); }), bas = Math.min.apply(null, [0].concat(connues)), haut = Math.max.apply(null, [0].concat(connues)), g = reperesBarres(bas, haut), et = haut - bas || 1;
    var max = Math.max(haut + et * 0.04, g.l[g.l.length - 1]), min = bas < 0 ? Math.min(bas - et * 0.06, g.l[0]) : 0, Y = function (v) { return 8 + (max - v) / (max - min) * (h - 8); }, L = Math.min(W > 600 ? 28 : 18, pas * 0.62), yNoms = Math.max(h + 15, Math.round(Y(g.l[0])) + 25);
    police = petit ? (pas < 20 ? 10 : 10.5) : 12;
    g.l.forEach(function (v) { s += '<line data-repere="' + v + '" x1="' + x0 + '" x2="' + (W - x0 - axe) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="var(--' + (v ? "line" : "muted") + ')" stroke-width="' + (v ? 1 : 1.2) + '"/><text class="v2-bm-axe" x="' + (W - x0) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end" font-size="' + (petit ? 11 : 12) + '">' + esc(o.etiquette(v, g.pas)) + '</text>'; });
    o.valeurs.forEach(function (v, i) {
      var c = x0 + pas * (i + 0.5), a, z, r, x = (c - L / 2).toFixed(1), X = (c + L / 2).toFixed(1), xr, Xr;
      if (v != null && isFinite(v)) {
        a = Y(Math.max(v, 0)); z = Y(Math.min(v, 0)); if (z - a < 2) { if (v < 0) z = a + 2; else a = z - 2; } r = Math.min(4, z - a); xr = (c - L / 2 + r).toFixed(1); Xr = (c + L / 2 - r).toFixed(1); a = +a.toFixed(1); z = +z.toFixed(1);
        b += '<path data-barre="' + i + '"' + (v < 0 ? ' class="v2-bm-bas"' : "") + ' d="' + (v < 0 ? "M" + x + " " + a + "V" + (z - r) + "Q" + x + " " + z + " " + xr + " " + z + "H" + Xr + "Q" + X + " " + z + " " + X + " " + (z - r) + "V" + a + "Z" : "M" + x + " " + z + "V" + (a + r) + "Q" + x + " " + a + " " + xr + " " + a + "H" + Xr + "Q" + X + " " + a + " " + X + " " + (a + r) + "V" + z + "Z") + '"/>';
      }
      t += '<text data-nom="' + i + '" x="' + c.toFixed(1) + '" y="' + yNoms + '" text-anchor="middle" font-size="' + police + '">' + esc(o.noms[i]) + '</text>';
    });
    el.innerHTML = '<svg viewBox="0 0 ' + W + " " + (yNoms + 7) + '" width="' + W + '" height="' + (yNoms + 7) + '" aria-hidden="true" focusable="false">' + s + b + t + '</svg>';
    var large = Math.max.apply(null, Array.prototype.map.call(el.querySelectorAll(".v2-bm-axe"), function (x) { return x.getComputedTextLength(); })) + 10;
    if (!axeLu && large > axe) { barresMois(el, o, Math.ceil(large)); return; }
    var noms = Array.prototype.map.call(el.querySelectorAll("[data-nom]"), function (x) { return { e: x, c: Number(x.getAttribute("x")), g: 0, r: 0, d: 0 }; }), cadre = el.getBoundingClientRect(), ech = cadre.width ? W / cadre.width : 1;
    noms.forEach(function (x) { var q = x.e.getBoundingClientRect(), t = x.e.getComputedTextLength() / 2; x.g = q.width ? x.c - (q.left - cadre.left) * ech : t; x.r = q.width ? (q.right - cadre.left) * ech - x.c : t; });
    for (var tour = 0; tour < 40; tour++) noms.forEach(function (x, i) { var y = noms[i + 1], m = y ? 3 - (y.c + y.d - y.g - x.c - x.d - x.r) : 0; if (m > 0.05) { x.d = Math.max(-1.6, x.d - m / 2); y.d = Math.min(1.6, y.d + m / 2); } });
    noms.forEach(function (x) { if (x.d) x.e.setAttribute("x", (x.c + x.d).toFixed(1)); });
    el.setAttribute("data-graphe", el.id); el.setAttribute("role", "slider"); el.setAttribute("aria-valuemin", "1"); el.setAttribute("aria-valuemax", String(n));
    var suivi = { n: n, depart: Math.max(0, Math.min(n - 1, o.choisi || 0)), index: function (cx) { var q = el.getBoundingClientRect(); return Math.max(0, Math.min(n - 1, Math.floor(((cx - q.left) * (q.width ? W / q.width : 1) - x0) / pas))); },
      montre: function (i) {
        el.classList.remove("v2-bm-tous");
        Array.prototype.forEach.call(el.querySelectorAll("[data-barre], [data-nom]"), function (x) { x.classList.toggle("v2-bm-lu", Number(x.getAttribute("data-barre") || x.getAttribute("data-nom")) === i); });
        el.setAttribute("aria-valuenow", String(i + 1)); el.setAttribute("aria-valuetext", o.texte(i)); if (pret && o.lire) o.lire(i);
      } };
    NEXT.graphe.pose(el, suivi); pret = true;
    if (o.choisi === null) { suivi.cur = -1; Array.prototype.forEach.call(el.querySelectorAll(".v2-bm-lu"), function (x) { x.classList.remove("v2-bm-lu"); }); el.classList.add("v2-bm-tous"); el.setAttribute("aria-valuetext", o.texte(-1)); }
  }
  var rang = 0;
  function revenir(el) { var g = el && el.__v2; if (g) { g.cur = g.n - 1; g.montre(g.cur); } }
  function graphe(t) { var g = t && t.closest && t.closest("[data-graphe]"); return g && g.__v2 ? g : null; }

  function masqueOuverture() { try { return window.localStorage.getItem(R.masqueCle) === "1"; } catch (e) { return false; } }
  function masquerOuverture(oui) { try { if (oui) window.localStorage.setItem(R.masqueCle, "1"); else window.localStorage.removeItem(R.masqueCle); } catch (e) { } return masqueOuverture(); }
  var T = NEXT.fmt, masque = masqueOuverture();
  function F(n) { return masque ? M.masque : T.F(n); }
  function sF(n) { return masque ? M.masque : T.sF(n); }
  function sens(v) { return v > 0 ? "up" : v < 0 ? "down" : ""; }
  function date(iso, opt) { var o = { timeZone: "UTC" }, k, d = Date.parse(String(iso).slice(0, 10) + "T12:00:00Z"); for (k in opt) o[k] = opt[k]; return isFinite(d) ? new Intl.DateTimeFormat(window.STONE_NEXT_CONFIG.locale, o).format(new Date(d)) : ""; }
  function cotation(t) { var q = ((NEXT.state.data || {}).market || {}).quotes || []; for (var i = 0; i < q.length; i++) if (q[i].ticker === t) return q[i]; return null; }
  function pasEchangee(q) { var p = q && (q.variationPct != null ? q.variationPct : q.pct); return !!q && q.volume === 0 && !(Math.abs(Number(p) || 0) > 1e-9); }
  function connu(t) { var l = ((NEXT.state.data || {}).market || {}).connus || [], i; for (i = 0; i < l.length; i++) if (l[i].ticker === t && Number(l[i].close) > 0) return l[i]; return null; }
  function dateCourte(d, ref) { var t = String(d).slice(0, 10).split("-").reverse().join("/"); return String(d).slice(0, 4) === String(ref || NEXT.localDay()).slice(0, 4) ? t.slice(0, 5) : t; }
  function horsTotal(modele, seules) {
    var H = R.horsTotal, vus = {}, ordre = [];
    NEXT.etatCours().sans.forEach(function (t) {
      if (seules && seules.indexOf(t) < 0) return;
      var k = connu(t), genre = !k ? "attendue" : k.suspendue ? "suspendue" : "silencieuse", d = k ? k.suspendue || k.date : "", cle = genre + d;
      if (!vus[cle]) { vus[cle] = { genre: genre, d: d, noms: [] }; ordre.push(vus[cle]); } vus[cle].noms.push(nom(t));
    });
    return !ordre.length ? "" : dire(modele, { quoi: ordre.map(function (x) { return dire(H[x.genre], { noms: x.noms.join(" et "), date: x.d ? dateCourte(x.d) : "" }); }).join(H.et) });
  }
  var LG = { d: null, pris: false };
  function logosPoser(d) { LG.d = d && d.actifs === true && d.logos && typeof d.logos === "object" ? d : null; }
  function logosLire() { try { logosPoser(JSON.parse(window.localStorage.getItem(R.logos.cle) || "null")); } catch (e) { LG.d = null; } }
  function logosCharger() {
    if (LG.pris || !window.fetch) return; LG.pris = true;
    var ctl = window.AbortController ? new AbortController() : null, m = ctl && setTimeout(function () { ctl.abort(); }, R.logos.attenteMs);
    window.fetch(R.logos.adresse, ctl ? { signal: ctl.signal, credentials: "omit" } : { credentials: "omit" }).then(function (r) { return r && r.ok ? r.json() : null; }).then(function (d) {
      if (m) clearTimeout(m); if (!d || typeof d.actifs !== "boolean") return;
      var avant = LG.d ? String(LG.d.v) : ""; logosPoser(d);
      try { if (LG.d) window.localStorage.setItem(R.logos.cle, JSON.stringify(d)); else window.localStorage.removeItem(R.logos.cle); } catch (e) { }
      if (avant !== (LG.d ? String(LG.d.v) : "") && !NEXT.choixOuvert() && window.pageYOffset < 40) NEXT.refresh();
    }).catch(function () { if (m) clearTimeout(m); });
  }
  function logo(t, ou) {
    t = String(t || ""); if (!LG.d || !/^[A-Z0-9]{3,6}$/.test(t)) return "";
    var g = LG.d.logos[t], n = R.logos.tailles[ou] || R.logos.tailles.liste, st = "--lo:" + n + "px;--loE:" + R.logos.etroit + ";--loA:" + R.logos.arrondi;
    if (!g || !/^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(String(g.i))) return '<span class="v2-lo lettre" aria-hidden="true" data-lo="' + t + '" style="' + st + '">' + esc(nom(t).charAt(0)) + '</span>';
    return '<span class="v2-lo' + (g.p ? " plein" : "") + '" aria-hidden="true" data-lo="' + t + '" style="' + st + (/^#[0-9a-f]{6}$/.test(String(g.f)) ? ";background:" + g.f : "") + '"><img src="' + g.i + '" alt="" decoding="async"></span>';
  }
  function avec(t, ou, h) { var l = logo(t, ou); return l ? '<span class="v2-av' + (ou === "petit" ? " petit" : "") + '">' + l + '<span class="v2-avt">' + h + '</span></span>' : h; }
  logosLire();
  function nom(t) { var q = cotation(t); return R.noms[t] || (q && q.name && NEXT.nomSociete(q.name)) || R.nomsSansCours[t] || t; }
  function evolution(a, b, haut, rupture) {
    var E = R.evolution, W = E.mots, x, p, t; if (!a || !b || b.v == null || !isFinite(b.v)) return null;
    if (b.v < 0) return { t: W.perte, c: "", dit: W.perteDit };
    if (a.zero && b.v > 0) return { t: W.repris, c: "", dit: W.reprisDit };
    if (a.v == null || !isFinite(a.v) || a.v === 0 || b.v === 0) return null;
    if (a.v < 0) return { t: W.retour, c: "", dit: W.retourDit };
    if (rupture || a.v < E.petitDepart * (haut || 0)) return null;
    x = b.v / a.v; p = Math.round((x - 1) * 100); t = x >= E.foisDes ? "x" + Math.round(x) : (p > 0 ? "+" : p < 0 ? "−" : "") + Math.abs(p) + NEXT.f.nbsp + "%";
    return { t: t, c: p > 0 ? "up" : p < 0 ? "down" : "", dit: dire(W.dit, { v: t }), nombre: true };
  }
  function evolutionPhrase(l, haut, ruptures) {
    var W = R.evolution.mots, n = l.length - 1, d = l[n], a = l[n - 1], pertes = l.filter(function (x) { return x.v < 0; }).length, h = [], premier, e, casse = function (de) { return l.some(function (x, i) { return i > de && ruptures.indexOf(Number(x.nom)) >= 0; }); };
    var mot = function (t, o, x) { var z = dire(t, o).split("{v}"); h.push({ avant: z[0], v: x ? x.t : "", c: x ? x.c : "", apres: z[1] || "" }); };
    if (n < 1 || (d.v == null && !d.zero)) return h;
    if (d.zero) { mot(W.supprime, { an: d.nom }); return h; }
    if (d.v < 0) mot(a.v < 0 ? W.reste : W.passe, { an: d.nom });
    else if (a.v < 0) mot(W.revient, { an: d.nom }); else if (a.zero && d.v > 0) mot(W.reprend, { an: d.nom });
    else { e = evolution(a, d, haut, casse(n - 1)); if (e && e.nombre) mot(W.unAn, {}, e); }
    if (pertes) { if (pertes > 1 || d.v >= 0) mot(W.pertes[pertes] || "", {}); return h; }
    premier = l.map(function (x, i) { return x.v != null ? i : -1; }).filter(function (i) { return i >= 0; })[0];
    if (premier < n - 1) { e = evolution(l[premier], d, haut, casse(premier)); if (e && e.nombre) mot(W.depuis, { an: l[premier].nom }, e); }
    return h;
  }
  function oeil() { return '<button type="button" class="v2-oeil" data-v2-masque aria-pressed="' + masque + '" aria-label="' + esc(masque ? M.montrer : M.masquer) + '">' + icone(masque ? "oeilNon" : "oeil") + '</button>'; }

  var ECRANS = {}, VUES = {}, FEUILLES = {}, root = document.getElementById("root");
  function couper(id) { var s = String(id || ""), i = s.indexOf(":"); return i < 0 ? [s, ""] : [s.slice(0, i), s.slice(i + 1)]; }
  function courant() {
    var S = NEXT.state, s = S.sub, e, x; if (S.phase !== "ready") return null;
    if (s && s.kind === "v2") { x = couper(s.ticker); e = VUES[x[0]]; return e ? { id: x[0], e: e, vue: x[0], arg: x[1] } : null; }
    x = s ? s.ticker || "" : ""; e = ECRANS[s ? s.kind : S.tab];
    return e && (!e.pret || e.pret(x)) ? { id: s ? s.kind : S.tab, e: e, vue: "accueil", arg: x } : null;
  }
  function feuilleHtml() {
    var x = couper(NEXT.state.feuille), f = FEUILLES[x[0]], h; if (!f) return ""; h = f.titre(x[1]);
    return '<div class="v2-voile" data-v2-fermer></div><section class="v2 v2-feuille" id="v2Feuille" data-feuille="' + esc(x[0]) + '" role="dialog" aria-modal="true" aria-labelledby="v2FeuilleT" tabindex="-1"><div class="v2-prise"><i class="v2-poignee" aria-hidden="true"></i><h2 id="v2FeuilleT">' + avec(f.code ? f.code(x[1]) : "", "feuille", esc(h)) + '</h2></div>' + f.html(x[1]) + '<button type="button" class="btn primary" id="v2Compris" data-v2-fermer>' + esc(M.fermer) + '</button></section>';
  }
  function focaliser(sel) { var x = root.querySelector(sel); if (x) x.focus({ preventScroll: true }); }
  function redessiner(sel) { NEXT.refresh(); if (sel) focaliser(sel); }
  var ouverte = "";
  function ouvrirFeuille(id) { if (NEXT.ouvrirFeuille(id)) { ouverte = String(id); focaliser("#v2Feuille"); } }

  root.addEventListener("click", function (e) {
    var t = e.target, x; if (NEXT.state.phase !== "ready" || !t.closest) return;
    if ((x = t.closest("[data-v2-vue]"))) NEXT.naviguer({ kind: "v2", ticker: x.getAttribute("data-v2-vue") });
    else if ((x = t.closest("[data-v2-feuille]"))) ouvrirFeuille(x.getAttribute("data-v2-feuille"));
    else if (t.closest("[data-v2-fermer]")) NEXT.retour(rendreFocus);
    else if ((x = t.closest("[data-v2-fiche]"))) NEXT.openFiche(x.getAttribute("data-v2-fiche"));
    else if (t.closest("[data-v2-operations]")) NEXT.openActivite();
    else if (t.closest("[data-v2-masque]")) { masque = !masque; redessiner("[data-v2-masque]"); }
  });
  document.addEventListener("keydown", function (e) {
    var f = NEXT.state.feuille && document.getElementById("v2Feuille"); if (!f) return;
    if (e.key === "Escape") { NEXT.retour(rendreFocus); return; }
    if (e.key !== "Tab") return;
    var l = Array.prototype.filter.call(f.querySelectorAll("a[href], button, select, input, summary"), function (x) { return !x.disabled && x.getClientRects().length > 0; }), i = Array.prototype.indexOf.call(l, document.activeElement);
    e.preventDefault(); l[i < 0 ? (e.shiftKey ? l.length - 1 : 0) : (i + (e.shiftKey ? l.length - 1 : 1)) % l.length].focus();
  });
  function rendreFocus() { var id = ouverte; if (NEXT.state.feuille || !id) return; ouverte = ""; focaliser('[data-v2-feuille="' + id.replace(/["\\]/g, "") + '"]'); }
  window.addEventListener("popstate", rendreFocus);
  function gestes(ids, map, type) {
    root.addEventListener(type || "click", function (e) {
      var c = courant(), f = couper(NEXT.state.feuille)[0], k, x; if (!c || !e.target.closest || !e.target.closest(".v2")) return;
      if (ids.indexOf(e.target.closest("#v2Feuille") ? f : c.id) < 0) return;
      for (k in map) if ((x = e.target.closest(k))) { map[k](x, e); return; }
    });
  }
  var glisse = null;
  document.addEventListener("pointerdown", function (e) { var p = e.target.closest && e.target.closest(".v2-prise"); glisse = p ? { y: e.clientY, f: document.getElementById("v2Feuille"), d: 0 } : null; });
  document.addEventListener("pointermove", function (e) { if (!glisse) return; glisse.d = Math.max(0, e.clientY - glisse.y); glisse.f.style.transform = "translateY(" + glisse.d + "px)"; });
  ["pointerup", "pointercancel"].forEach(function (t) { document.addEventListener(t, function () { var g = glisse; glisse = null; if (!g) return; if (t === "pointerup" && g.d > 80) NEXT.retour(rendreFocus); else g.f.style.transform = ""; }); });
  var doigt = null;
  document.addEventListener("pointerdown", function (e) { doigt = e.pointerType !== "mouse" ? graphe(e.target) : null; });
  ["pointerup", "pointercancel"].forEach(function (t) { document.addEventListener(t, function () { if (doigt) revenir(doigt); doigt = null; }); });
  document.addEventListener("pointerout", function (e) { var g = e.pointerType === "mouse" && graphe(e.target); if (g && !g.contains(e.relatedTarget)) revenir(g); });
  window.addEventListener("resize", function () { Array.prototype.forEach.call(document.querySelectorAll("[data-graphe]"), revenir); var c = courant(); if (c && c.e.tracer) c.e.tracer(c.arg); });
  try { history.scrollRestoration = "manual"; } catch (e) { }

  NEXT.v2 = {
    R: R, grand: grand, esc: esc, dire: dire, icone: icone, chevron: chevron, ligne: ligne, carte: carte, attente: attente, tete: tete, segment: segment, periodeDite: periodeDite, retour: retour, parts: parts, partsPortefeuille: partsPortefeuille, part: part, clair: clair, anneau: anneau, courbe: courbe, tracer: tracer, graduations: graduations, barresMois: barresMois, oeil: oeil,
    F: F, sF: sF, masque: function () { return masque; }, masqueOuverture: masqueOuverture, masquerOuverture: masquerOuverture, sens: sens, date: date, cotation: cotation, pasEchangee: pasEchangee, connu: connu, dateCourte: dateCourte, horsTotal: horsTotal, nom: nom, logo: logo, avec: avec, evolution: evolution, evolutionPhrase: evolutionPhrase, redessiner: redessiner, gestes: gestes, boutonDivision: boutonDivision,
    declarer: function (id, e) { ECRANS[id] = e; }, declarerVue: function (id, e) { VUES[id] = e; }, declarerFeuille: function (id, e) { FEUILLES[id] = e; },
    ouvrir: function (vue) { return NEXT.naviguer({ kind: "v2", ticker: vue }); }, ouvrirFeuille: ouvrirFeuille,
    courant: courant, feuilleHtml: feuilleHtml,
    titre: function () { var c = courant(); return c ? c.e.titre(c.arg) : ""; },
    html: function () { var c = courant(); return c ? '<div class="v2" data-ecran="' + esc(c.id) + '" data-vue="' + esc(c.vue) + '">' + c.e.html(c.arg) + '</div>' : ""; },
    mount: function () { logosCharger(); var c = courant(); if (!c) return; if (c.e.charger) c.e.charger(c.arg); if (c.e.tracer) c.e.tracer(c.arg); }
  };
})();
;
(function () {
  "use strict";
  var NEXT = window.NEXT, CFG = window.STONE_NEXT_CONFIG;
  if (!CFG.v2 || !CFG.v2.portefeuille || !NEXT.v2 || !NEXT.screens.portfolio) return;
  var V2 = NEXT.v2, R = NEXT.v2R, M = R.mots, T = NEXT.fmt, vieux = NEXT.screens.portfolio, mod = vieux.model, H = mod.H;
  var esc = V2.esc, dire = V2.dire, num = T.num, fm = V2.F, sm = V2.sF, nom = V2.nom, cotation = V2.cotation, fmtDate = V2.date, sens = V2.sens, sPct = T.sPct, chg = T.chg, frDate = T.frDate, ABS = NEXT.f.absent;
  var E = { per: R.periodeDefaut, part: "secteur", ouvert: "", indice: "", memo: null };

  function D() { return NEXT.state.data || {}; }
  function P() { return D().portfolio || {}; }
  function vers(ecran, sinon, vue) { return CFG.v2[ecran] ? 'data-v2-vue="' + (vue || ecran) + '"' : sinon; }
  function lignes() { return (P().positions || []).filter(function (x) { return num(x.quantity) > 0; }).sort(function (a, b) { return num(b.valueXOF) - num(a.valueXOF); }); }
  function courbe() { return (H.histPhase === "ready" && H.hist && H.hist.curve) || null; }
  function points() { var c = courbe(); return c ? NEXT.curvePts(c) : []; }
  function perimee(pts) { var c = courbe(); return !!(c && c.lastDate && pts.length && c.lastDate > pts[pts.length - 1].date); }
  function periodesDites() { var pts = points(), fin = pts.length ? pts[pts.length - 1].date : ""; return R.periodes.map(function (k) { return V2.periodeDite(k, fin); }); }
  function periode() { return periodesDites().filter(function (k) { return k[0] === E.per; })[0] || R.periodes[R.periodes.length - 1]; }
  function majuscule(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  function enCalcul() { return H.histPhase === "loading" || H.histPhase === "idle"; }
  function indicesEnCours() { return H.idxPhase === "loading" || H.idxPhase === "idle"; }
  function divisions() { return NEXT.divisions(); }
  function peutEcrire() { return !NEXT.state.reader && !!NEXT.ops && NEXT.ops.model.canWrite(); }
  function noteDivision(mot) { var l = divisions(); return l.length ? '<p class="v2-note" data-k="note-division">' + esc(dire(mot, { noms: l.map(function (x) { return nom(x.ticker); }).join(" et ") })) + '</p>' : ""; }
  function gainEnTete() {
    var s = P().stats || {}, dv = divisions();
    if (dv.length) return { texte: dire(M.divisionTotal, { noms: dv.map(function (x) { return nom(x.ticker); }).join(" et ") }) };
    if (E.per === "debut") {
      var commence = num(s.netContributionsXOF) !== 0 || (P().transactions || []).length > 0 || num(P().totalValueXOF) > 0;
      return commence && s.totalReturnXOF != null ? { g: num(s.totalReturnXOF) } : { texte: V2.horsTotal(R.horsTotal.gain) || M.gainInconnu };
    }
    if (enCalcul()) return { texte: M.calcul };
    if (H.histPhase === "error") return { texte: M.gainNonCharge };
    var pts = points(), m = perimee(pts) ? null : NEXT.periodModel(pts, E.per);
    if (!m || m.unmeasurable) return { texte: M.gainIndisponible };
    return { g: m.gain, note: m.inception ? dire(M.commencePlusTard, { date: frDate(m.startDate) }) : "" };
  }
  function enchaine(pts) {
    if (E.memo && E.memo.h === H.hist && E.memo.n === pts.length) return E.memo.tw;
    var tw = pts.map(function (p, i) { var m = NEXT.periodModel(i ? pts.slice(0, i + 1) : [p, p], "debut"); return m && m.pct != null ? 1 + m.pct / 100 : 1; });
    E.memo = { h: H.hist, n: pts.length, tw: tw };
    return tw;
  }
  function dernierPoint(s) { var p = (s && s.points) || []; return p.length ? String(p[p.length - 1].d) : ""; }
  function indiceChoisi(m) {
    var tous = (H.idx || []).filter(Boolean), derniere = tous.reduce(function (d, s) { var x = dernierPoint(s); return x > d ? x : d; }, ""), k, c;
    var lire = function (s, avec, autre, repli) { var r = s && mod.indexModel(s, m); return r ? { s: s, avec: avec, autre: autre, pct: r.pct, repli: repli } : null; };
    if (E.indice) { c = lire(tous.filter(function (s) { return s.symbol === E.indice; })[0], false, true, false); if (c) return c; }
    for (k = 0; k < R.indices.length; k++) {
      var x = R.indices[k], re = x.motif && new RegExp(x.motif, "i");
      var s = tous.filter(function (y) { return x.officiel ? !!(y.officiel && y.officiel.depuis) : !y.estimated && re.test(y.label + " " + y.symbol); })[0];
      if (s && dernierPoint(s) < derniere) continue;
      if ((c = lire(s, x.avec, false, k > 0))) return c;
    }
    return null;
  }
  function trace(voulue) {
    var pts = points(), per = voulue || E.per;
    if (pts.length < 2 || (per !== "debut" && perimee(pts))) return null;
    var m = NEXT.periodModel(pts, per);
    if (!m || m.unmeasurable) return null;
    var L = pts.length - 1, b = 0, i;
    if (!m.inception) for (i = 0; i <= L; i++) if (pts[i].date === m.baseDate) { b = i; break; }
    var tw = enchaine(pts), tous = [], pas, idx = [];
    for (i = b; i <= L; i++) tous.push(i);
    pas = Math.max(1, Math.ceil(tous.length / R.graphe.points));
    idx = tous.filter(function (x, j) { return j === 0 || (tous.length - 1 - j) % pas === 0; });
    var base = m.inception ? 1 : tw[b], y = idx.map(function (x) { return (tw[x] / base - 1) * 100; });
    var ix = indiceChoisi(m), z = null, fin = ix ? ix.pct : null;
    if (ix) {
      z = idx.map(function (x) { var r = mod.indexModel(ix.s, { baseDate: pts[b].date, endDate: pts[x].date }); return r ? r.pct : pts[x].date <= pts[b].date ? 0 : null; });
    }
    return { pts: pts, m: m, b: b, idx: idx, y: y, z: z, ix: ix, fin: fin, pct: y.length ? y[y.length - 1] : null };
  }
  var A = R.annees, MA = A.mots;
  function indiceDeLAnnee(m, avec) {
    var tous = (H.idx || []).filter(Boolean), r = null;
    R.indices.forEach(function (x) {
      var re = x.motif && new RegExp(x.motif, "i"); if (r || x.avec !== avec) return;
      tous.forEach(function (s) { if (r || !(x.officiel ? s.officiel && s.officiel.depuis : !s.estimated && re.test(s.label + " " + s.symbol))) return; var v = mod.indexModel(s, m); if (v) r = { s: s, pct: v.pct }; });
    });
    return r;
  }
  function annees() {
    var pts = points(), l = [], c = courbe();
    if (!pts.length || perimee(pts) || divisions().length || (P().stats || {}).valuationComplete === false) return null;
    for (var a = +pts[0].date.slice(0, 4), z = +pts[pts.length - 1].date.slice(0, 4); a <= z; a++) {
      var sub = pts.filter(function (p) { return +p.date.slice(0, 4) <= a; }), fin = sub[sub.length - 1];
      if (+fin.date.slice(0, 4) !== a) return null;
      var m = NEXT.periodModel(sub.length > 1 ? sub : [fin, fin], "janvier"); if (!m || m.unmeasurable) return null;
      var base = m.inception ? 0 : num(sub.filter(function (p) { return p.date === m.baseDate; })[0].netContributionsXOF);
      l.push({ an: a, m: m, avec: indiceDeLAnnee(m, true), sans: indiceDeLAnnee(m, false), verse: num(fin.netContributionsXOF) - base, part: NEXT.contribModel(c.attribution, sub, "janvier"),
        bout: m.inception && m.startDate.slice(5) > "01-10" ? dire(MA.depuis, { date: frDate(m.startDate) }) : a === z && m.endDate.slice(5) < "12-28" ? dire(MA.jusque, { date: frDate(m.endDate) }) : "" });
    }
    return A.recentes ? l.reverse() : l;
  }
  function carteAnnees() {
    var l = annees(); if (!l || !l.length) return "";
    var mx = Math.max.apply(null, [1].concat(l.map(function (x) { return Math.max(Math.abs(x.m.pct || 0), Math.abs((x.avec || x.sans || { pct: 0 }).pct)); })));
    var barre = function (mot, v, cls) { return '<span class="v2-anb ' + cls + '"><em>' + esc(mot) + '</em><span class="v2-bar">' + (v == null ? "" : '<i style="width:' + Math.max(A.barreMini, Math.abs(v) / mx * 100).toFixed(1) + '%"></i>') + '</span><b class="num">' + (v == null ? esc(MA.pasMesure) : pct(v)) + '</b></span>'; };
    var h = l.map(function (x) {
      var b = x.avec || x.sans;
      return '<button type="button" class="v2-an" data-v2-feuille="annee:' + x.an + '" data-an="' + x.an + '" data-g="' + x.m.gain + '" data-p="' + x.m.pct + '" data-b="' + (b ? b.pct : "") + '"><span class="v2-anh"><strong>' + x.an + '</strong>' + (x.bout ? '<small>' + esc(x.bout) + '</small>' : "") + '<b class="num ' + sens(Math.round(x.m.gain)) + '">' + sm(x.m.gain) + '</b>' + V2.chevron() + '</span>' +
        barre(MA.toi, x.m.pct, x.m.pct < 0 ? "toi down" : "toi") + (b || !indicesEnCours() ? barre(MA.bourse, b ? b.pct : null, "bourse") : "") + '</button>';
    }).join("");
    return V2.carte(V2.tete(esc(MA.titre)) + h, "v2-bloc v2-ans", 'data-k="annees"');
  }
  function feuilleAnnee(an) {
    var x = (annees() || []).filter(function (y) { return String(y.an) === String(an); })[0]; if (!x) return '<p class="v2-note">' + esc(MA.pasMesure) + '</p>';
    var rang = function (lib, val, k, cls) { return '<div class="v2-add" data-k="' + k + '"><span>' + esc(lib) + '</span><b class="num ' + (cls || "") + '">' + val + '</b></div>'; };
    var ref = x.avec || x.sans, d = ref && x.m.pct != null ? Math.round(x.m.pct * 10) / 10 - Math.round(ref.pct * 10) / 10 : null, n = d == null ? 0 : Math.abs(Math.round(d * 10) / 10);
    var dit = d == null ? "" : n === 0 ? MA.egal : dire(d > 0 ? MA.devant : MA.derriere, { ecart: n < 1 ? MA.petit : dire(MA.environ, { n: String(Math.round(n)) }) });
    var div = (P().dividendLedger || []).reduce(function (s, t) { return String(t.date || "").slice(0, 4) === String(an) ? s + num(t.amountXOF) : s; }, 0);
    var by = (x.part && x.part.by) || {}, l = Object.keys(by).filter(function (t) { return Math.round(by[t]) !== 0; }).sort(function (a, b) { return by[b] - by[a]; });
    var bloc = function (titre, liste, k) { return liste.length ? '<h3 class="v2-anst">' + esc(titre) + '</h3>' + liste.map(function (t) { return '<div class="v2-add" data-k="' + k + '" data-v="' + by[t] + '"><span>' + V2.avec(t, "petit", esc(nom(t))) + '</span><b class="num ' + sens(Math.round(by[t])) + '">' + sm(by[t]) + '</b></div>'; }).join("") : ""; };
    return '<p class="big num ' + sens(Math.round(x.m.gain)) + '" data-k="an-gain">' + V2.grand(sm(x.m.gain)) + '</p>' + (dit ? '<p class="v2-andit" data-k="an-dit">' + esc(dit) + '</p>' : "") +
      rang(MA.toi, x.m.pct == null ? ABS : pct(x.m.pct), "an-toi") + (x.avec ? rang(MA.avec, pct(x.avec.pct), "an-avec") : "") + (x.sans ? rang(MA.sans, pct(x.sans.pct), "an-sans") : "") +
      (Math.round(x.verse) ? rang(x.verse < 0 ? MA.retire : MA.verse, fm(Math.abs(x.verse)), "an-verse") : "") + (div ? rang(MA.dividendes, fm(div), "an-div") : "") +
      bloc(MA.plus, l.filter(function (t) { return by[t] > 0; }).slice(0, A.societes), "an-plus") + bloc(MA.moins, l.filter(function (t) { return by[t] < 0; }).reverse().slice(0, A.societes), "an-moins") +
      (x.avec && x.avec.s.officiel && x.m.baseDate < x.avec.s.officiel.depuis ? '<p class="v2-note" data-k="an-estime">' + esc(MA.estimation) + '</p>' : "");
  }
  function ecartDeGain(t, i) { var v = function (x) { return num(t.pts[x].totalValueXOF) - num(t.pts[x].netContributionsXOF); }; return t.m.inception ? v(i) : v(i) - v(t.b); }
  function pct(v, d) { return v == null ? ABS : sPct(v, d == null ? R.decimales.titre : d); }

  function choixPortefeuille() {
    var d = D(), act = (d.portfolios || []).filter(function (p) { return p && p.status === "ACTIVE"; }), cur = String(d.portfolioId || ""), tout = cur === "ALL";
    var meta = (d.portfolios || []).filter(function (p) { return p && p.portfolioId === cur; })[0], lab = tout ? NEXT.txt.tousPortefeuilles : (meta && meta.name) || (P().name && P().name !== cur ? P().name : NEXT.txt.portefeuille);
    if (NEXT.state.reader || !NEXT.screens.me || typeof NEXT.screens.me.switchTo !== "function") return '<span class="v2-pfb" data-k="pf-actuel">' + esc(lab) + '</span>';
    if (CFG.v2.operations) return '<button type="button" class="v2-pfb" id="pfBtn" data-v2-vue="portefeuilles" aria-label="' + esc(NEXT.txt.changerPortefeuille + " : " + lab) + '"><span>' + esc(lab) + '</span>' + V2.icone("bas") + '</button>';
    var opt = function (id, n) { var on = id === cur; return '<button type="button" role="option" class="pf-opt" data-pf-pick="' + esc(id) + '" aria-selected="' + on + '">' + esc(n) + (on ? '<span aria-hidden="true"> ✓</span>' : "") + '</button>'; };
    var opts = act.map(function (p) { return opt(p.portfolioId, p.name); });
    if (act.length > 1) opts.push(opt("ALL", NEXT.txt.tousPortefeuilles));
    return '<div class="pf-sel" data-k="pf-selecteur"><button type="button" class="v2-pfb" id="pfBtn" data-pf-menu aria-haspopup="listbox" aria-expanded="' + !!NEXT.pfMenuOuvert + '" aria-label="' + esc(NEXT.txt.changerPortefeuille + " : " + lab) + '"><span>' + esc(lab) + '</span>' + V2.icone("bas") + '</button>' +
      (NEXT.pfMenuOuvert ? '<div class="pf-list" data-k="pf-liste"><div role="listbox" aria-label="' + esc(NEXT.txt.changerPortefeuille) + '" style="display:grid">' + opts.join("") + '</div><button type="button" class="pf-opt" data-nav="me">' + esc(M.reglages) + '</button></div>' : "") + '</div>';
  }
  function entete() {
    var tout = String(D().portfolioId || "") === "ALL" || !NEXT.ops;
    var plus = NEXT.state.reader ? "" : '<button type="button" class="btn primary' + (tout ? " locked" : "") + '" data-plus' + (tout ? ' aria-disabled="true"' : "") + ' aria-label="' + esc(M.ajouterAria) + '">' + V2.icone("plus") + esc(M.ajouter) + '</button>';
    return '<div class="v2-haut">' + choixPortefeuille() + plus + '</div>';
  }
  function ligneGain(g, fin, chevron) { return chg(g.g, sm(g.g)) + ' <span class="v2-fin">' + esc(fin) + '</span>' + (chevron ? V2.chevron() : ""); }
  function hors(modele, cle) { var x = V2.horsTotal(modele); return x ? '<p class="v2-note" data-k="' + cle + '">' + esc(x) + '</p>' : ""; }
  function valeur() {
    var ec = NEXT.etatCours(), absents = ec.sans.length > 0 && ec.etat === "absents";
    if (absents) return '<div class="v2-h" role="alert" data-k="cours-absents"><p class="label" id="v2Label">' + esc(M.vautSansDate) + '</p><p class="big"><span data-k="valeur">' + esc(M.coursAbsents) + '</span></p><p class="v2-note">' + esc(M.coursAbsentsTexte) + '</p><button type="button" class="btn" data-retry>' + esc(NEXT.txt.reessayer) + '</button></div>';
    var date = mod.coursModel(P().positions).date, g = gainEnTete();
    return '<div class="v2-h" aria-live="polite"><p class="label" id="v2Label">' + esc(date ? dire(M.vaut, { date: fmtDate(date, { day: "numeric", month: "long" }) }) : M.vautSansDate) + '</p>' +
      '<p class="big num"><span id="v2Valeur" data-k="valeur">' + V2.grand(fm(P().totalValueXOF)) + '</span>' + V2.oeil() + '</p>' +
      (g.texte ? '<span class="v2-gain" id="v2Gain" data-k="gain"><span class="v2-fin">' + esc(g.texte) + '</span></span>' : '<button type="button" class="v2-gain num" id="v2Gain" data-k="gain" data-v2-vue="gain">' + ligneGain(g, periode()[2], true) + '</button>') +
      '<p class="v2-l2 num">' + esc(M.verse) + ' <b id="v2Verse" data-k="verse">' + fm((P().stats || {}).netContributionsXOF) + '</b>' + (periode()[2] === M.depuisLeDebut ? "" : " " + esc(M.depuisLeDebut)) + '</p>' + (g.note ? '<p class="v2-note" data-k="per-note">' + esc(g.note) + '</p>' : "") + hors(R.horsTotal.total, "total-sans") + (peutEcrire() ? divisions().map(function (x) { return V2.boutonDivision(x, divisions().length > 1); }).join("") : "") + '</div>';
  }
  function erreur() { return '<div role="alert"><p class="v2-note">' + esc(M.grapheErreur) + '</p><button type="button" class="btn" data-v2-retry>' + esc(NEXT.txt.reessayer) + '</button></div>'; }
  function graphe() {
    if (enCalcul()) return V2.attente(M.grapheAttente, R.graphe.hauteur, "graphe-attente");
    if (H.histPhase === "error") return erreur();
    var t = trace();
    if (!t) return '<p class="v2-note" data-k="graphe-vide">' + esc(divisions().length ? M.courbeDivisionVide : points().length < 2 ? M.grapheVide : M.gainIndisponible) + '</p>';
    var coul = t.pct < 0 ? "var(--down)" : "var(--up)", nomIx = t.ix && t.ix.autre ? t.ix.s.label : M.brvm;
    return '<div class="v2-bleed"><div id="v2Graphe" class="v2-gr" tabindex="0" role="group" aria-label="' + esc(M.graphe) + '"></div><div class="v2-dt num" id="v2Dates"></div></div>' +
      (perimee(t.pts) ? '<p class="v2-note" data-k="courbe-arretee">' + esc(dire(divisions().length ? M.courbeDivision : M.courbeArretee, { date: frDate(t.pts[t.pts.length - 1].date) })) + '</p>' : "") +
      '<p class="v2-face">' + esc(M.face) + '</p><div class="v2-leg num"><span><i style="background:' + coul + '"></i>' + esc(M.toi) + ' <b id="v2Toi" data-k="toi" data-pct="' + t.pct + '" style="color:' + coul + '">' + pct(t.pct) + '</b></span>' +
      '<span><i></i>' + esc(nomIx) + ' <b id="v2Brvm" data-k="brvm" data-pct="' + (t.fin == null ? "" : t.fin) + '">' + (t.fin == null ? esc(indicesEnCours() ? M.indiceAttente : M.sansIndice) : pct(t.fin)) + '</b></span>' +
      '<button type="button" class="v2-i" data-v2-feuille="indice" aria-label="' + esc(M.aide) + '"><span aria-hidden="true">i</span></button></div>' + (V2.sousLaCourbe ? V2.sousLaCourbe(t) : "");
  }
  function periodes() {
    var an = NEXT.screens.analyse && NEXT.screens.analyse.model, dates = !NEXT.state.reader && an && an.has && an.has("periode") && NEXT.periode;
    return V2.segment(periodesDites(), E.per, "data-v2-per", M.periode) + (dates ? '<button type="button" class="v2-dates" data-v2-dates>' + esc(M.dates) + '</button>' : "");
  }
  function signaux() {
    var p = P(), l = [];
    var suivre = NEXT.screens.follow && NEXT.screens.follow.model;
    if (mod.notesOn() && suivre && mod.NT.dv.p === "ready") {
      var prochain = suivre.upcoming(NEXT.localDay(), mod.NT.dv.d).filter(function (x) { return x.qty > 0; })[0];
      if (prochain) l.push(V2.ligne({ icone: "argent", logo: prochain.ticker, nom: esc(M.prochainDividende), sous: esc(dire(prochain.kind === "ex" ? M.detachement : M.paiement, { nom: nom(prochain.ticker), date: fmtDate(prochain.date, { day: "numeric", month: "long" }) })), valeur: prochain.kind === "ex" && !NEXT.division(prochain.ticker, prochain.ex) ? dire(M.net, { montant: fm(Math.round(prochain.qty * prochain.per)) }) : "",  attrs: vers("dividendes", 'data-nav="follow"') + ' data-k="prochain-div"' }));
    }
    if (mod.notesOn()) mod.noteModel(p).filter(function (n) { return n.k !== "regle"; }).forEach(function (n) {
      l.push(V2.ligne({ icone: n.k === "div" ? "argent" : "alerte", nom: n.t, sous: V2.masque() ? "" : n.s, attrs: (n.a === "act" ? "data-v2-operations" : vers("moi", 'data-nav="follow"', "alertes")) + ' data-note="' + n.k + '"' }));
    });
    return l.length ? V2.carte(l.join(""), "", 'data-k="signaux"') : "";
  }
  function mini(t, gain) {
    var d = H.sp && H.sp[t], lg = H.lg && H.lg[t], v;
    if (E.per === "mois") v = d ? d.slice(-R.graphe.spark) : lg && lg.c;
    else if (E.per === "debut") v = lg ? lg.c : d;
    else { var pts = points(), fin = pts.length ? pts[pts.length - 1].date : NEXT.localDay(), deb = E.per === "an" ? NEXT.unAnAvant(fin) : fin.slice(0, 4) + "-01-01", sem = Math.ceil((Date.parse(fin) - Date.parse(deb)) / 6048e5) + 1; v = lg ? lg.c.slice(-sem) : d; }
    v = (v || []).map(Number).filter(function (x) { return isFinite(x) && x > 0; });
    if (v.length < 5) return "<span></span>";
    var pas = Math.max(1, Math.floor(v.length / R.graphe.miniPoints)), u = v.filter(function (x, i) { return (v.length - 1 - i) % pas === 0; }), mn = Math.min.apply(null, u), mx = Math.max.apply(null, u);
    var ev = u[u.length - 1] - u[0], cls = ev > 0 ? "up" : ev < 0 ? "down" : "";
    if (gain != null && ((gain < 0 && ev > 0) || (gain > 0 && ev < 0))) cls = "";
    return '<svg class="v2-sp ' + cls + '" viewBox="0 0 72 28" aria-hidden="true" focusable="false"><polyline points="' + u.map(function (y, i) { return (2 + i * 68 / (u.length - 1)).toFixed(1) + "," + (25 - (y - mn) / (mx - mn || 1) * 22).toFixed(1); }).join(" ") + '"/></svg>';
  }
  function gainPct(x) { return mod.gainPctOf(x); }
  function contributions() { var c = courbe(), pts = points(); if (!c || perimee(pts)) return null; return NEXT.contribModel(c.attribution, pts, E.per); }
  function poids() { var g = groupes(), o = {}; colorer(parSociete().concat(g.argent ? [g.argent] : [])).forEach(function (x) { if (!x.cash) o[x.t] = x.dit; }); return o; }
  function actions() {
    var l = lignes(), debut = E.per === "debut", c = debut ? null : contributions(), jour = mod.coursModel(P().positions).date, parts = poids(), sansCours = NEXT.etatCours().sans;
    var rangs = l.map(function (x) {
      var t = x.ticker, w = parts[t], q = cotation(t), d = q ? String(q.date || "").slice(0, 10) : "", g = gainPct(x), bas;
      var arret = sansCours.indexOf(t) >= 0 ? V2.connu(t) : null;
      if (sansCours.indexOf(t) >= 0) { w = null; bas = arret ? '<small class="num" data-k="dernier-cours">' + esc(dire(R.horsTotal.dernier, { cours: T.F(arret.close), date: V2.dateCourte(arret.date) })) + '</small>' : ""; }
      else if (x.divisionAPrendre) bas = '<small>' + esc(M.auPrixAchat) + '</small>';
      else if (debut) bas = g == null ? '<small>' + esc(x.pendingQuote ? M.ligneAttente : M.ligneInconnue) + '</small>' : '<small class="num ' + sens(g) + '" data-k="gain">' + sPct(g, R.decimales.ligne) + '</small>';
      else { var k = c && c.by[t]; bas = enCalcul() ? '<small class="v2-att" role="img" data-k="attente" aria-label="' + esc(M.calcul) + '"></small>' : k == null ? '<small>' + esc(H.histPhase === "error" ? M.nonCharge : M.nonMesure) + '</small>' : '<small class="num ' + sens(Math.round(k)) + '" data-k="contrib">' + sm(k) + '</small>'; }
      var vieux = d && jour && d < jour ? " · " + dire(M.ancienCours, { date: V2.dateCourte(d, jour) }) : "";
      return '<button type="button" class="v2-row" data-v2-fiche="' + esc(t) + '" data-ticker="' + esc(t) + '"><span class="v2-n">' + V2.avec(t, "liste", '<b>' + esc(nom(t)) + '</b><small>' + esc(t) + (w == null ? "" : " · " + esc(w)) + esc(vieux) + '</small>' + (x.divisionAPrendre ? '<small class="v2-division" data-k="division">' + esc(M.divisionCourt) + '</small>' : "")) + '</span>' +
        mini(t, x.divisionAPrendre ? null : !debut ? (c && c.by[t] != null ? c.by[t] : null) : num(x.currentPriceXOF) > 0 ? num(x.unrealizedXOF) : null) + '<span class="v2-r"><b class="num" data-k="valeur">' + (sansCours.indexOf(t) >= 0 ? esc(!arret ? M.ligneSansCours : arret.suspendue ? R.horsTotal.ligneSuspendue : R.horsTotal.ligneSilencieuse) : fm(x.valueXOF)) + '</b>' + bas + '</span></button>';
    }).join("");
    var droite = '<small>' + esc(debut ? M.depuisAchat : dire(M.gainPeriode, { fin: periode()[2] })) + '</small>';
    return V2.carte(V2.tete(esc(M.mesActions), droite) + (rangs || '<p class="v2-note">' + esc(M.aucuneLigne) + '</p>'), "v2-bloc", 'data-k="actions"');
  }
  function groupes() {
    var secteurs = {}, ordre = [], a = P().allocation || [], sec = {};
    a.forEach(function (x) { if (x.ticker !== "CASH") sec[x.ticker] = R.secteurs[x.sectorLabel] || x.sectorLabel || M.sansSecteur; });
    var sans = NEXT.etatCours().sans;
    lignes().forEach(function (x) { if (sans.indexOf(x.ticker) >= 0) return; var n = sec[x.ticker] || M.sansSecteur; if (!secteurs[n]) { secteurs[n] = { nom: n, v: 0, societes: [] }; ordre.push(secteurs[n]); } secteurs[n].v += num(x.valueXOF); secteurs[n].societes.push({ t: x.ticker, v: num(x.valueXOF) }); });
    ordre.sort(function (x, y) { return y.v - x.v; });
    var argent = num(P().cashXOF) > 0 ? { nom: M.argent, v: num(P().cashXOF), cash: true, societes: [] } : null;
    return { secteurs: ordre, argent: argent };
  }
  function parSociete() { return lignes().map(function (x) { return { nom: nom(x.ticker), t: x.ticker, v: num(x.valueXOF) }; }).filter(function (x) { return x.v > 0; }); }
  function colorer(liste) {
    var e = V2.partsPortefeuille(), entier = function (x) { return x.cash ? e.CASH : x.t ? e[x.t] || 0 : (x.societes || []).reduce(function (a, c) { return a + (e[c.t] || 0); }, 0); }, tot = liste.reduce(function (a, x) { return a + Math.max(0, x.v); }, 0), i = 0;
    return liste.map(function (x) { var o = {}; for (var c in x) o[c] = x[c]; o.pct = entier(x); o.dit = V2.part(o.pct, tot > 0 ? x.v / tot * 100 : 0); if (!x.cash) { o.op = R.anneau.opacites[Math.min(i, R.anneau.opacites.length - 1)]; i++; } return o; });
  }
  function legende(liste, montants) {
    return liste.map(function (x) { return '<div class="v2-lg"><i class="' + (x.cash ? "v2-cash" : "") + '" style="' + (x.cash ? "" : "opacity:" + x.op) + '"></i><span>' + esc(x.nom) + '</span><b class="num"' + (x.dit === M.moinsUn ? ' aria-label="' + esc(x.dit) + '">' + esc(M.moinsUnCourt) : ">" + esc(x.dit)) + '</b>' + (montants ? '<small class="num">' + fm(x.v) + '</small>' : "") + '</div>'; }).join("");
  }
  function regroupes() {
    var g = groupes(), s = g.secteurs;
    if (s.length > R.anneau.parts) { var reste = s.slice(R.anneau.parts - 1); s = s.slice(0, R.anneau.parts - 1).concat([{ nom: M.autres, v: reste.reduce(function (a, x) { return a + x.v; }, 0), societes: reste.reduce(function (a, x) { return a.concat(x.societes); }, []) }]); }
    return colorer(s.concat(g.argent ? [g.argent] : []));
  }
  function repartition() {
    var l = regroupes(); if (!l.length || NEXT.etatCours().attendus.length) return "";
    var tete = '<button type="button" class="v2-li" data-v2-vue="repart" style="border:0;min-height:44px;padding:0"><span class="v2-t"><h2>' + esc(M.repartition) + '</h2></span>' + V2.chevron() + '</button>';
    return V2.carte(tete + '<div class="v2-anneau">' + V2.anneau(l, 112, 17) + '<div>' + legende(l, false) + '</div></div>' + hors(R.horsTotal.parts, "parts-sans"), "v2-bloc", 'data-k="repartition"');
  }
  function reglesAtteintes() {
    var f = NEXT.screens.follow && NEXT.screens.follow.model; if (!f) return null;
    if (f.aRevoir) return f.aRevoir();
    var p = P(), regles = f.rules(), vu = {};
    f.evaluate(regles, p.positions, num(p.totalValueXOF)).forEach(function (h) { vu[String(h.ruleId || f.rLabel(h.rule))] = 1; });
    return regles.length ? Object.keys(vu).length : null;
  }
  function acces() {
    var sess = mod.sessionModel(lignes()), l = [], lecteur = NEXT.state.reader === true, s = P().stats || {};
    if (sess.rows.length) l.push(V2.ligne({ icone: "barres", nom: esc(sess.today ? M.seanceJour : M.seance), sous: divisions().length ? esc(M.seanceSansDivision) : "", valeur: sm(sess.impact), classe: sens(Math.round(sess.impact)), attrs: 'data-v2-vue="seance" data-k="jour"' }));
    if (!lecteur && NEXT.screens.follow) {
      var n = reglesAtteintes();
      l.push(V2.ligne({ icone: "argent", nom: esc(M.dividendes), valeur: esc(dire(M.recus, { montant: fm(s.dividendsXOF) })), attrs: vers("dividendes", 'data-nav="follow" data-rubrique="calendrier"') + ' data-k="dividendes"' }));
      l.push(V2.ligne({ icone: "coeur", nom: esc(M.bilan), sous: esc(n ? dire(M.aRevoir, { n: n + " " + (n > 1 ? M.points : M.point) }) : M.mesRegles), attrs: vers("bilan", 'data-nav="follow" data-rubrique="regles"') + ' data-k="bilan"' }));
      if (CFG.v2.plan) l.push(V2.ligne({ icone: "cible", nom: esc(R.plan.mots.titre), sous: esc(R.plan.mots.sousLigne), attrs: 'data-v2-vue="plan" data-k="plan"' }));
    }
    l.push(V2.ligne({ icone: "liste", nom: esc(M.operations), attrs: 'data-v2-operations data-k="operations"' }));
    return V2.carte(l.join(""), "", 'data-k="acces"');
  }
  function objectif() { return mod.goalCard(D(), fm); }
  function liens() { return NEXT.state.reader || !NEXT.screens.follow ? "" : '<div class="v2-liens"><button type="button" ' + vers("moi", 'data-nav="follow" data-rubrique="alertes"', "alertes") + '>' + esc(CFG.v2.moi ? R.moi.mots.alertes : M.alertes) + '</button><button type="button" data-nav="me">' + esc(M.reglages) + '</button></div>'; }
  function pied() { return '<div class="' + (mod.coursModel(P().positions).date ? "" : "v2-sansdate") + '">' + mod.coursDates(P()) + '</div>' + liens() + mod.staleLine(P()) + NEXT.motsCarte(); }
  var BLOCS = { entete: entete, valeur: valeur, graphe: graphe, periodes: periodes, signaux: signaux, actions: actions, repartition: repartition, acces: acces, objectif: objectif, pied: pied };

  function vueGain() {
    var s = P().stats || {}, debut = E.per === "debut", g = gainEnTete(), h = V2.retour(M.gainTitre);
    if (g.texte || (debut && s.valuationComplete === false)) return h + '<p class="v2-note">' + esc(g.texte || M.gainPasDecompose) + '</p>';
    h += '<div class="v2-h"><p class="label">' + esc(dire(g.g < 0 ? M.perdu : M.gagne, { fin: periode()[2] })) + '</p><p class="big num ' + sens(Math.round(g.g)) + '" data-k="total">' + V2.grand(sm(g.g)) + '</p></div>';
    if (debut) {
      var hausse = num(s.unrealizedXOF) + num(s.realizedXOF), compte = num(s.feesAccountXOF);
      h += V2.carte('<div class="v2-add"><span>' + esc(num(s.realizedXOF) ? M.haussesVentes : M.hausse) + (num(s.feesXOF) > 0 ? '<small>' + esc(dire(M.fraisPayes, { montant: fm(s.feesXOF) })) + '</small>' : "") + '</span><b class="num" data-k="g-titres" data-v="' + hausse + '">' + sm(hausse) + '</b></div>' +
        '<div class="v2-add"><span>' + esc(M.dividendesRecus) + '</span><b class="num" data-k="g-div" data-v="' + num(s.dividendsXOF) + '">' + sm(s.dividendsXOF) + '</b></div>' +
        (Math.round(compte) ? '<div class="v2-add"><span>' + esc(M.fraisCompte) + '</span><b class="num" data-k="g-frais" data-v="' + (-compte) + '">' + sm(-compte) + '</b></div>' : ""), "v2-bloc") + carteAnnees();
    }
    var c = contributions();
    if (H.histPhase === "error") return h + erreur();
    if (!c) return h + '<p class="v2-note" data-k="pas-de-detail">' + esc(H.histPhase === "ready" ? M.pasDeDetail : M.grapheAttente) + '</p>';
    var held = {}; lignes().forEach(function (x) { held[x.ticker] = 1; });
    var l = Object.keys(c.by).filter(function (t) { return held[t] || Math.round(c.by[t]) !== 0; }).sort(function (a, b) { return c.by[b] - c.by[a]; });
    var mx = Math.max.apply(null, [1].concat(l.map(function (t) { return Math.abs(c.by[t]); })));
    var rangs = l.map(function (t) { var v = c.by[t]; return '<button type="button" class="v2-k" data-v2-feuille="ligne:' + esc(t) + '"><span>' + V2.avec(t, "petit", esc(nom(t)) + (held[t] ? "" : '<small data-k="vendue">' + esc(M.vendueCourt) + '</small>')) + '</span><span class="v2-bar"><i class="' + (v < 0 ? "down" : "") + '" style="width:' + Math.max(3, Math.abs(v) / mx * 100).toFixed(1) + '%"></i></span><b class="num ' + sens(Math.round(v)) + '" data-k="par-societe" data-v="' + v + '">' + sm(v) + '</b></button>'; }).join("");
    if (Math.round(c.other)) rangs += '<div class="v2-add"><span>' + esc(M.autreChose) + '</span><b class="num" data-k="par-autre" data-v="' + c.other + '">' + sm(c.other) + '</b></div>';
    h += V2.carte(V2.tete(esc(M.parSocieteTitre), '<small>' + esc(M.dividendesCompris) + '</small>') + rangs, "v2-bloc");
    if (Math.round(c.gain) !== Math.round(g.g)) h += '<p class="v2-note" data-k="arrete">' + esc(dire(M.arreteAu, { date: frDate(c.endDate) })) + '</p>';
    return h;
  }
  function feuilleLigne(t) {
    var x = lignes().filter(function (p) { return p.ticker === t; })[0], c = contributions(), v = c && c.by[t];
    var rang = function (lib, val, note, cls) { return '<div class="v2-add"><span>' + esc(lib) + (note ? '<small>' + esc(note) + '</small>' : "") + '</span><b class="num ' + (cls || "") + '">' + val + '</b></div>'; };
    return (x ? rang(M.achat, fm(x.costXOF), num(x.buyFeesXOF) > 0 ? dire(M.dontFrais, { montant: fm(x.buyFeesXOF) }) : "") + rang(M.valeur, num(x.currentPriceXOF) > 0 ? fm(x.valueXOF) : esc(M.ligneInconnue)) + rang(M.dividendesRecus, fm(x.dividendsXOF)) : '<p class="v2-note">' + esc(M.vendue) + '</p>') +
      (v == null ? "" : rang(dire(M.gainPeriode, { fin: periode()[2] }), sm(v), M.dividendesCompris, sens(Math.round(v)))) + '<button type="button" class="btn v2-large" data-v2-fiche="' + esc(t) + '">' + esc(M.voirFiche) + '</button>';
  }
  function vueRepart() {
    var g = groupes(), socs = parSociete(), parSec = E.part !== "societe";
    var liste = colorer((parSec ? g.secteurs : socs).concat(g.argent ? [g.argent] : []));
    if (parSec) liste.forEach(function (x) { if (!x.cash) x.attrs = 'data-v2-sec="' + esc(x.nom) + '"'; });
    var centre = '<text x="50" y="49" text-anchor="middle" font-size="17" font-weight="800">' + socs.length + '</text><text class="v2-sous" x="50" y="60" text-anchor="middle" font-size="7.5">' + esc(socs.length > 1 ? M.societes : M.societe) + '</text>';
    var rangs = liste.map(function (x) {
      var tete = '<i class="' + (x.cash ? "v2-cash" : "") + '" style="' + (x.cash ? "" : "opacity:" + x.op) + '"></i><span>' + (x.t ? V2.avec(x.t, "petit", esc(x.nom)) : esc(x.nom)) + '</span><b class="num">' + esc(x.dit) + '</b><small class="num">' + fm(x.v) + '</small>';
      if (x.cash) return '<div class="v2-lg">' + tete + '</div>';
      if (!parSec) return '<button type="button" class="v2-lg" data-v2-fiche="' + esc(x.t) + '">' + tete + '</button>';
      var ouvert = E.ouvert === x.nom;
      return '<button type="button" class="v2-lg" data-v2-sec="' + esc(x.nom) + '" aria-expanded="' + ouvert + '">' + tete + '</button>' +
        (ouvert ? '<div class="v2-dedans">' + x.societes.map(function (c) { return '<div><button type="button" class="linkbtn" data-v2-fiche="' + esc(c.t) + '">' + V2.avec(c.t, "petit", esc(nom(c.t))) + '</button><span class="num">' + fm(c.v) + '</span></div>'; }).join("") + '</div>' : "");
    }).join("");
    var gros = colorer(socs.concat(g.argent ? [g.argent] : [])).filter(function (x) { return !x.cash; })[0];
    return V2.retour(M.repartition) + V2.segment([["secteur", M.parSecteur], ["societe", M.parSociete]], parSec ? "secteur" : "societe", "data-v2-part", M.repartition) +
      '<div class="v2-centre">' + V2.anneau(liste, 214, 14, centre) + '</div>' + V2.carte(rangs, "v2-lignes") + hors(R.horsTotal.parts, "parts-sans") + noteDivision(M.divisionParts) + (gros && !divisions().length && !NEXT.etatCours().attendus.length ? '<p class="v2-pied" data-k="plus-grosse">' + esc(dire(M.plusGrosse, { nom: gros.nom, pct: gros.dit })) + '</p>' : "");
  }
  function vueSeance() {
    var sess = mod.sessionModel(lignes()), rows = sess.rows.slice().sort(function (a, b) { return b.impact - a.impact; });
    var h = V2.retour(sess.today ? M.seanceJour : M.seance);
    var muettes = sess.silencieuses.length ? '<p class="v2-note" data-k="sans-echange">' + esc(dire(R.horsTotal.seance, { noms: sess.silencieuses.map(nom).join(" et ") })) + '</p>' : "";
    if (!rows.length) return h + (noteDivision(M.divisionPasComptee) || muettes || '<p class="v2-note">' + esc(M.gainInconnu) + '</p>');
    h += '<div class="v2-h"><p class="label">' + esc(majuscule(fmtDate(sess.date, { weekday: "long", day: "numeric", month: "long" }))) + '</p><p class="big num ' + sens(Math.round(sess.impact)) + '" data-k="total">' + V2.grand(sm(sess.impact)) + '</p></div>';
    var l = rows.map(function (r) { return '<button type="button" class="v2-add v2-li" data-v2-fiche="' + esc(r.ticker) + '"><span class="v2-t">' + V2.avec(r.ticker, "liste", esc(nom(r.ticker)) + '<small class="num ' + sens(r.impact) + '">' + (r.pct == null ? ABS : sPct(r.pct, 1)) + '</small>') + '</span><b class="num ' + sens(Math.round(r.impact)) + '" data-k="effet" data-v="' + r.impact + '">' + sm(r.impact) + '</b></button>'; }).join("");
    return h + V2.carte(V2.tete(esc(M.seanceActions)) + l, "v2-bloc") + noteDivision(M.divisionPasComptee) + muettes + (sess.missing ? '<p class="v2-note" data-k="sans-variation">' + esc(dire(M.sansVariation, { n: sess.missing })) + '</p>' : "");
  }
  function information() {
    var t = trace(), ix = t && t.ix, liste = (H.idx || []).filter(function (s) { return s && !s.estimated; });
    var o = ix && ix.avec && ix.s.officiel, texte = !ix ? (indicesEnCours() ? M.infoIndiceAttente : H.idxPhase === "error" ? M.infoIndiceErreur : M.infoSansIndice) : ix.avec ? M.infoAvec : (ix.repli ? M.infoRepli + " " : "") + dire(M.infoSans, { indice: ix.s.label });
    if (o && t.pts[t.b].date < o.depuis) texte += " " + dire(M.infoAvant, { annee: o.depuis.slice(0, 4) });
    var corps = '<p>' + esc(M.infoToi) + '</p><p data-k="info-indice">' + esc(texte) + '</p>';
    if (H.idxPhase === "error") corps += '<button type="button" class="btn" data-v2-indices>' + esc(NEXT.txt.reessayer) + '</button>';
    if (liste.length > 1) corps += '<label>' + esc(M.autreIndice) + '<select id="v2Indice" data-v2-indice><option value="">' + esc(M.indiceDefaut) + '</option>' + liste.map(function (s) { return '<option value="' + esc(s.symbol) + '"' + (s.symbol === E.indice ? " selected" : "") + '>' + esc(s.label) + '</option>'; }).join("") + '</select></label>';
    return corps;
  }
  function html() { return R.accueil.map(function (b) { return BLOCS[b] ? BLOCS[b]() : ""; }).join(""); }

  function dessiner() {
    var el = document.getElementById("v2Graphe"), t = el && trace(); if (!t) return;
    var coul = t.pct < 0 ? "var(--down)" : "var(--up)", series = [{ v: t.y, couleur: coul, epaisseur: 3.2, cls: "v2-toi" }], n = t.idx.length;
    if (t.z) series.push({ v: t.z, couleur: "var(--muted)", epaisseur: 2, opacite: 0.65, cls: "v2-brvm" });
    var ids = ["v2Label", "v2Valeur", "v2Gain", "v2Verse", "v2Toi", "v2Brvm"], depart = {};
    ids.forEach(function (id) { var x = document.getElementById(id); if (x) depart[id] = x.innerHTML; });
    var ecrire = function (id, v) { var x = document.getElementById(id); if (x) x.innerHTML = v; };
    V2.tracer(el, { jours: t.idx.map(function (i) { return t.pts[i].date; }), dates: document.getElementById("v2Dates"), hauteur: R.graphe.hauteur, marge: R.graphe.marge, series: series, label: M.graphe, etiquette: function (v) { return sPct(v, Number.isInteger(v) ? 0 : 1); },
      lire: function (i, bout) {
        if (bout) { ids.forEach(function (id) { if (depart[id] !== undefined) ecrire(id, depart[id]); }); return; }
        var k = t.idx[i], p = t.pts[k];
        ecrire("v2Label", esc(dire(M.leJour, { date: frDate(p.date) }))); ecrire("v2Valeur", V2.grand(fm(p.totalValueXOF))); ecrire("v2Gain", ligneGain({ g: ecartDeGain(t, k) }, M.aCetteDate, false)); ecrire("v2Verse", fm(p.netContributionsXOF));
        ecrire("v2Toi", pct(t.y[i])); ecrire("v2Brvm", t.z && t.z[i] != null ? pct(t.z[i]) : ABS);
      } });
  }

  var redessiner = V2.redessiner;
  V2.gestes(["portfolio", "gain", "repart", "seance"], {
    "[data-v2-per]": function (x) { E.per = x.getAttribute("data-v2-per"); redessiner('[data-v2-per="' + E.per + '"]'); },
    "[data-v2-part]": function (x) { E.part = x.getAttribute("data-v2-part"); E.ouvert = ""; redessiner('[data-v2-part="' + E.part + '"]'); },
    "[data-v2-sec]": function (x) { var s = x.getAttribute("data-v2-sec"); E.ouvert = E.ouvert === s ? "" : s; redessiner('button[data-v2-sec="' + s.replace(/"/g, '\\"') + '"]'); },
    "[data-v2-dates]": function () { NEXT.ouvrirOutil("periode"); },
    "[data-v2-retry]": function () { H.histPhase = "idle"; NEXT.refresh(); }
  });
  V2.gestes(["indice"], { "[data-v2-indices]": function () { H.idxPhase = "idle"; NEXT.refresh(); } });
  window.addEventListener("online", function () { var e = ["histPhase", "idxPhase"].filter(function (k) { return H[k] === "error"; }); e.forEach(function (k) { H[k] = "idle"; }); if (e.length) NEXT.refresh(); });
  V2.gestes(["indice"], { "#v2Indice": function (x) { E.indice = x.value; redessiner("#v2Indice"); } }, "change");

  function charger() { vieux.mount(); if (H.spPhase === "ready") mod.loadLong(); }
  function pret() { mod.oublierAutrePortefeuille(D()); return lignes().length > 0; }
  vieux.v2 = { pret: pret, titre: function () { return M.titre; }, html: html, charger: charger, tracer: dessiner };
  V2.declarer("portfolio", { pret: pret, titre: function () { return M.titre; }, html: html, charger: charger, tracer: dessiner });
  V2.declarerVue("gain", { titre: function () { return M.gainTitre; }, html: function () { pret(); return vueGain(); }, charger: charger });
  V2.declarerVue("repart", { titre: function () { return M.repartition; }, html: vueRepart, charger: charger });
  V2.declarerVue("seance", { titre: function () { return M.seance; }, html: vueSeance, charger: charger });
  V2.premiere = function (o) {
    var off = o.occupe ? " disabled" : "", nomEcran = M.titre;
    return '<div class="v2 v2-premier creation" data-ecran="premier" aria-busy="' + !!o.occupe + '"><p class="v2-pf">' + esc(nomEcran) + '</p><h1 id="pageTitle">' + esc(M.premierTitre) + '</h1><p class="v2-lead">' + esc(M.premierLead) + '</p>' +
      V2.carte('<label class="v2-li"><span class="v2-ic">' + V2.icone("releve") + '</span><span class="v2-t">' + esc(M.premierReleve) + '<small>' + esc(M.premierReleveSous) + '</small></span>' + V2.chevron() + '<input id="premierFichier" type="file" data-premier accept="' + esc(o.fichiers) + '" aria-label="' + esc(M.premierReleve) + '"' + off + '></label>' +
        V2.ligne({ icone: "plus", nom: esc(M.premierMain), attrs: "data-sans-releve" + off })) +
      '<p class="status" role="status" aria-live="polite">' + esc(o.message || "") + '</p><p class="v2-note">' + o.priveHtml + '</p></div>';
  };
  V2.annees = annees;
  V2.courbePortefeuille = { trace: trace, charger: charger, avecDividendes: function () { var t = trace(); return !!(t && t.ix && t.ix.avec); }, enCours: function () { return enCalcul() || indicesEnCours(); }, enDoute: function () { return divisions().length > 0 || perimee(points()); } };
  V2.declarerFeuille("ligne", { titre: nom, code: function (t) { return t; }, html: feuilleLigne });
  V2.declarerFeuille("annee", { titre: function (an) { return dire(MA.feuille, { annee: an }); }, html: feuilleAnnee });
  V2.declarerFeuille("indice", { titre: function () { return M.infoTitre; }, html: information });
  NEXT.redessiner();
})();
;
(function () {
  "use strict";
  var NEXT = window.NEXT, CFG = window.STONE_NEXT_CONFIG;
  if (!CFG.v2 || !CFG.v2.societe || !NEXT.v2 || !NEXT.screens.fiche) return;
  var V2 = NEXT.v2, R = NEXT.v2R.societe, M = R.mots, T = NEXT.fmt, FI = NEXT.screens.fiche.model, CP = NEXT.comptes && NEXT.comptes.api, NB = NEXT.f.nbsp, SYM = NEXT.f.symbole, ABS = NEXT.f.absent;
  var esc = V2.esc, num = T.num, F = T.F, fm = V2.F, sm = V2.sF, sPct = T.sPct, chg = T.chg, frDate = T.frDate, sens = V2.sens;
  var E = { sub: null, onglet: {}, demande: "", jour: "", chiffre: "rn", mesure: R.cases[0].id, o: null, pf: "" };

  function S() { return NEXT.state; }
  function D() { return S().data || {}; }
  function lecteur() { return S().reader === true; }
  function ici() { var s = S().sub; return !s ? "" : s.kind === "v2" ? String(s.ticker || "").split(":")[1] || "" : String(s.ticker || ""); }
  function connu(x) { return typeof x === "number" && isFinite(x); }
  function nomDe(t) { var n = V2.nom(t), x = n === t && CP && CP.vue() ? CP.titre(t) : null; return x ? CP.nom(x.nom) : n; }
  function dire(t, vars) { return V2.dire(t, vars).replace(/ ([:;?!])/g, NB + "$1"); }
  function maj(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function n0(v) { return NEXT.f.nombre(v); }
  function nq(v) { return V2.masque() ? NEXT.v2R.mots.masque : n0(v); }
  function dec(v, d) { return NEXT.f.tight(NEXT.f.dec(v, d)); }
  function pc(v, d) { return sPct(v, d).replace(/^\+/, ""); }
  function unite(v, u, d) { return u === "%" ? pc(v, d) : dec(v, d) + NB + SYM; }
  function actions(n) { return n > 1 ? M.actions : M.action; }
  function date(iso, o) { return V2.date(iso, o).replace(/^1(?=\s)/, M.premier); }
  function jourMois(iso) { return date(iso, { day: "numeric", month: "long" }); }
  function moisAn(iso) { return V2.date(iso, { month: "short", year: "numeric" }); }
  function jourCourt(iso) { return date(iso, { day: "numeric", month: "short", year: "numeric" }); }
  function jourLong(iso) { return date(iso, { day: "numeric", month: "long", year: "numeric" }); }
  function riche(t, vars) { return esc(dire(t, vars)).replace(/\*([^*]+)\*/g, "<b>$1</b>"); }
  var ligne = V2.ligne, icone = V2.icone;
  function rangee(nom, sous, valeur, cls) { return '<div class="v2-add"><span>' + nom + (sous ? '<small>' + sous + '</small>' : "") + '</span><b class="num' + (cls ? " " + cls : "") + '">' + valeur + '</b></div>'; }
  function attente(mot, h) { return V2.attente(mot, h); }
  function phase(s) { return s.p === "none" && R.absences.indexOf(String(s.d && s.d.code || "")) < 0 ? "error" : s.p; }
  var DEPLIES = {};
  function deplies() { var s = S().sub || {}, k = s.kind + ":" + (s.ticker || ""); return DEPLIES[k] || (DEPLIES[k] = {}); }
  function replie(id, texte, titre) { var on = deplies()[id] === true; return texte ? '<button type="button" class="soc-methode" data-soc-methode aria-expanded="' + on + '" aria-controls="' + id + '">' + esc(titre || M.methode) + V2.icone("bas") + '</button><p class="soc-note" id="' + id + '"' + (on ? "" : " hidden") + '>' + esc(texte) + '</p>' : ""; }
  function panne(mot, quoi) { return '<div role="alert"><p class="soc-note" data-k="panne">' + esc(mot) + '</p><button type="button" class="btn" data-soc-reessayer="' + quoi + '">' + esc(NEXT.txt.reessayer) + '</button></div>'; }
  function clic(attr, val) { return attr + '="' + esc(val) + '"'; }
  function revenu(s) { var h = null; try { h = window.history.state; } catch (e) { } return !!(s && h && h.stoneNav === 1 && h.sub && h.sub.kind === s.kind && String(h.sub.ticker || "") === String(s.ticker || "")); }
  function neuve() { var s = S().sub, n = s !== E.sub && !revenu(s); E.sub = s; if (n && s) delete DEPLIES[s.kind + ":" + (s.ticker || "")]; return n; }

  function fenetre(f) { return FI.fenetre(f); }
  function dernier(t) {
    var q = V2.cotation(t), pts = FI.series(FI.st(t)), l = pts[pts.length - 1], k = V2.connu(t);
    return q && q.close > 0 ? { c: Number(q.close), d: String(q.date || "").slice(0, 10), pct: q.variationPct, volume: q.volume } : l ? { c: l.c, d: l.d, pct: null } : k ? { c: Number(k.close), d: String(k.date || "").slice(0, 10), pct: null } : null;
  }
  function variation(t, d) { if (d.d && (d.d < seanceBourse() || (d.d === seanceBourse() && V2.pasEchangee(d)))) return null; var g = NEXT.sessionGain({ close: d.c, variationPct: d.pct, date: d.d }, 0, FI.series(FI.st(t))); return g ? g.pct : null; }
  function seanceBourse() { return ((D().market || {}).quotes || []).reduce(function (m, q) { var d = String(q.date || "").slice(0, 10); return d > m ? d : m; }, ""); }
  function couvertes(f, l) { return l.filter(function (k) { return !(R.cacheSiCourt[k[0]] && FI.periodeCourte(f, k[0])); }); }
  function periode(f) { return couvertes(f, R.periodes).filter(function (k) { return k[0] === f.period; })[0] || R.periodes[1]; }
  function evolution(pts, i, fin) { var p = pts[0].c > 0 ? (pts[i].c / pts[0].c - 1) * 100 : null; return p == null ? "" : chg(p, sPct(p, 1)) + ' <span class="v2-fin">' + esc(fin) + '</span>'; }
  function finPeriode(f, w) { return w.court ? dire(M.depuisLe, { date: frDate(w.debut) }) : dire(M.periodeDepuis, { p: periode(f)[2], date: frDate(w.pts[0].d) }); }
  function jamaisCotee(t, f, ph) { var r = f.hist.d; return ph === "ready" ? !!r && Array.isArray(r.points) && !r.points.length : !(D().sectors || {})[t]; }
  function blocPrix(t, f) {
    var d = dernier(t), ph = phase(f.hist);
    var absents = NEXT.etatCours().etat === "absents";
    if (!d && ph !== "ready" && ph !== "none") return ph === "error" ? panne(NEXT.txt.coursAbsents, "hist") : attente(M.grapheAttente, 90);
    if (!d && absents) return '<div role="alert"><p class="soc-note" data-k="cours-absents">' + esc(NEXT.txt.coursAbsents) + '</p><button type="button" class="btn" data-retry>' + esc(NEXT.txt.reessayer) + '</button></div>';
    if (!d && !jamaisCotee(t, f, ph)) return panne(NEXT.txt.coursAbsents, "hist");
    if (!d) return '<div class="v2-h"><p class="big" data-k="cours">' + esc(M.pasCote) + '</p><p class="soc-note">' + esc(M.pasCoteTexte) + '</p></div>';
    var w = fenetre(f), v = variation(t, d), bourse = seanceBourse(), h;
    var sansEchange = d.d && d.d === bourse && V2.pasEchangee(d);
    h = '<div class="v2-h" aria-live="polite"><p class="label" id="socLabel">' + esc(d.d ? dire(M.coursDu, { date: jourMois(d.d) }) : M.cours) + '</p><p class="big num" id="socCours" data-k="cours">' + F(d.c) + '</p>' +
      '<span class="v2-gain num" id="socEvo" data-k="evolution">' + (w.pts.length > 1 ? evolution(w.pts, w.pts.length - 1, finPeriode(f, w)) : "") + '</span>' +
      ((d.d && d.d < bourse) || (window.STONE_VISITEUR && /par mois/.test(window.STONE_PUBLIC.coursSource)) ? "" : '<p class="v2-l2 num" data-k="seance">' + esc(M.seance) + ' <b class="' + sens(v) + '">' + (sansEchange ? esc(NEXT.v2R.pasEchangee) : v == null ? esc(M.variationInconnue) : sPct(v, 2)) + '</b></p>') + '</div>';
    if (window.navigator && window.navigator.onLine === false) h += '<p class="soc-note" role="status" data-k="hors-connexion">' + esc(M.horsConnexion) + '</p>';
    else if ((V2.connu(t) || {}).suspendue) h += '<p class="soc-note" data-k="suspendue">' + esc(V2.connu(t).texte) + '</p>';
    else if (d.d && bourse > d.d) h += '<p class="soc-note" data-k="cours-ancien">' + esc(dire(M.coursAncien, { date: jourMois(d.d), bourse: jourMois(bourse) })) + '</p>';
    return h;
  }
  function courbeHtml(f, id, nom, zone, dessous) {
    var p = phase(f.hist);
    if (p === "idle" || p === "loading") return attente(M.grapheAttente, R.graphe.hauteur);
    if (p === "error") return panne(M.grapheErreur, "hist");
    if (zone < 2) return '<p class="soc-note" data-k="graphe-vide">' + esc(M.grapheVide) + '</p>';
    return '<div class="v2-bleed"><div id="' + id + '" class="v2-gr soc-gr" tabindex="0" role="group" aria-label="' + esc(dire(M.grapheAria, { nom: nom })) + '"></div>' + (dessous || "") + '<div class="v2-dt num" id="' + id + 'Dates"></div></div>';
  }
  function divisions(f) { return FI.adjApplied(f).map(function (o) { return '<p class="soc-note" data-k="ajustement">' + esc(dire(o.kind === "REGROUPEMENT" ? M.regroupe : M.divise, { ratio: o.ratio, date: jourLong(o.date) })) + '</p>'; }).join(""); }
  function blocCourbe(t, f) {
    if (!dernier(t)) return "";
    var w = fenetre(f), h = courbeHtml(f, "socGraphe", nomDe(t), w.pts.length);
    return h + (f.hist.p === "ready" ? V2.segment(couvertes(f, R.periodes), periode(f)[0], "data-soc-per", M.periode) + (w.court ? '<p class="soc-note" data-k="periode-courte">' + esc(dire(M.periodeCourte, { date: jourLong(w.debut) })) + '</p>' : "") + divisions(f) : "");
  }
  function tracerCours(t) {
    var el = document.getElementById("socGraphe"), f = FI.st(t); if (!el) return;
    var w = fenetre(f), pts = w.pts, n = pts.length, v = pts.map(function (p) { return p.c; }), ids = ["socLabel", "socCours", "socEvo"], depart = {};
    ids.forEach(function (id) { depart[id] = document.getElementById(id).innerHTML; });
    var ecrire = function (id, h) { document.getElementById(id).innerHTML = h; };
    V2.tracer(el, { jours: pts.map(function (p) { return p.d; }), dates: document.getElementById("socGrapheDates"), hauteur: R.graphe.hauteur, marge: R.graphe.marge, zero: false, etendueMin: R.graphe.etendueMin, label: dire(M.grapheAria, { nom: nomDe(t) }), etiquette: n0, series: [{ v: v, couleur: v[n - 1] < v[0] ? "var(--down)" : "var(--up)", epaisseur: 3, cls: "soc-cours" }],
      lire: function (i, bout) {
        if (bout) { ids.forEach(function (id) { ecrire(id, depart[id]); }); return; }
        ecrire("socLabel", esc(dire(M.coursDu, { date: jourLong(pts[i].d) }))); ecrire("socCours", F(pts[i].c)); ecrire("socEvo", evolution(pts, i, dire(M.aCetteDate, { date: frDate(pts[i].d) })));
      } });
  }

  function vendue(t) { return ((D().portfolio || {}).holdingsLedger || []).some(function (o) { return o.type === "VENTE" && o.ticker === t; }); }
  function invitation() { return '<p class="soc-note" data-k="invitation"><a class="btn" href="' + window.STONE_PUBLIC.adresses.compte + '">' + window.STONE_PUBLIC.mots.inviteSociete + '</a></p><p class="soc-note"><a class="lien-acheter" data-k="acheter" href="' + window.STONE_PUBLIC.adresses.acheter + '">' + window.STONE_PUBLIC.mots.lienAcheter + '</a></p>'; }
  function blocPosition(t) { if (window.STONE_VISITEUR) return "";
    var p = FI.position(t), q = p ? num(p.quantity) : 0; if (!(q > 0)) return dernier(t) ? '<p class="soc-note" data-k="pos-aucune">' + esc(M.sansPosition) + '</p>' : "";
    var u = p.unrealizedXOF, cout = num(p.costXOF), g = u == null || cout <= 0 ? null : num(u) / cout * 100, dv = num(p.dividendsXOF), tot = u == null ? null : Math.round(num(u)) + Math.round(dv);
    var frais = num(p.buyFeesXOF), nomGain = u == null || num(u) >= 0 ? M.hausse : num(p.currentPriceXOF) < (cout - frais) / q ? M.baisse : M.stable;
    var horsElle = NEXT.etatCours().sans.indexOf(t) >= 0;
    var tete = '<div class="v2-tete"><button type="button" class="soc-tete" data-v2-feuille="position" data-k="position"><h2>' + esc(lecteur() ? M.positionLecteur : M.position) + '</h2><small class="num">' + (horsElle ? riche(M.positionNombre, { n: nq(q), actions: actions(q) }) : riche(M.positionTexte, { n: nq(q), actions: actions(q), valeur: fm(p.valueXOF) })) + '</small>' + V2.chevron() + '</button></div>';
    if (p.divisionAPrendre) return V2.carte(tete + '<p class="soc-note" data-k="division">' + esc(p.divisionAPrendre.texte) + '</p>' + (peutEcrire() ? V2.boutonDivision(p) : ""), "v2-bloc soc-pos", 'data-k="ma-position"');
    var question = p.attributionAVerifier && !lecteur() ? '<p class="soc-note" data-k="attribution">' + esc(p.attributionAVerifier) + '</p>' : "";
    if (horsElle) question += '<p class="soc-note" data-k="pos-hors">' + esc(NEXT.v2R.horsTotal.fiche) + '</p>';
    return V2.carte(tete + question + rangee(esc(nomGain), g == null ? (p.pendingQuote ? esc(M.enAttente) : "") : sPct(g, 1) + (frais > 0 && num(u) < 0 ? ", " + esc(M.haussePru) : ""), '<span data-k="pos-hausse" data-v="' + (u == null ? "" : num(u)) + '">' + (u == null ? ABS : sm(u)) + '</span>', sens(u)) +
      rangee(esc(M.recus), "", '<span data-k="pos-div" data-v="' + dv + '">' + sm(dv) + '</span>', sens(dv)) +
      rangee('<b>' + esc(M.total) + '</b>', vendue(t) ? esc(M.ventesAPart) : "", '<span data-k="pos-total">' + (tot == null ? ABS : sm(tot)) + '</span>', sens(tot)), "v2-bloc soc-pos", 'data-k="ma-position"');
  }
  function feuillePosition() {
    var t = ici(), p = FI.position(t); if (!p) return "";
    if (p.divisionAPrendre) return '<p class="soc-note" data-k="division">' + esc(p.divisionAPrendre.texte) + '</p>' + rangee(esc(M.divisionPaye), esc(nq(p.quantity) + " " + actions(num(p.quantity))), fm(p.costXOF)) + '<p class="soc-note"></p>';
    var q = num(p.quantity), frais = num(p.buyFeesXOF), d = dernier(t), w = FI.weight(t), g = d && FI.gainSeance(t, d.c, variation(t, d), d.d, FI.series(FI.st(t)));
    return rangee(esc(M.valeur), esc(nq(q) + " " + actions(q)), NEXT.etatCours().sans.indexOf(t) >= 0 ? ABS : fm(p.valueXOF)) +
      rangee(esc(M.pru), frais > 0 ? riche(M.pruFrais, { frais: fm(frais), sans: fm((num(p.costXOF) - frais) / q) }) : esc(M.haussePru), '<span data-k="pos-pru">' + fm(p.averageCostXOF) + '</span>') +
      (w == null ? "" : rangee(esc(M.poids), "", pc(w, 1))) + (g ? rangee(esc(M.seanceGain), d.d ? esc(jourMois(d.d)) : "", '<span data-k="pos-seance">' + sm(g.total) + '</span>', sens(Math.round(g.total))) : "") + '<p class="soc-note"></p>';
  }

  function peutEcrire() { return !lecteur() && !!NEXT.ops && NEXT.ops.model.canWrite(); }
  function blocAgir(t) { if (window.STONE_VISITEUR) return invitation();
    var l = [], cote = !!dernier(t);
    if (!lecteur() && cote) l.push(ligne({ icone: "document", nom: esc(M.ordre), sous: esc(M.ordreSous), attrs: clic("data-v2-vue", "ordre:" + t) }));
    if (peutEcrire()) l.push(ligne({ icone: "alerte", nom: esc(M.alerte), attrs: "data-alert" }));
    if (cote) l.push(ligne({ icone: "liste", nom: esc(M.historique), attrs: clic("data-v2-vue", "historique:" + t) }));
    return l.length ? V2.carte(l.join(""), "", 'data-k="agir"') : "";
  }
  function blocPlus(t) { if (window.STONE_VISITEUR) return "";
    var l = [];
    if (dernier(t)) l.push(ligne({ icone: "barres", nom: esc(M.reperes), sous: esc(M.reperesSous), attrs: 'data-v2-feuille="reperes"' }));
    if (NEXT.compareAvec && V2.cotation(t)) l.push(ligne({ icone: "balance", nom: esc(M.comparer), sous: esc(M.comparerSous), attrs: "data-fcompare" }));
    if (peutEcrire()) l.push(ligne({ icone: "plus", nom: esc(M.ajouter), attrs: "data-addop" }));
    return (l.length ? V2.carte(l.join(""), "", 'data-k="plus"') : "") + (!lecteur() && !peutEcrire() ? '<p class="soc-note" data-k="lecture-seule">' + esc(M.lectureSeule) + '</p>' : "");
  }

  function comptes() {
    if (!CP || lecteur()) return { etat: "ferme" };
    var ph = NEXT.comptes.model.etat().phase; if (ph === "error") return { etat: "panne" }; if (ph !== "ready") return { etat: "attente" };
    var v = CP.vue(), x = null, t = ici(); v.titres.forEach(function (y) { if (y.t === t) x = y; });
    return x ? { etat: "pret", v: v, x: x } : { etat: "absent" };
  }
  function comptesManquent(c) { return c.etat === "attente" ? attente(M.comptesAttente, 300) : c.etat === "panne" ? panne(M.comptesErreur, "comptes") : '<p class="soc-note" data-k="comptes-absents">' + esc(c.etat === "ferme" ? M.comptesFermes : M.comptesAbsents) + '</p>'; }
  function serie(x, k, an) { var s = x.series || {}, i = (s.years || []).indexOf(an), v = i < 0 || !s[k] ? null : s[k][i]; return connu(v) && !(k === "bnpa" && v === 0) ? v : null; }
  function decembre(x, an) { var c = null; (x.prix || []).forEach(function (p) { if (p[0] === an + "-12" && connu(p[1])) c = p[1]; }); return c; }
  function derniereAnnee(x, k) { var a = (x.series || {}).years || [], i; for (i = a.length - 1; i >= 0; i--) if (serie(x, k, a[i]) != null) return a[i]; return null; }
  function annee(x, id, an) {
    var c = serie(x, "coupon", an), b = serie(x, "bnpa", an), p = decembre(x, an);
    if (id === "div") return c != null && p > 0 ? c / p * 100 : null;
    if (id === "per") return b > 0 && p > 0 ? p / b : null;
    if (id === "part") return partAnnee(x, an);
    return serie(x, "roe", an);
  }
  function classement() { var d = carteFi(), k = d && d.card.classement; return k && k.payout && Array.isArray(k.payout.lignes) && k.payout.lignes.length >= R.partCoteMin * CP.vue().titres.length ? k.payout : null; }
  function pointPart(an) { var d = carteFi(); return (d && ((d.card.graphiques || {}).payout || []).filter(function (z) { return Number(z.exercice) === an && z.value != null; })[0]) || null; }
  function graphePart(an) { var p = pointPart(an); return p ? num(p.value) * 100 : null; }
  function partPubliee(x, an) {
    var b = serie(x, "bnpa", an), l = (x.divs || []).filter(function (z) { return String(z[0]).slice(0, 4) === String(an); });
    return b > 0 && l.length && l.every(function (z) { return connu(z[2]); }) ? l.reduce(function (s, z) { return s + z[2]; }, 0) / b * 100 : null;
  }
  function partDe(x) { var k = classement(), l = k && k.lignes.filter(function (z) { return z.ticker === x.t; })[0]; return l ? num(l.valeur) * 100 : k ? null : x.t === ici() && graphePart(CP.vue().y1) != null ? graphePart(CP.vue().y1) : partPubliee(x, CP.vue().y1); }
  function partAnnee(x, an) { var g = graphePart(an); return g != null ? g : partPubliee(x, an); }
  function anPart(x) { var y1 = CP.vue().y1, d = carteFi(), z = d && (d.card.sections || []).filter(function (s) { return s.id === "dividende"; })[0], an = classement() ? Number((z && z.exercice) || d.card.exerciceRef) : y1; return partDe(x) != null && an >= y1 - R.ancienneteMax ? an : null; }
  function anCase(x, id) { return id === "part" ? anPart(x) : id === "roe" ? derniereAnnee(x, "roe") : id === "per" ? derniereAnnee(x, "bnpa") : null; }
  function etatCarte(t, cle) { var f = FI.st(t).card, d = f.p === "ready" && f.d && f.d.card; return (d && d[cle]) || null; }
  function memePhrase(t) { var d = etatCarte(t, "etatDividende"), b = etatCarte(t, "etatBenefice"); return !!(d && b && d.texte && d.texte === b.texte); }
  function sansVersement(t) { var e = etatCarte(t, "etatDividende"); return !!(e && e.texte && e.etat !== "VERSE"); }
  function carteArrive(t) { var p = FI.st(t).card.p; return FI.ouvert() && (p === "idle" || p === "loading"); }
  function versePlus(t) { var s = etatCarte(t, "signalDividende"); return !!(s && s.texte && Number(s.exercice) === CP.vue().y1); }
  function Fa(n) { return n != null && Math.abs(n) < 20 && n % 1 ? dec(n, 2) + NB + SYM : F(n); }
  function absence(x, id) {
    if ((id === "div" || id === "per") && x.t === ici() && carteArrive(x.t)) return "attente";
    var ed = x.t === ici() && id === "div" ? etatCarte(x.t, "etatDividende") : null; if (ed && ed.texte) return "etat";
    var eb = id === "per" && x.t === ici() ? etatCarte(x.t, "etatBenefice") : null; if (eb && eb.texte && !memePhrase(x.t) && (eb.pasPublie || derniereAnnee(x, "bnpa") == null)) return "etat";
    if (id === "part" && FI.ouvert() && phase(FI.st(x.t).card) === "error") return "charge";
    var d = (x.divs || []).slice(-1)[0], b = derniereAnnee(x, "bnpa"), v = b == null ? null : serie(x, "bnpa", b);
    if (id === "per") return v == null ? "compte" : v < 0 ? "perte" : "ecarte";
    if (id === "roe") { var af = derniereAnnee(x, "fp"); return af != null && serie(x, "fp", af) <= 0 ? "fonds" : (x.tuiles || []).some(function (u) { return u.l === "ROE" && /changement de norme/.test(u.v); }) ? "norme" : "compte"; }
    if (id === "part") { var k = classement(), p = FI.st(x.t).card.p, m = k && (k.manquants || []).filter(function (z) { return z.ticker === x.t; })[0]; if (FI.ouvert() && (p === "idle" || p === "loading")) return "attente"; if (m && /négatif/.test(m.raison || "")) return "perte"; if (d && !/exceptionnel/.test(d[0]) && Number(String(d[0]).slice(0, 4)) >= CP.vue().y1 - R.ancienneteMax) return x.t === ici() && sansVersement(x.t) ? "etat" : x.t === ici() && versePlus(x.t) ? "plus" : "brut"; }
    var es = id === "part" && x.t === ici() ? etatCarte(x.t, "etatDividende") : null; if (es && /^(PAS_|INCONNU)/.test(es.etat)) return es.etat === "PAS_PUBLIE" && es.texte ? "etat" : "compte";
    if (id === "part" && !d && (((x.series || {}).coupon) || []).some(connu) && !(x.series.coupon || []).some(function (c) { return c > 0; })) return "aucun";
    if (!d) return "aucun"; if (/exceptionnel/.test(d[0])) return "exception"; return "ancien";
  }
  function valeur(x, id) { return id === "div" && x.t === ici() && sansVersement(x.t) ? null : id === "div" ? (connu(x.rdt) ? x.rdt * 100 : null) : id === "per" ? (connu(x.per) && x.per > 0 ? x.per : null) : id === "roe" ? (connu(x.roe) ? x.roe : null) : x.t === ici() && anPart(x) == null ? null : partDe(x); }
  function milieu(l) { var v = l.slice().sort(function (a, b) { return a - b; }), n = v.length; return n ? (n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2) : null; }
  function valeurs(l, id) { return l.map(function (y) { return valeur(y, id); }).filter(connu); }
  function duSecteur(c) { return c.v.titres.filter(function (y) { return c.x.secteur && y.secteur === c.x.secteur; }); }
  function reperesCase(c, id) {
    var s = valeurs(duSecteur(c), id), b = valeurs(c.v.titres, id), min = c.v.secteur_min || 5;
    if (id === "part" && !classement() && b.length < R.partCoteMin * c.v.titres.length) s = b = [];
    var zero = id === "part" && s.length >= min && milieu(s) === 0; if (zero) b = b.length ? b : s;
    return { rien: zero, secteur: s.length >= min && !zero ? milieu(s) : null, nSecteur: s.length, bourse: b.length >= min ? milieu(b) : null, nBourse: b.length, tous: b.sort(function (a, z) { return a - z; }) };
  }
  function place(v, l) { var a = l[Math.floor(l.length * 0.08)], z = l[Math.ceil(l.length * 0.92) - 1]; return Math.max(3, Math.min(97, z > a ? (v - a) / (z - a) * 100 : 50)).toFixed(1); }
  function anAncien(c, id, v) { var an = anCase(c.x, id); return id !== "per" && v != null && an != null && an < c.v.y1 ? ", " + an : ""; }
  function phraseEtat(t, id) { return id === "per" ? (etatCarte(t, "etatBenefice") || {}).texte || "" : (etatCarte(t, "etatDividende") || {}).texte || ""; }
  function caseHtml(c, k) {
    var v = valeur(c.x, k.id), r = reperesCase(c, k.id), rep = r.secteur != null ? r.secteur : r.bourse, mot = r.secteur != null ? M.secteur : M.bourse;
    var ab = v == null ? absence(c.x, k.id) : ""; if (k.id === "part" && v > R.partPlafond) { v = null; ab = "plus"; }
    return '<button type="button" class="soc-case" data-v2-feuille="case:' + k.id + '" data-case="' + k.id + '"><small><span>' + esc(M["case_" + k.id] + anAncien(c, k.id, v)) + (M["case_" + k.id + "_sous"] ? '<i data-k="sous">' + esc(M["case_" + k.id + "_sous"]) + '</i>' : "") + '</span>' + V2.chevron() + '</small>' + (v == null ? '<b class="soc-vide' + (ab === "etat" && k.id !== "part" ? " soc-phrase" : "") + '">' + esc(ab === "etat" && k.id === "part" ? (/^AUCUN/.test((etatCarte(c.x.t, "etatDividende") || {}).etat) ? M.sansDividende : M.nonMesure)  : ab === "etat" ? phraseEtat(c.x.t, k.id) : ab === "aucun" ? M.sansDividende : ab === "ancien" ? M.dividendeAncien : ab === "exception" ? M.dividendeException : ab === "attente" ? M.attente : ab === "brut" ? M.brutInconnu : ab === "plus" ? M.partPlus : ab === "charge" ? M.nonCharge : ab === "perte" ? M.enPerte : ab === "fonds" ? M.fondsNegatifs : ab === "norme" ? M.regleChangee : M.nonMesure) + '</b>' : '<b class="num" data-v="' + v + '">' + unite(v, k.unite, k.decimales) + '</b>' + enFrancs(v, k) + (k.id === "part" && partCalculee(c.x) ? '<em data-k="calcule">' + esc(M.calcule) + '</em>' : "")) +
      (k.id === "per" && v != null && anCase(c.x, "per") ? '<small class="soc-comptes" data-k="annee">' + esc(dire(M.comptesDe, { an: anCase(c.x, "per") })) + '</small>' : "") +
      '<span class="soc-piste" aria-hidden="true">' + (rep == null ? "" : '<i style="left:' + place(rep, r.tous) + '%"></i>') + (v == null || r.tous.length < 2 ? "" : '<u style="left:' + place(v, r.tous) + '%"></u>') + '</span><em class="num" data-k="repere"' + (rep == null ? "" : ' data-v="' + rep + '"') + '>' + (r.rien ? esc(M.secteurRienCase) : rep == null ? "" : esc(dire(mot, { v: unite(rep, k.unite, k.decimales) }))) + '</em></button>';
  }
  function barres(l, nom, cls, ruptures) {
    var EV = NEXT.v2R.evolution, B = R.barres, vs = l.map(function (b) { return b.v || 0; }), mx = Math.max.apply(null, vs.map(Math.abs).concat([1e-9])), haut = Math.max.apply(null, vs.concat([0])), bas = Math.min.apply(null, vs.concat([0])), neg = bas < 0, ech = neg ? B.hauteurPerte / (haut - bas) : B.hauteur / mx;
    var an = !!(ruptures && EV.annees), ph = ruptures && EV.phrase ? V2.evolutionPhrase(l, mx, ruptures) : [];
    l.forEach(function (b, i) { b.evo = an ? V2.evolution(i ? l[i - 1] : {}, b, mx, ruptures.indexOf(Number(b.nom)) >= 0) : null; });
    var sous = an && EV.place === "sousAnnee" && l.some(function (b) { return b.evo; }), der = function (i) { return i === l.length - 1; };
    var evo = function (b, i) { return b.evo ? '<em class="num ' + b.evo.c + (der(i) ? " soc-der" : "") + '" data-k="evolution">' + esc(b.evo.t) + '</em>' : sous ? '<em>' + NB + '</em>' : ""; };
    var corps = function (b, i) { return '<i class="' + (b.v < 0 ? "down" : cls || "") + '" style="height:' + Math.max(3, Math.abs(b.v) * ech).toFixed(1) + 'px;opacity:' + (der(i) ? 1 : B.passe) + '"></i>'; };
    var zone = Math.round(haut * ech) + (l.some(function (b) { return b.v == null; }) ? 36 : haut > 0 ? 26 : 0) + (an && !sous && haut > 0 ? 16 : 0), fond = Math.round(-bas * ech) + 24 + (an && !sous ? 16 : 0);
    var texte = function (b) { return b.v == null ? '<b class="soc-vide">' + esc(b.mot || M.nonPublie) + '</b>' : '<b class="num">' + b.texte + '</b>'; };
    return (ph.length ? '<p class="soc-evo" data-k="evolution-phrase">' + ph.map(function (z, i) { var t = function (x) { return esc(i ? x : maj(x)); }; return '<span>' + t(z.avant) + (z.v ? '<b class="num ' + z.c + '">' + esc(z.v) + '</b>' : "") + esc(z.apres) + '</span>'; }).join(esc(EV.mots.lien)) + '</p>' : "") +
      '<div class="soc-b5' + (neg ? " soc-neg" : "") + '" role="img" aria-label="' + esc(dire(M.barresAria, { nom: nom, liste: l.map(function (b) { return b.nom + " " + (b.v == null ? b.mot || M.nonPublie : b.texte) + (b.evo ? " (" + b.evo.dit + ")" : ""); }).join(", ") })) + '">' + (neg ? '<u data-k="zero" style="top:' + zone + 'px"></u>' : "") + l.map(function (b, i) {
      var e = sous ? "" : evo(b, i), h = !neg ? e + texte(b) + (b.v == null ? "" : corps(b, i)) : '<span class="soc-haut" style="height:' + zone + 'px">' + (b.v < 0 ? "" : e + texte(b) + (b.v == null ? "" : corps(b, i))) + '</span><span class="soc-bas" style="height:' + fond + 'px">' + (b.v < 0 ? corps(b, i) + texte(b) + e : "") + '</span>';
      return '<span>' + h + '<small>' + esc(b.nom) + '</small>' + (sous ? evo(b, i) : "") + '</span>';
    }).join("") + '</div>';
  }
  function cinqAns(fin) { var l = [], i; for (i = R.barres.annees - 1; i >= 0; i--) l.push(fin - i); return l; }
  function blocCases(t, c) { return '<div class="soc-cases" data-k="cases">' + R.cases.map(function (k) { return caseHtml(c, k); }).join("") + '</div><p class="soc-note" data-k="legende">' + esc(dire(M.legendeCases, { nom: nomDe(t) })) + '</p>'; }
  function sourceComptes(c, id) { var an = derniereAnnee(c.x, id); return an ? '<p class="soc-note" data-k="source-' + id + '">' + esc(dire(id === "coupon" ? M.sourceDividende : M.sourceComptes, { an: an, date: jourLong(c.v.date) })) + '</p>' : ""; }
  function benefDit(t, barres) {
    var e = etatCarte(t, "etatBenefice"); if (!e) return "";
    return (e.texte && !e.aJour && !memePhrase(t) ? '<p class="soc-note" data-k="etat-benefice">' + esc(e.texte) + '</p>' : "") + (e.phrase && !barres ? '<p class="soc-txt" data-k="phrase-benefice">' + esc(e.phrase + (e.statut === "PROJET" ? " " + M.projet : "")) + '</p>' : "");
  }
  function etDepuis(t, c) {
    var E2 = M.etDepuis, D = (c.x.lecture || {}).depuis, an = c.v.y1 + 1;
    if (!D) return '<div class="soc-depuis" data-k="depuis"><p><b>' + esc(E2.titre) + '</b> ' + esc(dire(E2.rien, { an: an })) + '</p></div>';
    var quand = D.mois ? dire(E2.mois, { m: D.mois, an: D.an }) : dire(E2.autre, { periode: D.periode }), mot = E2.documents[D.mois], f = FI.st(t).docs, doc = null;
    if (mot && f.p === "ready") (f.d.sections || []).forEach(function (s) { (s.items || []).forEach(function (i) { var x = NEXT.clean(i.title); if (!doc && x.indexOf(mot + " " + D.an) >= 0 && FI.docUrl(i.url)) doc = i; }); });
    return '<div class="soc-depuis" data-k="depuis"><p><b>' + esc(E2.titre) + '</b> ' + esc(quand) + '</p><p class="soc-depuis-v ' + (D.s > 0 ? "up" : D.s < 0 ? "down" : "") + '" data-k="depuis-valeur"><span aria-hidden="true">' + (D.s > 0 ? "▲" : D.s < 0 ? "▼" : "▬") + '</span> ' + esc(dire(E2[D.cas] || "", { v: D.v || "" })) + '</p>' +
      '<p class="soc-note">' + esc(dire(D.mois ? E2.base : E2.baseAutre, { an: D.an - 1 })) + '</p>' +
      (doc ? '<a class="soc-depuis-l" data-lien data-k="depuis-doc" href="' + esc(doc.url) + '" target="_blank" rel="noopener noreferrer">' + esc(E2.doc) + '<span class="sr-only">, ' + esc(M.nouvelOnglet) + '</span></a>' : '<button type="button" class="soc-depuis-l" data-k="depuis-docs" data-soc-onglet="documents">' + esc(E2.docs) + '</button>') + '</div>';
  }
  function blocBenefice(t, c) {
    var dit = benefDit(t, true), sans = benefDit(t, false); if (c.etat !== "pret") return sans ? V2.carte(V2.tete(esc(M.benefice)) + sans, "v2-bloc", 'data-k="benefice"') : "";
    var fin = c.v.y1, l, note = (c.x.notes_series || {}).rn, seul = sans || (c.x.lecture || {}).depuis ? V2.carte(V2.tete(esc(M.benefice)) + sans + etDepuis(t, c), "v2-bloc", 'data-k="benefice"') : ""; if (!(derniereAnnee(c.x, "rn") > fin - R.barres.annees)) return seul;
    l = cinqAns(fin).map(function (an) { return { nom: String(an), v: serie(c.x, "rn", an) }; }); var v0 = l.map(function (b) { return Math.abs(b.v || 0); }).filter(Boolean), mh = Math.max.apply(null, v0.concat([0])), md = mh >= 1000 && (mh >= R.barres.millionMax || Math.min.apply(null, v0) >= R.barres.milliardMin);
    l.forEach(function (b) { if (b.v != null) { var z = md ? b.v / 1000 : b.v; b.texte = dec(z, (Math.abs(z) < 100 && md) || Math.abs(z) < 1 ? 1 : 0); } });
    return V2.carte(V2.tete(esc(M.benefice), '<small>' + esc(md ? M.milliards : M.millions) + '</small>') + barres(l, M.benefice, "", (c.x.ruptures || {}).rn || []) + etDepuis(t, c) + dit + sourceComptes(c, "rn") + ((note = NEXT.v2R.evolution.annees && note ? note.replace(/^Années? de perte : [^.]*\.\s*/, "") : note) ? '<p class="soc-note" data-k="note-benefice">' + esc(note) + '</p>' : ""), "v2-bloc", 'data-k="benefice"');
  }
  function etatDividende(t) {
    var e = FI.EV, p = FI.position(t), q = p ? num(p.quantity) : 0;
    if (e.phase !== "ready") return '<p class="soc-note"' + (e.phase === "error" || e.phase === "none" ? '>' + esc(M.calendrierErreur) : ' role="status" data-k="div-attente">' + esc(M.calendrierAttente)) + '</p>';
    var d = FI.dividendeDe(t), z = d.next || d.enCours || d.past, f = FI.st(t);
    if (!z && (etatCarte(t, "etatDividende") || {}).texte) return "";
    if (!z && carteArrive(t)) return '<p class="soc-note" role="status" data-k="div-attente">' + esc(M.calendrierAttente) + '</p>';
    if (!z) { var a = FI.annonceDe(f); return '<p class="soc-note" data-k="div-aucun">' + esc(!a ? M.aucunDiv : a.r.dividendeParAction != null ? dire(M.annonceMontant, { montant: Fa(a.r.dividendeParAction), an: a.an }) : dire(M.annonceSans, { an: a.an })) + '</p>'; }
    var aj = d.next ? { v: z[2], sur: true } : FI.dividendeAjuste(t, f, z[1], z[2]), par = aj.v, pay = FI.payOf(t, z[1]);
    return '<div class="v2-add" data-k="prochain"><span>' + esc(d.next ? M.prochainDiv : d.enCours ? M.divEnCours : pay ? M.dernierDiv : M.dernierDetache) + '<small>' + esc(maj(dire(d.next ? M.detachement : M.detache, { date: pay && pay.slice(0, 4) === String(z[1]).slice(0, 4) ? jourMois(z[1]) : jourLong(z[1]) })) + ", " + (pay ? dire(d.next || d.enCours ? M.paiement : M.paye, { date: jourLong(pay) }) : NEXT.datesPaiement(e.data, z[1]) ? M.sansPaiement : NEXT.txt.paiementNonLu)) + '</small>' + (!d.next && !d.enCours && !pay ? '<small data-k="detache-sens">' + esc(M.detacheSens) + '</small>' : "") +
      (d.next && q > 0 && !NEXT.division(t, z[1]) ? '<small>' + riche(M.pourToi, { n: nq(q), actions: actions(q), montant: fm(q * par) }) + '</small>' : "") + '</span><b class="num" data-k="div-montant">' + esc(aj.sur ? dire(M.divNet, { montant: Fa(par) }) : phase(f.hist) === "error" ? M.divAConfirmer : M.attente) + '</b></div>';
  }
  function dividendeZero(an) { var d = carteFi(), g = d && d.card.graphiques; return !!g && (g.dividendeTotal || []).some(function (p) { return Number(p.exercice) === an && p.value != null && num(p.value) === 0; }); }
  function etatDit(t, montre) { var e = etatCarte(t, "etatDividende"); return e && e.texte && (!montre || e.etat !== "VERSE") ? '<p class="soc-note" data-k="etat-dividende">' + esc(e.texte) + '</p>' : ""; }
  function signalDividende() { var d = carteFi(), s = d && d.card.signalDividende; return s && s.texte ? '<p class="soc-note" data-k="signal-dividende">' + esc(s.texte) + '</p>' : ""; }
  function blocDividende(t, c) {
    var fin = c.etat === "pret" ? c.v.y1 : null, b = fin == null || !(derniereAnnee(c.x, "coupon") > fin - R.barres.annees) ? "" : barres(cinqAns(fin).map(function (an) { var v = serie(c.x, "coupon", an); var zero = v === 0 || (v == null && dividendeZero(an)); if (zero) v = null; var ed = etatCarte(t, "etatDividende"), sv = ed && ed.exercice === an && sansVersement(t); if (sv) v = null; zero = zero || (sv && /^AUCUN/.test(ed.etat)); return { nom: String(an), v: v, zero: !!zero, mot: zero ? M.aucunAn : sv ? (/^AUCUN/.test(ed.etat) ? M.aucunAn : /^PAS_/.test(ed.etat) ? M.attendu : "") : v == null ? (((c.x.series || {}).sans || {})[an] ? M.pasCotee : M.divInconnu) : "", texte: v == null ? "" : dec(v, v < 10 && v % 1 ? 2 : v < 100 && v % 1 ? 1 : 0) }; }), M.dividende, "up", []), e = etatDividende(t);
    var et = c.etat === "pret" && sansVersement(t) ? "" : etatDit(t, !!(b || e));
    return b || e || et ? V2.carte(V2.tete(esc(M.dividende), '<small>' + esc(M.dividendeNet) + '</small>') + b + (b && derniereAnnee(c.x, "coupon") !== derniereAnnee(c.x, "rn") ? sourceComptes(c, "coupon") : "")  + et + e + signalDividende(), "v2-bloc", 'data-k="dividende"') : "";
  }
  function blocSuite(t) { if (window.STONE_VISITEUR) return V2.carte(ligne({ icone: "balance", nom: esc(M.faceSecteur), attrs: clic("data-v2-vue", "secteur:" + t) }), "", 'data-k="suite"'); return V2.carte(ligne({ icone: "balance", nom: esc(M.faceSecteur), attrs: clic("data-v2-vue", "secteur:" + t) }), "", 'data-k="suite"'); }
  function blocDetail(t) { return window.STONE_VISITEUR || lecteur() ? "" : V2.carte(ligne({ icone: "liste", nom: esc(M.tousComptes), sous: esc(M.tousComptesSous), attrs: clic("data-v2-vue", "comptes:" + t) }), "", 'data-k="detail"'); }

  function cause(x, id, now, an) {
    var phrase = causeDepuis(x, id, now, an); return phrase ? phrase + rebond(x, id, now, an) : "";
  }
  function rebond(x, id, now, an) {
    var av = annee(x, id, an), r = annee(x, id, an + 1); if (!(r > 0) || !(av > 0) || Math.abs(now / r - 1) < R.causeSeuil) return "";
    var sens = now > r ? 1 : -1, dit = Math.abs(now / av - 1) < R.causeSeuil ? 0 : now > av ? 1 : -1;
    return sens === dit ? "" : " " + dire(M.causeRebond, { an: an + 1, mesure: M[id + "_mesure"], sens: sens > 0 ? M.causeRemonte : M.causeRedescend });
  }
  function causeDepuis(x, id, now, an) {
    var av = annee(x, id, an), p0 = decembre(x, an), a = id === "div" ? "coupon" : "bnpa", b0 = serie(x, a, an), fin = derniereAnnee(x, a), b1 = fin == null ? null : serie(x, a, fin), p1 = x.coursRatios && x.coursRatios.v;
    if (id !== "div" && ((x.coupures || {}).bnpa || []).some(function (y) { return y > an && y <= fin; })) return "";
    if (av == null || !(p0 > 0) || !(b0 > 0) || !(b1 > 0) || !(p1 > 0) || !(fin > an)) return "";
    var haut = now > av, cours = p1 / p0, base = b1 / b0, stable = Math.abs(now / av - 1) < R.causeSeuil;
    if (base < 1 + R.causeSeuil) {
      var baisse = base < 1 - R.causeSeuil; if (stable && !baisse) return "";
      var suite = cours > 1 + R.causeSeuil ? "Monte" : cours >= 1 - R.causeSeuil ? "Stable" : !baisse ? "Baisse" : stable ? "Autant" : cours > base ? "Moins" : "Plus";
      return dire(baisse ? M.causeBaisse : M.causeStable, { an: an, chose: M["chose_" + id], p: dec(Math.min(99, (1 - base) * 100), 0) + NB + "%", cours: M["causeCours" + suite], mesure: M[id + "_mesure"], sens: stable ? M.bougePeu : haut ? M.causeMonte : M.causeDescend });
    }
    if (stable) return "";
    var coursMonte = id === "div" ? !haut : haut, raison = coursMonte ? (cours > 1 ? "coursHaut" : "moins") : (base > 1 ? "plus" : "coursBas");
    return dire(M.cause, { an: an, sens: haut ? M.monte : M.descend, raison: M[id + "_" + raison] });
  }
  function choisie(id) { return R.cases.filter(function (k) { return k.id === id; })[0] || R.cases[0]; }
  function pourcent(v, k) { return dec(Math.abs(v), k.id === "div" ? 1 : 0) + NB + "%"; }
  function partCalculee(x) { var k = classement(), l = k && k.lignes.filter(function (z) { return z.ticker === x.t; })[0]; return !!(l ? l.calcule === true : !k && x.t === ici() && (pointPart(CP.vue().y1) || {}).calcule === true); }
  function enFrancs(v, k) { return v == null || k.id === "per" || v < 0 ? "" : '<em class="num" data-k="francs">' + esc(dire(M.enFrancs, { v: dec(v, k.id === "div" ? 1 : 0) + NB + SYM, cent: F(100) })) + '</em>'; }
  function titreCase(id) { var c = comptes(), k = choisie(id), v = c.etat === "pret" ? valeur(c.x, k.id) : null; return M["case_" + k.id] + (v == null ? "" : anAncien(c, k.id, v) + " : " + unite(v, k.unite, k.decimales)); }
  function feuilleCase(id) {
    var c = comptes(), k = choisie(id); if (c.etat !== "pret") return comptesManquent(c);
    var x = c.x, v = valeur(x, k.id), r = reperesCase(c, k.id), nom = nomDe(x.t), jour = k.id === "div" || k.id === "per", fin = k.id === "part" ? anPart(x) : jour ? c.v.y1 : derniereAnnee(x, "roe"), l, h, dv;
    if (v == null) { var mo = carteFi(), der1 = (x.divs || []).slice(-1)[0]; h = '<p data-k="absence">' + esc(absence(x, k.id) === "etat" ? phraseEtat(x.t, k.id) : dire(M["non_" + absence(x, k.id)], { nom: nom, an: der1 ? String(der1[0]).slice(0, 4) : "" })) + '</p>' + (absence(x, k.id) === "charge" ? '<button type="button" class="btn" data-soc-reessayer="card">' + esc(NEXT.txt.reessayer) + '</button>' : "") + (k.id === "div" && mo && mo.card.rendementMotif ? '<p class="soc-note">' + esc(NEXT.clean(mo.card.rendementMotif)) + '</p>' : ""); }
    else {
      dv = dec(k.id === "roe" ? Math.abs(v) : v, k.id === "div" || k.id === "per" ? 1 : 0) + NB + SYM;
      h = '<p data-k="phrase">' + riche(M["dit_" + k.id + (k.id === "part" && v > 100 ? "Plus" : k.id === "part" && v === 0 ? "Zero" : k.id === "roe" && v < 0 ? "Perte" : "")], { cent: F(100), un: F(1), nom: nom, v: dv, p: pourcent(v, k), an: fin }) + '</p>' + (k.id === "part" && R.partNotes[x.t + "|" + fin] ? '<p class="soc-note" data-k="note-part">' + esc(R.partNotes[x.t + "|" + fin]) + '</p>' : "") + (M["mot_" + k.id] ? '<p class="soc-note" data-k="mot">' + esc(M["mot_" + k.id] + (k.id === "part" && partCalculee(x) ? " " + M.calculeDit : "")) + '</p>' : "");
    }
    if (fin != null) {
      if (k.id === "roe") fin = c.v.y1;
      l = (jour ? cinqAns(fin).slice(1) : cinqAns(fin)).map(function (an) { var z = annee(x, k.id, an); return { nom: String(an), v: z, texte: z == null ? "" : unite(z, k.unite, k.decimales) }; });
      if (jour && v != null) l.push({ nom: M.ceJour, v: v, texte: unite(v, k.unite, k.decimales) });
      if (l.some(function (b) { return b.v != null; })) h += barres(l, M["case_" + k.id]);
    }
    h += r.secteur != null ? rangee(esc(M.sonSecteur), esc(dire(M.sonSecteurN, { secteur: x.secteur, n: r.nSecteur })), '<span data-k="secteur" data-v="' + r.secteur + '">' + unite(r.secteur, k.unite, k.decimales) + '</span>') : "";
    if (r.bourse != null) h += rangee(esc(M.touteBourse), esc(dire(M.touteBourseN, { n: r.nBourse })), '<span data-k="bourse" data-v="' + r.bourse + '">' + unite(r.bourse, k.unite, k.decimales) + '</span>');
    var pq = jour && v != null ? cause(x, k.id, v, fin - 1) : "", d = dernier(x.t);
    return h + (pq ? '<p class="soc-cause" data-k="cause">' + esc(pq) + '</p>' : "") + replie("socMethode", dire([M["base_" + k.id], k.id === "per" && v != null ? dire(M.bulletin, { an: anCase(x, "per") }) : "", r.secteur == null ? (r.rien ? M.secteurRien : k.id === "part" && !r.nSecteur ? M.secteurSansChiffre : dire(M.secteurPetit, { n: r.nSecteur })) : "", M.milieu, dire(M.comptesAu, { date: jourLong(c.v.date) }) + (jour && d && d.d ? " " + dire(M.coursDu, { date: jourMois(d.d) }) + "." : "")].filter(Boolean).join(" ")));
  }

  function fichierDe(u) { var x = String(u || "").split(/[?#]/)[0].split("/").pop(); try { x = decodeURIComponent(x); } catch (e) { } return x.toLowerCase(); }
  function piece(i) {
    var D0 = R.documents, s = NEXT.clean(i.title), n = fichierDe(i.url), ans = (n.replace(/^\d{8}/, "").match(/20[12]\d/g) || []).filter(function (a, k, l) { return l.indexOf(a) === k; }), an = D0.annees[n] || (ans.length === 1 ? ans[0] : (/20\d\d/.exec(s) || [""])[0]);
    if (D0.exclus.indexOf(n) >= 0) return null;
    var ty = D0.types.filter(function (y) { return new RegExp(y[0]).test(s) && (!y[1] || n.indexOf(y[1]) >= 0); })[0], no = D0.normes.filter(function (y) { return n.indexOf(y[0]) >= 0; }), titre = ty ? dire(ty[3], { an: an }).trim() : s;
    return { i: i, titre: titre, date: /^\d{4}-\d\d-\d\d$/.test(String(i.date || "")) ? i.date : "", norme: no.length === 1 ? no[0][1] : "", cle: ty && ty[2] !== "COM" ? ty[2] + ":" + (an || i.date || i.url) : i.url };
  }
  function enVigueur(sections) {
    var par = {}, cles = [];
    (sections || []).forEach(function (s) { (s.items || []).forEach(function (i) { var p = piece(i); if (!p) return; if (!par[p.cle]) { par[p.cle] = []; cles.push(p.cle); } par[p.cle].push(p); }); });
    return cles.map(function (c) {
      var l = par[c].sort(function (x, y) { return x.date < y.date ? 1 : x.date > y.date ? -1 : 0; }), o = {}, n = [];
      l.forEach(function (p) { if (p.norme && !o[p.norme]) { o[p.norme] = 1; n.push(p); } });
      return { titre: l[0].titre, date: l[0].date, url: l[0].i.url, choix: n.length > 1 ? n.map(function (p) { return { nom: p.norme, url: p.i.url }; }) : [] };
    }).sort(function (x, y) { return x.date < y.date ? 1 : x.date > y.date ? -1 : 0; });
  }
  function documents(t, f) {
    var d = f.docs, par = {}, ans = [];
    if (d.p === "idle" || d.p === "loading") return attente(M.documentsAttente, 220); if (phase(d) === "error") return panne(M.documentsErreur, "docs");
    enVigueur(d.p === "ready" ? d.d.sections : []).forEach(function (x) { var a = x.date.slice(0, 4); if (!par[a]) { par[a] = []; ans.push(a); } par[a].push(x); });
    if (!ans.length) return '<p class="soc-note" data-k="docs-aucun">' + esc(M.documentsAucun) + '</p>';
    return ans.sort().reverse().map(function (a) {
      return V2.carte(V2.tete(esc(a || M.sansDate)) + par[a].map(function (x) {
        var o = { icone: "document", nom: esc(x.titre), sous: esc([x.date ? dire(M.publieLe, { date: jourMois(x.date) }) : "", x.choix.length ? M.deuxRegles : ""].filter(Boolean).join(". ")) };
        if (x.choix.length) return ligne(o) + '<div class="soc-regles">' + x.choix.map(function (c) { return FI.docUrl(c.url) ? '<a class="btn" data-lien href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">' + esc(c.nom) + '<span class="sr-only">, ' + esc(M.nouvelOnglet) + '</span></a>' : ""; }).join("") + '</div>';
        if (!FI.docUrl(x.url)) return ligne(o);
        o.attrs = "data-lien"; return ligne(o).replace('<button type="button"', '<a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer"').replace(/<\/button>$/, '<span class="sr-only">, ' + esc(M.nouvelOnglet) + '</span></a>');
      }).join(""), "v2-bloc", 'data-k="docs-' + (a || "sans") + '"');
    }).join("") + '<p class="v2-pied">' + esc(M.documentsPied) + '</p>';
  }

  function onglet(t) { return E.onglet[t] || R.ongletDefaut; }
  function entete(t) {
    var fav = (Array.isArray(D().favorites) ? D().favorites : []).indexOf(t) >= 0, nom = nomDe(t), MK = NEXT.screens.market && NEXT.screens.market.model;
    var et = window.STONE_VISITEUR || lecteur() || !MK ? "<span></span>" : '<button type="button" class="iconbtn soc-etoile" id="socEtoile" data-soc-favori aria-pressed="' + fav + '" aria-label="' + esc(dire(fav ? M.retirer : M.favori, { nom: nom })) + '"' + (MK.M.busy[t] ? " disabled" : "") + '>' + icone("etoile") + '</button>';
    return V2.retour(nom, t).replace(/<span><\/span><\/div>$/, et + '</div>') + (MK && MK.M.favErr ? '<p class="soc-note" role="alert">' + esc(MK.M.favErr) + '</p>' : "");
  }
  function autres(t) {
    var v = FI.voisins(t), b = function (code, cls, mot) { return code ? '<button type="button" class="' + cls + '" data-soc-voisin="' + esc(code) + '" aria-label="' + esc(dire(mot, { nom: nomDe(code) })) + '">' + (cls === "soc-avant" ? V2.icone("chevron") : "") + '<span>' + esc(nomDe(code)) + '</span>' + (cls === "soc-apres" ? V2.icone("chevron") : "") + '</button>' : "<span></span>"; };
    return '<nav class="soc-nav" aria-label="' + esc(M.autres) + '" data-k="autres">' + b(v.prev, "soc-avant", M.precedente) + '<button type="button" class="soc-cherche" id="socCherche" data-soc-chercher aria-label="' + esc(M.chercher) + '">' + icone("loupe") + '<span>' + esc(M.chercher) + '</span></button>' + b(v.next, "soc-apres", M.suivante) + '</nav>';
  }
  var COURS = { prix: blocPrix, courbe: blocCourbe, position: blocPosition, agir: blocAgir, plus: blocPlus, detail: blocDetail }, SOCIETE = { detail: blocDetail, cases: blocCases, benefice: blocBenefice, dividende: blocDividende, suite: blocSuite };
  function fiche(t) {
    var f = FI.st(t), o, c, corps, n = neuve();
    if (n || E.demande) {  E.onglet[t] = E.demande || R.ongletDefaut; E.demande = ""; f.tg = Object.assign({}, FI.SIMPLE); f.gloss = ""; }
    if (!(f.hist.p === "ready" ? couvertes(f, R.periodes) : R.periodes).some(function (k) { return k[0] === f.period; })) f.period = R.periodeDefaut;
    o = onglet(t);
    if (o === "societe") { c = comptes(); corps = R.blocsSociete.map(function (b) { return c.etat === "pret" || b === "dividende" || b === "benefice" || b === "detail" ? SOCIETE[b](t, c) : b === "cases" ? (c.etat === "absent" && (etatCarte(t, "etatBenefice") || {}).phrase ? "" : comptesManquent(c)) : ""; }).join("") + NEXT.motsCarte(); }
    else corps = o === "documents" ? documents(t, f) : R.blocsCours.map(function (b) { return COURS[b](t, f); }).join("");
    return entete(t) + carteNouvelle() + '<div class="soc-ong" role="tablist" aria-label="' + esc(M.onglets) + '">' + R.onglets.map(function (k) { var on = k[0] === o; return '<button type="button" role="tab" id="socOng-' + k[0] + '" data-soc-onglet="' + k[0] + '" aria-selected="' + on + '" aria-controls="socPanneau" tabindex="' + (on ? 0 : -1) + '">' + esc(k[1]) + '</button>'; }).join("") + '</div>' +
      '<div id="socPanneau" role="tabpanel" aria-labelledby="socOng-' + o + '">' + corps + '</div>' + autres(t);
  }
  function charger(t) { FI.lire(t); if (onglet(t) === "societe") chargerComptes(); }
  function chargerComptes() { if (CP && !lecteur() && NEXT.comptes.model.etat().phase === "idle") CP.charger(); }

  function vueHistorique(t) {
    var f = FI.st(t), h = V2.retour(M.historique), p = phase(f.hist), rows; if (neuve()) { f.shown = R.historiquePas; E.jour = ""; }
    if (p === "idle" || p === "loading") return h + attente(M.grapheAttente, 320); if (p === "error") return h + panne(M.grapheErreur, "hist");
    rows = FI.sessionRows(f); if (!rows.length) return h + '<p class="soc-note">' + esc(M.grapheVide) + '</p>';
    var q = V2.cotation(t), n = Math.min(rows.length, Math.max(f.shown, R.historiquePas)), c = function (v) { return v == null ? ABS : F(v); };
    return h + '<p class="v2-pied">' + esc(dire(M.historiqueSous, { nom: nomDe(t), n: n0(rows.length) })) + '</p>' + (q && q.date && rows[0].d < String(q.date).slice(0, 10) ? '<p class="soc-note" data-k="retard">' + esc(dire(M.retard, { date: jourMois(rows[0].d) })) + '</p>' : "") +
      V2.carte(rows.slice(0, n).map(function (r) {
        var on = E.jour === r.d;
        return '<button type="button" class="soc-jour num" data-soc-jour="' + r.d + '" aria-expanded="' + on + '"><span>' + esc(jourCourt(r.d)) + '</span><b data-k="cloture">' + F(r.c) + '</b>' + (r.pct == null ? '<span class="chg flat">' + ABS + '</span>' : chg(r.pct, sPct(r.pct, 2))) + '</button>' +
          (on ? '<div class="v2-dedans num" data-k="jour-detail"><div><span>' + esc(M.ouverture) + '</span><b>' + c(r.o) + '</b></div><div><span>' + esc(M.plusHaut) + '</span><b>' + c(r.h) + '</b></div><div><span>' + esc(M.plusBas) + '</span><b>' + c(r.l) + '</b></div><div><span>' + esc(M.volume) + '</span><b>' + (r.v == null ? ABS : n0(r.v)) + '</b></div><div><span>' + esc(M.echange) + '</span><b>' + (r.val == null ? ABS : r.valPub ? F(r.val) : esc(dire(M.estime, { v: F(r.val) }))) + '</b></div>' + (r.badRange ? '<p class="soc-note">' + esc(M.fourchette) + '</p>' : "") + '</div>' : "");
      }).join(""), "soc-lignes") + (n < rows.length ? '<button type="button" class="btn soc-large" id="socPlus" data-soc-plus>' + esc(dire(M.plusDeSeances, { n: Math.min(R.historiquePas, rows.length - n) })) + '</button>' : "") + '<button type="button" class="btn soc-large" id="socCsv" data-soc-csv>' + esc(M.exporter) + '</button><p class="v2-pied" id="csvStatus" role="status"></p>';
  }

  function dernierDe(a) { return a.length ? a[a.length - 1] : null; }
  function ou(v) { return v == null ? esc(M.troisPasAssez) : F(v); }
  function feuilleReperes() {
    var t = ici(), f = FI.st(t), m = FI.model(f), avec = FI.seances(f), der = avec[avec.length - 1], moy = FI.volumeMoyen(avec), lu = FI.readingText(f), y = m.y52;
    if (f.hist.p !== "ready") return phase(f.hist) === "error" ? panne(M.grapheErreur, "hist") : f.hist.p === "none" ? '<p class="soc-note">' + esc(M.grapheVide) + '</p>' : attente(M.grapheAttente, 200);
    return (lu ? '<p data-k="lecture-courbe">' + esc(lu) + '</p>' : "") + rangee(esc(M.moyenne20), "", ou(dernierDe(m.sma20))) + rangee(esc(M.moyenne50), "", ou(dernierDe(m.sma50))) + rangee(esc(M.haut52), y ? esc(jourLong(y.dHi)) : "", ou(y && y.hi)) + rangee(esc(M.bas52), y ? esc(jourLong(y.dLo)) : "", ou(y && y.lo)) +
      rangee(esc(M.volumeJour), der && der.vide ? esc(jourLong(der.d)) : "", der && der.v > 0 ? n0(der.v) : der && der.vide ? "0" : ABS) + rangee(esc(M.volumeMoyen), "", moy > 0 ? '<span data-k="volume-moyen">' + n0(moy) + '</span>' : ABS) + replie("socMLecture", M.lectureNote) + '<button type="button" class="btn soc-large" ' + clic("data-v2-vue", "reperes:" + t) + '>' + esc(M.surCourbe) + '</button>';
  }
  function nomRepere(r) { return R.reperes[r[0]] || r[1]; }
  function valeurRepere(f, m, k) {
    var b, s = m.marks.length, deux = function (e) { return e ? riche(M.supportDate, { bas: F(e.lo), haut: F(e.hi), jbas: jourCourt(e.dLo), jhaut: jourCourt(e.dHi) }) : esc(M.historiqueCourt); }, l = m.pts[m.n - 1];
    if (k === "mine") { b = m.marks.filter(function (x) { return x.buy; }).length; var oe = FI.opsEtat(); return esc(s ? [b ? b + " " + (b > 1 ? M.achats : M.achat) : "", s - b ? (s - b) + " " + (s - b > 1 ? M.ventes : M.vente) : ""].filter(Boolean).join(", ") : M.aucuneOperation) + (oe ? ", " + esc(oe === "loading" ? M.operationsLecture : oe === "error" ? M.operationsErreur : M.operationsPartielles) : "") + (m.pru ? ", " + riche(M.monPrix, { v: fm(m.pru) }) : ""); }
    if (k === "sma20") return ou(dernierDe(m.sma20)); if (k === "sma50") return ou(dernierDe(m.sma50)); if (k === "vol") return l && l.v > 0 ? n0(l.v) + " " + esc(M.actions) : ABS;
    if (k === "sr") return deux(m.ex); if (k === "y52") return deux(m.y52); if (k === "ytd") return deux(m.ytd);
    if (k === "rsi") return dernierDe(m.rsi) == null ? esc(M.troisPasAssez) : dec(dernierDe(m.rsi), 0); if (k === "fib") return m.fib.length ? m.fib.map(function (x) { return F(x.v); }).join(", ") : esc(M.troisPasAssez);
    return dernierDe(m.boll.h) == null ? esc(M.troisPasAssez) : riche(M.support, { bas: F(dernierDe(m.boll.b)), haut: F(dernierDe(m.boll.h)) });
  }
  function vueReperes(t) {
    var f = FI.st(t), h = V2.retour(M.reperes), pret = f.hist.p === "ready", m = pret ? FI.model(f) : null, lu = pret ? FI.readingText(f) : "", mode = FI.sameTg(f.tg, FI.SIMPLE) ? "simple" : FI.sameTg(f.tg, FI.AVANCE) ? "avance" : ""; neuve();
    h += '<p class="v2-pied">' + esc(nomDe(t)) + '</p>' + courbeHtml(f, "socReperes", nomDe(t), m ? m.n : 0, '<div id="socVolumes" class="soc-petit"></div><div id="socRsi" class="soc-petit"></div>'); if (!pret) return h;
    return h + '<div class="soc-puces soc-quatre" role="group" aria-label="' + esc(M.periode) + '">' + couvertes(f, R.periodesReperes).map(function (k) { return '<button type="button" data-soc-per="' + k[0] + '" aria-pressed="' + (f.period === k[0]) + '">' + esc(k[1]) + '</button>'; }).join("") + '</div>' + (m.W.note ? '<p class="soc-note" data-k="periode-note">' + esc(m.W.note) + '</p>' : "") + divisions(f) +
      (lu ? '<p class="soc-txt">' + esc(lu) + '</p>' : "") + V2.segment([["simple", M.simple], ["avance", M.avance]], mode, "data-soc-mode", M.choixReperes) +
      V2.carte(FI.REP.map(function (r) {
        var def = f.gloss === r[0], txt = R.remplace.reduce(function (s, x) { return s.split(x[0]).join(x[1]); }, r[2]);
        return '<div class="soc-rep"><button type="button" role="switch" id="socRep-' + r[0] + '" data-soc-rep="' + r[0] + '" aria-checked="' + !!f.tg[r[0]] + '"><i class="soc-inter" aria-hidden="true"></i><span>' + esc(nomRepere(r)) + '<small class="num" data-k="r-' + r[0] + '">' + valeurRepere(f, m, r[0]) + '</small></span></button><button type="button" class="v2-i" id="socDef-' + r[0] + '" data-soc-def="' + r[0] + '" aria-expanded="' + def + '" aria-label="' + esc(dire(M.definition, { nom: nomRepere(r) })) + '"><span aria-hidden="true">i</span></button></div>' + (def ? '<p class="soc-note" role="note" data-k="definition">' + esc(txt) + '</p>' : "");
      }).join("")) + replie("socMReperes", (m.n ? dire(M.fenetre, { debut: jourLong(m.pts[0].d), fin: jourLong(m.pts[m.n - 1].d), n: n0(m.n) }) + " " : "") + M.sourceCours + " " + M.lectureNote);
  }
  function tracerReperes(t) {
    var el = document.getElementById("socReperes"), f = FI.st(t); if (!el) return;
    var m = FI.model(f), g = f.tg, v = m.pts.map(function (p) { return p.c; }), n = m.n, niv = [], s = [{ v: v, couleur: v[n - 1] < v[0] ? "var(--down)" : "var(--up)", epaisseur: 2.6 }];
    var plus = function (a, coul, tiret, op) { if (a.some(function (x) { return x != null; })) s.push({ v: a, couleur: coul, epaisseur: 1.6, opacite: op || 1, cls: tiret ? "soc-tiret" : "" }); };
    var niveau = function (x, mot, coul) { if (x == null) return; plus(v.map(function () { return x; }), coul || "var(--muted)", true, 0.8); if (mot) niv.push([x, mot]); };
    if (g.sma20) plus(m.s20, "var(--accent)"); if (g.sma50) plus(m.s50, "var(--muted)"); if (g.boll) { plus(m.bh, "var(--accent)", true, 0.6); plus(m.bb, "var(--accent)", true, 0.6); }
    if (g.sr && m.ex) { niveau(m.ex.hi, M.niveauHaut); niveau(m.ex.lo, M.niveauBas); } if (g.y52 && m.y52) { niveau(m.y52.hi, M.niveauHaut52); niveau(m.y52.lo, M.niveauBas52); } if (g.ytd && m.ytd) { niveau(m.ytd.hi, M.niveauHautAn); niveau(m.ytd.lo, M.niveauBasAn); }
    if (g.fib) m.fib.forEach(function (x) { niveau(x.v, x.k === 0.236 || x.k === 0.786 ? "" : pc(x.k * 100, 1)); }); if (g.mine && m.pru && !V2.masque()) niveau(m.pru, M.niveauPru, "var(--accent)");
    var c = V2.tracer(el, { jours: m.pts.map(function (p) { return p.d; }), dates: document.getElementById("socReperesDates"), hauteur: R.graphe.hauteur + 60, marge: R.graphe.marge, zero: false, etendueMin: R.graphe.etendueMin, label: dire(M.grapheAria, { nom: nomDe(t) }), etiquette: n0, series: s,
      lire: function (i, bout) { var x = document.querySelector(".v2 .v2-pied"); if (x) x.textContent = bout ? nomDe(t) : nomDe(t) + ", " + jourLong(m.pts[i].d) + " : " + F(m.pts[i].c); } });
    var svg = el.querySelector("svg"), curseur = svg.querySelector("[data-v2-curseur]"), av = -99, txt = "", H = Number(svg.getAttribute("height")), BAS = [M.niveauBas, M.niveauBas52, M.niveauBasAn];
    niv.map(function (x) { return [c.Y(x[0]), x[1]]; }).sort(function (a, b) { return a[0] - b[0]; }).forEach(function (x) { var y = Math.max(BAS.indexOf(x[1]) >= 0 && x[0] + 13 < H ? x[0] + 13 : x[0] - 4, av + 13); av = y; txt += '<text class="soc-niv" x="6" y="' + y.toFixed(1) + '">' + esc(x[1]) + '</text>'; });
    if (g.mine && !V2.masque()) m.marks.forEach(function (x) { txt += '<circle class="soc-op" cx="' + c.X(x.i).toFixed(1) + '" cy="' + c.Y(x.v).toFixed(1) + '" r="4.5" fill="' + (x.buy ? "var(--accent)" : "var(--card)") + '" stroke="' + (x.buy ? "var(--bg)" : "var(--accent)") + '" stroke-width="2"/>'; });
    curseur.insertAdjacentHTML("beforebegin", txt);
    var W = Math.max(document.getElementById("socVolumes").clientWidth, 240), pose = function (id, on, H, corps, mot) { document.getElementById(id).innerHTML = on ? '<svg viewBox="0 0 ' + W + " " + (H + 16) + '" height="' + (H + 16) + '" aria-hidden="true"><text x="' + R.graphe.bord + '" y="10">' + esc(mot) + '</text>' + corps + '</svg>' : ""; };
    var vol = m.pts.map(function (p) { return p.v > 0 ? p.v : 0; }), mx = Math.max.apply(null, vol) || 1, HV = R.graphe.volumes, HR = R.graphe.rsi, l = Math.max(1, Math.min(18, W / n * 0.6)), X = c.X, YR = function (x) { return 16 + HR * (1 - x / 100); }, d = "";
    pose("socVolumes", g.vol, HV, vol.map(function (x, i) { var hh = x > 0 ? Math.max(1, HV * x / mx) : 0; return '<rect x="' + Math.max(0, X(i) - l / 2).toFixed(1) + '" y="' + (16 + HV - hh).toFixed(1) + '" width="' + l.toFixed(1) + '" height="' + hh.toFixed(1) + '" fill="var(--muted)" opacity=".55"/>'; }).join(""), M.volumes);
    m.r.forEach(function (x, i) { if (x != null) d += (d ? "L" : "M") + X(i).toFixed(1) + "," + YR(x).toFixed(1); });
    pose("socRsi", g.rsi, HR, [30, 70].map(function (x) { return '<path d="M0,' + YR(x) + 'H' + (W - R.graphe.marge) + '" stroke="var(--line)"/><text x="' + (W - 4) + '" y="' + (YR(x) + 4) + '" text-anchor="end">' + x + '</text>'; }).join("") + (d ? '<path d="' + d + '" fill="none" stroke="var(--accent)" stroke-width="1.8"/>' : ""), M.rsi);
  }

  function coursAnciens(tous, id) { var s = seanceBourse(); return id !== "div" && id !== "per" ? "" : tous.filter(function (y) { return y.coursRatios && y.coursRatios.date && y.coursRatios.date < s; }).map(function (y) { return " " + dire(M.coursAncienDe, { nom: nomDe(y.t), date: jourLong(y.coursRatios.date) }); }).join(""); }
  function vueSecteur(t) {
    var c = comptes(), h = V2.retour(M.secteurTitre); neuve(); if (c.etat !== "pret") return h + comptesManquent(c);
    var k = choisie(E.mesure), tous = duSecteur(c), l = tous.map(function (y) { return { t: y.t, v: valeur(y, k.id) }; }), sans = l.filter(function (y) { return y.v == null; }), r = reperesCase(c, k.id), sens1 = k.id === "per" ? 1 : -1;
    l = l.filter(function (y) { return y.v != null; }).sort(function (a, b) { return sens1 * (a.v - b.v) || (a.t < b.t ? -1 : 1); });
    var mx = Math.max.apply(null, l.map(function (y) { return Math.abs(y.v); }).concat([1e-9])), rang = l.map(function (y) { return y.t; }).indexOf(t) + 1, liste = [t].concat(l.map(function (y) { return y.t; }).filter(function (y) { return y !== t && V2.cotation(y); }).slice(0, R.comparerMax));
    h += '<p class="v2-pied" data-k="periode-secteur">' + esc(c.x.secteur + ", " + dire(M.touteBourseN, { n: tous.length }) + ". " + (k.id === "div" || k.id === "per" ? dire(M.auCours, { date: jourLong(seanceBourse()) }) : dire(M.auxComptes, { an: c.v.y1 }))) + '</p><div class="soc-puces soc-deux" role="group" aria-label="' + esc(M.mesureChoix) + '">' + R.cases.map(function (z) { return '<button type="button" data-soc-mesure="' + z.id + '" aria-pressed="' + (z.id === k.id) + '">' + esc(M["case_" + z.id]) + '</button>'; }).join("") + '</div>';
    h += V2.carte(V2.tete(esc(M["case_" + k.id]), rang ? '<small data-k="rang">' + esc(dire(M.rang, { rang: rang === 1 ? M.premiere : rang + M.enieme, n: l.length })) + '</small>' : "") + l.map(function (y) {
      var moi = y.t === t; return '<button type="button" class="v2-k soc-k' + (moi ? " soc-moi" : "") + '" data-v2-fiche="' + esc(y.t) + '"' + (moi ? ' aria-current="true"' : "") + '><span>' + V2.avec(y.t, "petit", esc(nomDe(y.t))) + '</span><span class="v2-bar"><i class="' + (y.v < 0 ? "down" : "") + '" style="width:' + Math.max(3, Math.abs(y.v) / mx * 100).toFixed(1) + '%"></i></span><b class="num" data-k="par-societe" data-v="' + y.v + '">' + unite(y.v, k.unite, k.decimales) + '</b></button>';
    }).join("") + '<p class="soc-note" data-k="milieu">' + esc((r.secteur == null ? (r.rien ? M.secteurRien : k.id === "part" && !r.nSecteur ? M.secteurSansChiffre : dire(M.secteurPetit, { n: r.nSecteur })) : dire(M.mediane, { v: unite(r.secteur, k.unite, k.decimales) }) + ".") + (r.bourse == null ? "" : " " + M.touteBourse + " : " + unite(r.bourse, k.unite, k.decimales) + ".") + (sans.length ? " " + dire(M.sansMesure, { liste: sans.map(function (y) { return nomDe(y.t); }).join(", ") }) : "") + coursAnciens(tous, k.id)) + '</p>', "v2-bloc");
    return h + (NEXT.compareListe && V2.cotation(t) && liste.length > 1 ? '<button type="button" class="btn soc-large" data-soc-comparer="' + esc(liste.join(",")) + '">' + esc(M.comparerListe) + '</button>' : "");
  }

  function carteFi() { var c = FI.st(ici()).card, d = c && c.p === "ready" && c.d ? c.d : null; return d && d.card && d.card.ticker === ici() ? d : null; }
  function faits() { var d = carteFi(); return (d && d.nouvelles) || []; }
  function faitHtml(z, court) { return '<p class="soc-txt" data-k="fait">' + esc(court === true ? z.court : z.phrase) + '<br><small class="muted">' + esc(dire(M.source, { texte: z.source })) + '</small></p>'; }
  function carteNouvelle() {
    var N = R.nouvelles, auj = Date.parse(NEXT.localDay() + "T12:00:00Z"), l = faits().filter(function (z) { var j = Math.round((auj - Date.parse(z.date + "T12:00:00Z")) / 864e5); return j >= 0 && j <= N.jours; }).slice(0, N.montrees);
    return l.length ? V2.carte(V2.tete(esc(N.titre)) + l.map(function (z) { return faitHtml(z, true); }).join(""), "v2-bloc", 'data-k="nouvelle"') : "";
  }
  function classe(k) { var c = CP.classe(k); return '<span class="soc-classe g-' + CP.groupe(k) + '" data-k="classe"><span aria-hidden="true">' + CP.symbole(k) + '</span>' + esc(c.lib) + '</span>'; }
  function verdictHtml(x) { if (window.STONE_VISITEUR) return ""; return '<p class="soc-verdict" data-k="temps">' + CP.temps(x).map(function (z, i) { return '<span class="soc-classe g-' + z.g + '" data-k="' + (i ? "classe-2" : "classe") + '"><span aria-hidden="true">' + z.y + '</span>' + esc(z.t) + '</span>'; }).join("") + '</p>'; }
  function changement(v, t) { var c = v.changements, m = c && (c.liste || []).filter(function (y) { return y.t === t; })[0]; return m ? esc(dire(M.versionElle, { avant: CP.classe(m.avant).lib, apres: CP.classe(m.apres).lib })) : ""; }
  function tuiles(x, gr) { return (x.tuiles || []).filter(function (z) { return z.gr === gr; }).map(function (z) { return '<div class="soc-tuile"><span>' + esc(z.l) + (z.s ? '<small>' + esc(z.s) + '</small>' : "") + '</span><b class="' + sens(z.sens || 0) + '">' + esc(z.v) + '</b></div>'; }).join(""); }
  function parAnnee(x, id) {
    var s = x.series || {}, d, g, o = {}, l;
    if (s[id]) return { u: id === "rn" || id === "fp" ? "M" : id === "roe" || id === "marge" ? "%" : SYM, l: s.years.map(function (a) { return [a, serie(x, id, a)]; }) };
    d = carteFi(); if (!d) return null; g = d.card.graphiques || {}; l = id === "roa" ? d.roaSerie : id === "payout" ? g.payout : g.dividendeTotal;
    (l || []).forEach(function (p) { if (p.value != null) o[p.exercice] = id === "total" ? num(p.value) / CFG.unites.million.seuil : num(p.value) * 100; });
    return { u: id === "total" ? "M" : "%", l: Object.keys(o).map(Number).sort().map(function (a) { return [a, o[a]]; }) };
  }
  function autreResultat() { var g = (carteFi() || { card: {} }).card.graphiques || {}, o = {}; (g.resultatNet || []).forEach(function (p) { o[p.exercice] = num(p.value); }); return (g.resultatNetDividende || []).some(function (p) { return p.value != null && o[p.exercice] > 0 && Math.abs(num(p.value) / o[p.exercice] - 1) > 0.01; }); }
  function utiles(x) { return R.annees.filter(function (k) { var s = parAnnee(x, k[0]); return s && s.l.some(function (p) { return p[1] != null; }); }); }
  function carteAnnees(x) {
    var ks = utiles(x), k = ks.filter(function (z) { return z[0] === E.chiffre; })[0] || ks[0], s, l, a = 0, mx; if (!k) return "";
    s = parAnnee(x, k[0]); while (s.l[a][1] == null) a++; l = s.l.slice(a).reverse(); while (l[0][1] == null) l.shift(); mx = Math.max.apply(null, l.map(function (p) { return Math.abs(p[1] || 0); }).concat([1e-9]));
    return V2.carte(V2.tete(esc(M.anneeParAnnee)) + '<div class="soc-puces soc-file" role="group" aria-label="' + esc(M.chiffreChoix) + '">' + ks.map(function (z) { return '<button type="button" data-soc-chiffre="' + z[0] + '" aria-pressed="' + (z === k) + '">' + esc(z[1]) + '</button>'; }).join("") + '</div>' +
      l.map(function (p, i) { return '<div class="v2-k soc-k soc-an' + (i ? "" : " soc-moi") + '" data-k="annee" data-an="' + p[0] + '"><span class="num">' + p[0] + '</span><span class="v2-bar">' + (p[1] == null ? "" : '<i class="' + (p[1] < 0 ? "down" : "") + '" style="width:' + Math.max(2, Math.abs(p[1]) / mx * 100).toFixed(1) + '%"></i>') + '</span><b class="num">' + esc(p[1] == null ? M.nonPublie : CP.court(p[1], s.u)) + '</b></div>'; }).join("") + ((x.notes_series || {})[k[0]] ? '<p class="soc-note">' + esc(x.notes_series[k[0]]) + '</p>' : "") + (k[0] === "payout" && autreResultat() ? '<p class="soc-note" data-k="autre-resultat">' + esc(M.autreResultat) + '</p>' : "") + '<p class="soc-note"></p>', "v2-bloc", 'data-k="annees"');
  }
  function groupes(x) { return x.jauges && x.jauges.length ? x.jauges : (x.criteres.d || []).concat(x.criteres.a || []).map(function (c) { return { g: c.id, nom: (CP.critere(c.id) || { nom: c.id }).nom, per: "", e: c.e === "franchi" ? (c.id.charAt(0) === "d" ? "recul" : "hausse") : "", ids: [c.id], v: c.v, cmp: "" }; }); }
  function vueComptes(t) { if (window.STONE_VISITEUR) return V2.retour(ici()) + invitation();
    var c = comptes(), h = V2.retour(M.comptesTitre), x, L, d, s, dv, l = []; neuve(); if (c.etat !== "pret") return h + comptesManquent(c) + (c.etat === "absent" ? carteArgent() + carteBanque() : "");  x = c.x; L = x.lecture || {}; s = x.sem || {}; d = carteFi(); dv = x.divs || [];
    h += '<p class="v2-pied">' + esc(nomDe(t) + ", " + x.secteur + ". " + dire(M.comptesAu, { date: jourLong(c.v.date) })) + '</p>';
    h += V2.carte(V2.tete(esc(M.enBref), derniereAnnee(x, "rn") ? '<small data-k="annee">' + esc(dire(M.comptesDe, { an: derniereAnnee(x, "rn") })) + '</small>' : "") + verdictHtml(x) + '<p class="soc-gros" data-k="verdict">' + esc(V2.clair(CP.verdict(x))) + '</p>' + detteDite() + (x.reserve ? '<p class="soc-note">' + esc(dire(M.reserve, { texte: x.reserve.replace(/^Classe sous réserve : /, "") })) + '</p>' : "") + (x.pertes ? '<p class="soc-note">' + esc(dire(M.attention, { texte: x.pertes })) + '</p>' : "") + ligne({ icone: "coeur", nom: esc(M.pourquoi), attrs: 'data-v2-feuille="pourquoi"' }), "v2-bloc");
    h += V2.carte(V2.tete(esc(M.dernierResultat), L.periode ? '<small>' + esc(L.periode) + '</small>' : "") + (L.gros ? '<p class="soc-fort num ' + sens(L.sens) + '" data-k="resultat">' + (L.sens > 0 ? "▲ " : L.sens < 0 ? "▼ " : "") + esc(L.gros) + '</p>' : "") + '<p class="soc-txt">' + esc(L.montants || s.texte || M.nonPublie) + '</p>' + (L.tendance ? rangee(esc(M.tendanceFond), esc(M.tendanceFondSous), esc(L.tendance)) : "") + (L.gros && L.pub ? '<div class="soc-tuile" data-k="publication"><span>' + esc(M.derniere) + '<small>' + esc(L.pub + (L.date ? ", " + dire(M.publieeLe, { date: L.date }) : "")) + '</small></span></div>' : "") +
      '<p class="soc-note">' + esc([L.diverge ? M.diverge : "", s.note || "", L.plus || s.plus_recent || "", L.ref || "", s.source ? dire(M.source, { texte: s.source + (s.nature ? ", " + s.nature : "") }) : ""].filter(Boolean).map(function (z) { return /[.!?]$/.test(z) ? z : z + "."; }).join(" ")) + '</p>', "v2-bloc", 'data-k="dernier"');
    h += carteAnnees(x) + carteArgent() + carteBanque();
    h += V2.carte(V2.tete(esc(M.criteres)) + groupes(x).map(function (g) { return ligne({ nom: esc(g.nom), sous: esc([g.per, g.cmp].filter(Boolean).join(", ")), valeur: esc(g.v), classe: g.e === "hausse" ? "up" : g.e === "recul" ? "down" : "", attrs: clic("data-v2-feuille", "critere:" + g.g) }); }).join(""), "v2-bloc", 'data-k="criteres"');
    if (d && (d.card.sections || []).length) h += V2.carte(V2.tete(esc(M.lecture)) + d.card.sections.filter(function (z) { return z.resume; }).map(function (z) { return ligne({ nom: esc(NEXT.clean(z.resume)), attrs: clic("data-v2-feuille", "lecture:" + z.id) }).replace('<span class="v2-t">', '<i class="soc-pt ' + ({ POSITIF: "up", ATTENTION: "down", NEUTRE: "moyen" }[z.niveau] || "") + '" aria-hidden="true"></i><span class="v2-t">'); }).join(""), "v2-bloc", 'data-k="lecture"');
    [["fiche", M.chiffres, ""], ["banque", M.banqueAutres, ""], ["tendance", M.tendance, x.tend_note || ""]].forEach(function (g) { var z = tuiles(x, g[0]); if (z || g[2]) h += V2.carte(V2.tete(esc(g[1])) + (g[0] === "tendance" && x.tend && x.tend.date1 ? '<p class="soc-note" data-k="tendance-date">' + esc(x.tend.date1) + '</p>' : "") + z + (z ? replie("socMTendance", g[2]) : '<p class="soc-note">' + esc(g[2]) + '</p>'), "v2-bloc", 'data-k="tuiles-' + g[0] + '"'); });
    h += V2.carte(V2.tete(esc(M.dividendesVerses)) + (dv.length ? '<table class="soc-t num"><thead><tr><th scope="col">' + esc(M.exercice) + '</th><th scope="col">' + esc(M.brut) + '</th><th scope="col">' + esc(M.net) + '</th></tr></thead><tbody>' + dv.slice().reverse().map(function (z) { var m = function (v) { return connu(v) ? dec(v, v % 1 ? 1 : 0) + NB + SYM : ABS; }; return '<tr><td>' + esc(z[0]) + (z[1] ? '<small class="muted"><br>' + esc(dire(M.detache, { date: frDate(z[1]) })) + '</small>' : "") + '</td><td>' + m(z[2]) + '</td><td><b>' + m(z[3]) + '</b></td></tr>'; }).join("") + '</tbody></table>' + replie("socMDividendes", M.dividendesNote) : '<p class="soc-note">' + esc(M.aucunVerse) + '</p>'), "v2-bloc", 'data-k="divs"');
    if (x.theo_calc) l.push(ligne({ icone: "cible", nom: esc(M.theorique), attrs: 'data-v2-feuille="theorique"' })); else if (x.sansTheo) l.push('<p class="soc-note" data-k="sans-theo">' + esc(x.sansTheo) + '</p>'); if (x.score) l.push(ligne({ icone: "barres", nom: esc(M.score), valeur: esc(x.score.v), attrs: 'data-v2-feuille="score"' }));
    l.push(ligne({ icone: "alerte", nom: esc(M.aSavoir), attrs: 'data-v2-feuille="savoir"' }));
    if (c.v.changements) { var n = (c.v.changements.liste || []).length, j = c.v.changements.depuis; l.push(ligne({ icone: "liste", nom: esc(M.version), sous: changement(c.v, t) || esc(dire(n > 1 ? M.versionSous : n ? M.versionUne : M.versionZero, { n: n, date: j })), attrs: n ? 'data-v2-feuille="version"' : "" })); }
    if (NEXT.screens.analyse && NEXT.screens.analyse.model.has("comptes")) l.push(ligne({ icone: "balance", nom: esc(M.toutesSocietes), sous: esc(M.toutesSocietesSous), attrs: "data-soc-toutes" }));
    return h + V2.carte(V2.tete(esc(M.plusLoin)) + l.join(""), "v2-bloc", 'data-k="plus-loin"');
  }
  function avecComptes(f) { return function (a) { var c = comptes(); return c.etat === "pret" ? f(c.x, c.v, a) : comptesManquent(c); }; }
  function boutons(l) { return l.length ? '<div class="soc-noms">' + l.map(function (y) { return '<button type="button" data-v2-fiche="' + esc(y) + '">' + V2.avec(y, "petit", esc(nomDe(y))) + '</button>'; }).join("") + '</div>' : '<p class="soc-note">' + esc(M.aucuneAutre) + '</p>'; }
  var feuillePourquoi = avecComptes(function (x) { return (x.pourquoi || []).map(function (p) { return '<p>' + esc(V2.clair(p)) + '</p>'; }).join("") + (x.lecture && x.lecture.mesure ? '<p class="soc-note" data-k="mesure">' + esc(x.lecture.mesure) + '</p>' : "") + '<p class="soc-note">' + esc(x.regle || "") + '</p>' + (x.hist ? '<h3>' + esc(M.dejaAlerte) + '</h3>' + (x.hist.points && x.hist.points.length ? '<div class="soc-hist" aria-hidden="true">' + x.hist.points.map(function (p) { return '<i class="' + ({ ALLEGER: "down", SURVEILLER: "moyen", RENFORCER: "up" }[p[1]] || "") + '"></i>'; }).join("") + '</div><p class="soc-histdates num"><span>' + esc(moisAn(x.hist.points[0][0])) + '</span><span>' + esc(moisAn(x.hist.points[x.hist.points.length - 1][0])) + '</span></p>' : "") + '<p class="soc-note" data-k="deja">' + esc(x.hist.texte) + '</p>' : ""); });
  function groupe(g) { var c = comptes(); return c.etat === "pret" ? groupes(c.x).filter(function (z) { return z.g === g; })[0] : null; }
  function titreCritere(x, k, id, s) { if (k.e !== "non") return M.alerteSansDonnee; if (s !== "d") return M.signeNon; if (id === "d_infra") return M.alerteSousSeuil; return ((x.lecture || {}).second || {}).s < 0 ? M.alerteNonAnnees : M.alerteNon; }
  var feuilleCritere = avecComptes(function (x, v, a) {
    var g = groupe(a); if (!g) return "";
    if (g.depart) return '<p class="soc-txt" data-k="depart">' + esc(maj(g.per)) + ".</p>" + (g.cmp ? '<p class="soc-txt">' + esc(g.cmp) + ".</p>" : "");
    return (connu(g.pos) ? '<div role="img" aria-label="' + esc(g.aria || g.v) + '"><span class="soc-piste">' + (connu(g.bm) ? '<i style="left:' + g.bm + '%"></i>' : "") + (connu(g.sm) ? '<i class="soc-sec" style="left:' + g.sm + '%"></i>' : "") + '<u style="left:' + g.pos + '%"></u></span></div>' + (g.cmp ? '<p class="soc-note" style="margin-top:0">' + esc(M.milieuCritere + " " + g.cmp + ". " + M.sensCritere) + '</p>' : "") : "") + g.ids.map(function (id) {
      var C = CP.critere(id) || { nom: id }, s = C.s || id.charAt(0), k = ((x.criteres || {})[s] || []).filter(function (z) { return z.id === id; })[0] || {}, qui = [];
      v.titres.forEach(function (y) { if (y.t !== x.t && ((y.criteres || {})[s] || []).some(function (z) { return z.id === id && z.e === "franchi"; })) qui.push(y.t); });
      return '<h3 data-k="signal">' + esc(k.e === "franchi" ? (s === "d" ? "▼ " : "▲ ") + C.nom : dire(titreCritere(x, k, id, s), { nom: C.nom })) + '</h3>' + (C.def ? '<p class="soc-txt">' + esc(C.def) + '</p>' : "") + '<p class="soc-txt"><b>' + esc(dire(M.valeurCritere, { v: k.v || M.nonPublie })) + '</b> (' + esc(k.e === "non" ? M.nonFranchi : k.e || M.nonPublie) + ')' + (k.ph ? '<br>' + esc(V2.clair(k.ph)) : "") + '</p>' + replie("socM-" + id + s, [k.note || "", C.calc ? M.calcul + " : " + C.calc : "", dire(M.source, { texte: k.src || C.src || "" })].filter(Boolean).map(function (z) { return z.replace(/\.$/, ""); }).join(". ") + ".") +
        (C.bt ? '<p class="soc-note" data-k="test-passe"><b>' + esc(M.testPasse) + '</b><br>' + esc(C.bt) + '</p>' : "") + '<p class="soc-note" style="margin-bottom:0"><b>' + esc(M.autresConcernees) + '</b></p>' + boutons(qui);
    }).join("");
  });
  function millions(v, signe) { var a = Math.abs(v), g = a >= 999.5e6, n = dec(a / (g ? 1e9 : 1e6), g ? 1 : 0); return (v < 0 ? "\u2212" : signe ? "+" : "") + n + NB + (g ? a < 1.95e9 ? M.milliardMot : M.milliardsMot : M.millionsMot); }
  function carteArgent() {
    var d = carteFi(), c = d && d.card, l = (c && c.argent || []).slice().sort(function (a, b) { return b.exercice - a.exercice; }), a = l[0], p = l[1], z = section("solidite"), t = z && z.detteTotale, h = "";
    if (!c || c.typeComptes === "BANQUE" || c.ficheBanque) return "";
    var avant = function (k) { return p ? " " + dire(M.argentAvant, { an: p.exercice, v: millions(p[k], k !== "fin") }) : ""; };
    var change = a ? a.fin - a.debut - a.activite - a.investissement - a.financement : 0, notes = a ? [Math.abs(change) >= R.changeDit ? dire(M.argentChange, { v: millions(change, true) }) : "", /^consolid/.test(a.perimetre) ? M.argentGroupe : ""].filter(Boolean) : [];
    if (t) h += rangee(esc(M.dettes), esc(dire(M.dettesSous, { an: t.exercice, f: dec(t.part * 100, 0) + NB + SYM })), esc(dec(t.part * 100, 0) + NB + "%"));
    else if (c.fondsNegatifs) h += '<p class="soc-note" data-k="dettes-negatif">' + esc(dire(M.dettesNegatif, { an: c.fondsNegatifs })) + '</p>';
    if (a) h = '<p class="soc-txt" data-k="argent-lecture">' + esc(dire(a.activite <= 0 ? M.argentLuNegatif : a.activite + a.investissement >= 0 ? M.argentLuPaye : M.argentLuPasPaye, { an: a.exercice })) + '</p>' + h + [["activite", M.argentActivite, M.argentActiviteSous], ["investissement", M.argentInvesti, M.argentInvestiSous], ["financement", M.argentFinance, M.argentFinanceSous], ["fin", M.argentFin, M.argentFinSous]].map(function (k) { return rangee(esc(k[1]), esc(dire(k[2], { an: a.exercice }) + (k[0] === "fin" && a.fin < 0 ? " " + M.argentFinNegatif : "") + avant(k[0])), esc(millions(a[k[0]], k[0] !== "fin"))); }).join("") +
      (notes.length ? '<p class="soc-note" data-k="argent-note">' + esc(notes.join(" ")) + '</p>' : "");
    else h += '<p class="soc-note" data-k="argent-absent">' + esc(M.argentAbsent) + '</p>';
    return V2.carte(V2.tete(esc(M.argentTitre), a ? '<small>' + esc(dire(M.comptesDe, { an: a.exercice })) + '</small>' : "") + h, "v2-bloc", 'data-k="argent"');
  }
  function carteBanque() {
    var d = carteFi(), b = d && d.card && d.card.ficheBanque, l = b ? b.annees.slice().sort(function (a, z) { return z.exercice - a.exercice; }) : [], m = b && b.milieu || {}; if (!l.length) return "";
    var der = function (k) { return l.filter(function (o) { return connu(o[k]); })[0]; }, pct = function (v) { return dec(v, 1) + NB + "%"; }, pour = function (v) { return dec(v, 1) + NB + SYM; };
    var an = function (o) { return o.exercice === l[0].exercice ? "" : " " + dire(M.banqueAnnee, { an: o.exercice }); };
    var rond = function (v) { return Math.round(v * 10) / 10; }, sens = { risque: -1, fonds: 1, frais: -1 }, cote = function (o, k) { return !o || !connu(m[k]) || o.exercice !== m.exercice ? null : Math.abs(rond(o[k]) - m[k]) <= Math.abs(m[k]) * R.presMilieu ? 0 : (rond(o[k]) - m[k]) * sens[k]; },
      mil = function (o, k) { var c = cote(o, k); return c === null ? "" : " " + dire(!c ? M.banqueEgalLigne : c > 0 ? M.banqueMieuxLigne : M.banqueMoinsLigne, { v: pour(m[k]) }); },
      plage = function (o) { var x = (m.souffrance || {})[o.exercice]; return x && x.n >= R.plageMin ? " " + dire(x.min < x.max && o.souffrance === x.min ? M.banquePlageBas : x.min < x.max && o.souffrance === x.max ? M.banquePlageHaut : M.banquePlage, { n: x.n, a: pct(x.min), b: pct(x.max) }) : ""; };
    var s = der("solvabilite"), q = der("souffrance"), r = der("risque"), f = der("frais"), g = der("fonds"), h = "";
    h += rangee(esc(M.solvabilite), esc(M.solvabiliteSous + (s ? " " + dire(M.solvabiliteMin, { v: pct(connu(s.minimum) ? s.minimum : R.solvabiliteMin) }) + (s.plancher ? " " + M.plancherDit : "") + an(s) : "")), esc(s ? (s.plancher ? M.plusDe + " " : "") + pct(s.solvabilite) : M.pasTrouve));
    h += rangee(esc(M.souffrance), esc(M.souffranceSous + (q ? plage(q) + (q.calcule ? " " + M.banqueCalcule : "") + an(q) : "")), esc(q ? pct(q.souffrance) : M.pasTrouve));
    if (r) h += rangee(esc(M.risque), esc((r.risque < 0 ? M.risqueRepris : M.risqueSous) + mil(r, "risque") + an(r)), esc(pour(Math.abs(r.risque))));
    if (g) h += rangee(esc(M.fondsBanque), esc(M.fondsBanqueSous + mil(g, "fonds") + an(g)), esc(pour(g.fonds)));
    if (f) h += rangee(esc(M.fraisBanque), esc(M.fraisBanqueSous + mil(f, "frais") + an(f)), esc(pour(f.frais)));
    var place = function (x) { return [["risque", r], ["fonds", g], ["frais", f]].filter(function (z) { return cote(z[1], z[0]) * x > 0; }).map(function (z) { return M.banqueNoms[z[0]]; }).join(", ").replace(/, ([^,]*)$/, M.banqueEt + "$1"); }, mieux = place(1), moins = place(-1),
      face = [mieux ? dire(M.banqueMieux, { l: mieux }) : "", moins ? dire(M.banqueMoins, { l: moins }) : ""].filter(Boolean).join(", "),
      bref = [s ? (s.solvabilite >= (connu(s.minimum) ? s.minimum : R.solvabiliteMin) ? M.banqueDessus : M.banqueDessous) : "", face ? dire(M.banqueFace, { l: face }) : ""].filter(Boolean).join(" ");
    h = (bref ? '<p class="soc-txt" data-k="banque-lecture">' + esc(bref) + '</p>' : "") + h;
    return V2.carte(V2.tete(esc(M.banque), '<small>' + esc(dire(M.comptesDe, { an: l[0].exercice })) + '</small>') + h + '<p class="soc-note">' + esc(M.banqueNote + (s && q ? "" : " " + M.banqueNotePas)) + '</p>', "v2-bloc", 'data-k="banque"');
  }
  function section(id) { var d = carteFi(); return d ? (d.card.sections || []).filter(function (z) { return z.id === id; })[0] : null; }
  function detteDite() { var z = section("solidite"), t = z && z.detteTotale; return t && t.part * 100 > R.detteAlerte ? '<p class="soc-note" data-k="dette">' + esc(dire(M.aSavoirDette, { p: dec(t.part * 100, 0) + NB + "%", an: t.exercice })) + '</p>' : ""; }
  function feuilleLecture(id) { var d = carteFi(), z = section(id); if (!z) return ""; var l = (z.phrases || []).map(NEXT.clean), n = R.lecturePhrases;
    return FI.whyLines(d.card, z, d.seuilsVerdicts || {}).concat(l.slice(0, n)).map(function (p) { return '<p class="soc-txt">' + esc(p) + '</p>'; }).join("") + replie("socLectureSuite", l.slice(n).join(" "), M.lectureSuite); }
  var feuilleTheorique = avecComptes(function (x) { var c = x.theo_calc; if (!c) return '<p class="soc-txt">' + esc(x.sansTheo || ABS) + '</p>'; return rangee(esc(M.ancre1), esc(c.a1.split(" = ")[0]), esc(c.a1.split(" = ")[1] || c.a1)) + rangee(esc(M.ancre2), esc(c.a2.split(" = ")[0]), esc(c.a2.split(" = ")[1] || c.a2)) + rangee(esc(M.moyenneTheo), "", esc(c.moy)) + rangee(esc(M.ecartTheo), x.coursRatios ? esc(dire(M.auCours, { date: jourLong(x.coursRatios.date) })) : "", esc(c.ecart)) + '<p class="soc-note">' + esc(c.note) + '</p>'; });
  var feuilleScore = avecComptes(function (x) { return ((x.score.signaux || []).map(function (g) { return '<div class="soc-tuile"><span>' + esc(g[1]) + '<small>' + esc(dire(M.source, { texte: g[2] })) + '</small></span><b class="num ' + (g[0] > 0 ? "down" : "up") + '">' + (g[0] > 0 ? "+" : "") + esc(g[0]) + '</b></div>'; }).join("") || '<p>' + esc(M.scoreVide) + '</p>') + '<p class="soc-note">' + esc(M.scoreTexte) + '</p>'; });
  var feuilleSavoir = avecComptes(function (x) { return faits().concat((carteFi() || {}).notations || []).map(function (z) { return faitHtml(z); }).join("") + (x.notes || []).map(function (n) { return '<p class="soc-txt">' + esc(n[0]) + (n[1] ? '<br><small class="muted">' + esc(dire(M.source, { texte: n[1] })) + '</small>' : "") + '</p>'; }).join("") + (connu(x.risque_pays) ? '<p class="soc-txt">' + esc(dire(M.siege, { pays: x.pays, note: dec(x.risque_pays, 1) })) + '</p>' : "") + '<p class="soc-txt" data-k="qualite">' + esc(dire(M.qualite, { texte: (x.qualite || []).join(", ") || M.rienOuvert })) + '</p>'; });
  var feuilleVersion = avecComptes(function (x, v) { return (v.changements.liste || []).map(function (y) { return ligne({ nom: esc(nomDe(y.t)), sous: esc(dire(M.versionElle, { avant: CP.classe(y.avant).lib, apres: CP.classe(y.apres).lib })), attrs: clic("data-v2-fiche", y.t) }); }).join("") + '<p class="soc-note"></p>'; });

  function plusJours(n) { return new Date(Date.parse(NEXT.localDay() + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10); }
  function lu(v) { var s = NEXT.ops ? NEXT.ops.model.nin(v) : "", n = Number(s); return s && isFinite(n) && n > 0 ? n : null; }
  function ordre(arg) {
    var a = String(arg || "").split(":"), t = a[0], s = a[1] === "vendre" ? "vendre" : "acheter", d = dernier(t);
    if (neuve() || !E.o || E.o.arg !== arg) E.o = { arg: arg, t: t, sens: s, q: a[2] || (s === "vendre" ? quantiteDetenue(t) : ""), p: d ? n0(d.c) : "", d: plusJours(R.ordre.validiteJours), copie: false };
    if (!E.o.p && !E.o.touche && d) E.o.p = n0(d.c);
    return E.o;
  }
  function quantiteDetenue(t) { var p = FI.position(t); return p && !p.divisionAPrendre && num(p.quantity) > 0 && !V2.masque() ? String(Math.floor(num(p.quantity))) : ""; }
  function calcul(o) {
    var q = lu(o.q), p = lu(o.p), ok = q != null && p != null && q === Math.floor(q), brut = ok ? Math.round(q * p) : null, seul = !!NEXT.ops && String(D().portfolioId || "") !== "ALL", frais = ok && seul ? NEXT.ops.model.estimateFees(brut) : null, vend = o.sens === "vendre";
    return { ok: ok, date: !!o.d && o.d >= NEXT.localDay(), q: q, p: p, brut: brut, frais: frais, vend: vend, total: ok ? brut + (vend ? -1 : 1) * (frais || 0) : null, detenu: num((FI.position(o.t) || {}).quantity), cash: seul ? num((D().portfolio || {}).cashXOF) : null, volume: FI.volumeMoyen(FI.series(FI.st(o.t))) };
  }
  function message(o, c) { return c.ok && c.date ? dire(c.vend ? M.texteVendre : M.texteAcheter, { n: n0(c.q), actions: actions(c.q), nom: nomDe(o.t), code: o.t, prix: F(c.p), date: frDate(o.d) }) : ""; }
  function totalHtml(o, c) {
    var sous = [], f = c.frais != null, al = function (t) { return '<small class="soc-alerte" data-k="attention">' + t + '</small>'; };
    if (c.ok) sous.push('<small data-k="frais">' + riche(f ? (((D().portfolio || {}).feeModel || {}).source === "tarif" ? M.fraisEstimesTarif : M.fraisEstimes) : M.fraisInconnus, { v: fm(c.frais) }) + (f && NEXT.petitOrdre((D().portfolio || {}).feeModel, c.brut) ? " " + esc(NEXT.txt.fraisPetit) : "") + '</small>');
    if (!c.vend && c.cash != null) sous.push('<small data-k="disponible">' + riche(M.disponible, { v: fm(c.cash) }) + '</small>');
    if (c.ok && !c.vend && c.cash != null && c.total > c.cash) sous.push(al(riche(M.manque, { v: fm(c.total - c.cash) }))); if (c.ok && c.vend && c.q > c.detenu && !NEXT.division(o.t)) sous.push(al(esc(dire(M.tropVendre, { n: nq(c.detenu), actions: actions(c.detenu) })))); if (c.ok && c.volume > 0 && c.q > c.volume) sous.push(al(esc(M.grosVolume)));
    return '<span>' + esc(c.vend ? (f || !c.ok ? M.recevrais : M.recevraisSans) : f || !c.ok ? M.totalFrais : M.totalSans) + sous.join("") + '</span><b class="num" data-k="total" data-v="' + (c.total == null ? "" : c.total) + '">' + (c.total == null ? ABS : fm(c.total)) + '</b>';
  }
  function messageHtml(o, c) { var m = message(o, c); return m ? esc(m) : esc(c.ok ? M.datePassee : M.incomplet); }
  function metaPf() { var id = String(D().portfolioId || ""); return (D().portfolios || []).filter(function (p) { return p && String(p.portfolioId) === id; })[0] || null; }
  function sgi(p) { var s = (D().sgiCatalog || []).filter(function (x) { return p && x.id === p.sgiId; })[0]; return s ? String(s.name).replace(/ \(.*$/, "") : ""; }
  function champ(id, mot, sous, corps) { return '<div class="soc-fi"><label for="' + id + '">' + esc(mot) + (sous ? '<small class="num">' + sous + '</small>' : "") + '</label><span class="soc-champ">' + corps + '</span></div>'; }
  function actifs() { return (D().portfolios || []).filter(function (p) { return p && p.status === "ACTIVE"; }); }
  function vueOrdre(arg) {
    var o = ordre(arg), h = V2.retour(M.ordreTitre), c = calcul(o), pf = metaPf(), vend = c.vend, d = dernier(o.t), aide = [];
    if (lecteur()) return h + '<p class="soc-note">' + esc(M.lectureSeule) + '</p>';
    if (!pf) return h + V2.carte(V2.tete(esc(M.choisirPf)) + '<p class="soc-note">' + esc(M.choisirPfTexte) + '</p>' + listePf() + (E.pf && NEXT.screens.me ? '<p class="soc-note" role="status" data-k="pf-etat">' + esc(NEXT.screens.me.model.M.status) + '</p>' : ""), "v2-bloc", 'data-k="choix-pf"');
    var me = NEXT.screens.me && NEXT.screens.me.model && NEXT.screens.me.model.M, dit = E.pf && me && String(D().portfolioId || "") !== E.pf ? '<p class="soc-note" role="status" data-k="pf-etat">' + esc(me.status) + '</p>' : ""; if (!dit) E.pf = "";
    if (vend && NEXT.division(o.t)) aide.push('<span data-k="division">' + esc(NEXT.v2R.division.ordre) + '</span>'); else if (vend) aide.push(esc(dire(M.detenues, { n: nq(c.detenu) }))); else if (c.volume > 0) aide.push('<span data-k="volume">' + esc(dire(M.echangees, { n: n0(c.volume) })) + '</span>');
    var change = actifs().length > 1;
    h += dit + '<div class="soc-ch2" role="group" aria-label="' + esc(M.sensAria) + '">' + R.ordre.sens.map(function (s) { return '<button type="button" data-soc-sens="' + s + '" aria-pressed="' + (o.sens === s) + '">' + esc(M[s]) + '</button>'; }).join("") + '</div>';
    h += V2.carte('<div class="soc-fi" data-k="depuis"><span>' + esc(M.depuis) + '<small>' + esc(sgi(pf) || M.sgiAChoisir) + '</small></span>' + (change ? '<button type="button" data-v2-feuille="depuis">' + esc(pf.name) + V2.chevron() + '</button>' : '<b>' + esc(pf.name) + '</b>') + '</div>' +
      '<div class="soc-fi"><span>' + esc(M.societe) + '</span><button type="button" id="socQui" data-soc-qui>' + V2.avec(o.t, "petit", esc(nomDe(o.t))) + V2.chevron() + '</button></div>' +
      champ("socNombre", M.nombre, aide.join(""), '<input id="socNombre" data-soc-champ="q" inputmode="numeric" autocomplete="off" value="' + esc(o.q) + '">') +
      champ("socPrix", vend ? M.prixMin : M.prixMax, d ? esc(dire(M.dernierCours, { v: F(d.c) })) : "", '<input id="socPrix" data-soc-champ="p" inputmode="decimal" autocomplete="off" value="' + esc(o.p) + '">' + SYM) +
      champ("socDate", M.jusquau, "", '<input type="date" id="socDate" data-soc-champ="d" min="' + NEXT.localDay() + '" value="' + esc(o.d) + '">'), "", 'data-k="ordre"');
    h += '<div class="soc-tot" id="socTotal" aria-live="polite">' + totalHtml(o, c) + '</div>' + V2.carte(V2.tete(esc(M.message)) + '<p class="soc-txt" id="socMessage" style="color:var(--muted)">' + messageHtml(o, c) + '</p>', "v2-bloc");
    return h + '<button type="button" class="btn primary soc-large" id="socCopier" data-soc-copier' + (message(o, c) ? "" : " disabled") + '>' + esc(o.copie ? M.copie : M.copier) + '</button><p class="v2-pied" id="socEtat" role="status">' + esc(o.etat || "") + '</p>' + (peutEcrire() ? '<button type="button" class="btn soc-large" id="socPasse" data-soc-passe' + (o.copie ? "" : " hidden") + '>' + esc(M.passe) + '</button>' : "") + '<p class="v2-pied" data-k="rien">' + esc(M.rien) + '</p>';
  }
  function majOrdre() {
    var o = E.o, c = calcul(o), b = document.getElementById("socCopier"), x = document.getElementById("socPasse"); o.copie = false; o.etat = "";
    document.getElementById("socTotal").innerHTML = totalHtml(o, c); document.getElementById("socMessage").textContent = message(o, c) || (c.ok ? M.datePassee : M.incomplet); document.getElementById("socEtat").textContent = "";
    b.disabled = !message(o, c); b.textContent = M.copier; if (x) x.hidden = true;
  }
  function listePf() { return actifs().map(function (p) { return ligne({ icone: "argent", nom: esc(p.name), sous: esc(sgi(p) || M.sgiAChoisir), attrs: clic("data-soc-pf", p.portfolioId) }); }).join(""); }
  function copier() {
    var o = E.o, txt = message(o, calcul(o)); if (!txt) return;
    var fini = function (ok) { o.copie = ok; o.etat = ok ? "" : M.copieImpossible; NEXT.refresh(); if (!ok) { var m = document.getElementById("socMessage"), r = document.createRange(); r.selectNodeContents(m); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); } };
    var ancien = function () { var z = document.createElement("textarea"), ok = false; z.value = txt; z.setAttribute("readonly", ""); z.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(z); z.select(); try { ok = document.execCommand("copy"); } catch (e) { ok = false; } z.remove(); fini(ok); };
    try { if (window.navigator.clipboard && window.navigator.clipboard.writeText) window.navigator.clipboard.writeText(txt).then(function () { fini(true); }, ancien); else ancien(); } catch (e) { ancien(); }
  }
  function choisirSociete(valeur, apres, opener) {
    NEXT.choisir({ items: ((D().market || {}).quotes || []).map(function (q) { return { code: String(q.ticker), nom: String(q.name || "") }; }), valeur: valeur, onChoix: function (code) { var fait = false, suite = function () { if (!fait) { fait = true; window.removeEventListener("popstate", suite); setTimeout(function () { apres(code); }, 0); } }; window.addEventListener("popstate", suite); setTimeout(suite, 600); } }, opener);
  }

  var root = document.getElementById("root"), redessiner = V2.redessiner;
  function ouvrirOnglet(t, o) { if (window.STONE_VISITEUR) { var ad = window.STONE_PUBLIC.adresses.societes[t]; if (ad && t !== window.STONE_PUBLIC.ticker) { location.href = ad; return; } } E.demande = o || ""; if (!NEXT.openFiche(t)) E.demande = ""; }
  var OU = ["fiche", "historique", "reperes", "secteur", "comptes", "ordre", "case", "depuis", "pourquoi", "critere", "theorique", "score", "savoir", "version"], GESTES = {
    onglet: function (a, x, f) { E.onglet[ici()] = a; redessiner("#socOng-" + a); },
    per: function (a, x, f) { f.period = a; redessiner('[data-soc-per="' + a + '"]'); },
    favori: function (a, x, f) { var tk = ici(), avant = (D().favorites || []).indexOf(tk) >= 0; NEXT.screens.market.model.setFav(tk); redessiner("#socEtoile"); suivreFavori(tk, avant, 0); },
    reessayer: function (a, x, f) { if (a === "comptes") CP.reessayer(); else f[a].p = "idle"; NEXT.refresh(); x = document.getElementById("socPanneau") || root.querySelector("[data-v2-titre]"); if (x) { x.setAttribute("tabindex", "-1"); x.focus({ preventScroll: true }); } },
    voisin: function (a, x, f) { ouvrirOnglet(a, onglet(ici())); },
    chercher: function (a, x, f) { choisirSociete(ici(), function (c) { ouvrirOnglet(c, ""); }, x); },
    jour: function (a, x, f) { E.jour = E.jour === a ? "" : a; redessiner('[data-soc-jour="' + a + '"]'); },
    plus: function (a, x, f) { f.shown = Math.max(f.shown, R.historiquePas) + R.historiquePas; NEXT.refresh(); },
    csv: function (a, x, f) { FI.csv(f); },
    mode: function (a, x, f) { f.tg = Object.assign({}, a === "avance" ? FI.AVANCE : FI.SIMPLE); redessiner('[data-soc-mode="' + a + '"]'); },
    rep: function (a, x, f) { f.tg[a] = !f.tg[a]; redessiner("#socRep-" + a); },
    def: function (a, x, f) { f.gloss = f.gloss === a ? "" : a; redessiner("#socDef-" + a); },
    mesure: function (a, x, f) { E.mesure = a; redessiner('[data-soc-mesure="' + a + '"]'); },
    chiffre: function (a, x, f) { E.chiffre = a; redessiner('[data-soc-chiffre="' + a + '"]'); },
    comparer: function (a, x, f) { NEXT.compareListe(a.split(",")); },
    toutes: function (a, x, f) { NEXT.ouvrirOutil("comptes"); },
    sens: function (a, x, f) { E.o.sens = a; E.o.copie = false; if (a === "vendre" && !lu(E.o.q)) E.o.q = quantiteDetenue(E.o.t); redessiner('[data-soc-sens="' + a + '"]'); },
    qui: function (a, x, f) { choisirSociete(E.o.t, function (c) { var d = dernier(c); E.o.t = c; E.o.p = d ? n0(d.c) : ""; E.o.q = E.o.sens === "vendre" ? quantiteDetenue(c) : ""; E.o.copie = false; FI.lire(c); redessiner("#socQui"); }, x); },
    pf: function (a, x, f) { E.pf = String(a).toUpperCase(); if (S().feuille) NEXT.retour(); NEXT.screens.me.switchTo(a); },
    copier: function (a, x, f) { copier(); },
    passe: function (a, x, f) { var o = E.o; NEXT.openEntry(o.t, { type: o.sens === "vendre" ? "VENTE" : "ACHAT", quantity: String(lu(o.q) || ""), price: String(lu(o.p) || "") }); },
    methode: function (a, x) { var p = document.getElementById(x.getAttribute("aria-controls")), on = p.hidden; p.hidden = !on; x.setAttribute("aria-expanded", String(on)); deplies()[p.id] = on; }
  };
  function table(noms) { var o = {}; noms.forEach(function (n) { o["[data-soc-" + n + "]"] = function (x) { GESTES[n](x.getAttribute("data-soc-" + n), x, ici() ? FI.st(ici()) : null); }; }); return o; }
  V2.gestes(OU, table(Object.keys(GESTES)));
  function suivreFavori(t, avant, n) { setTimeout(function () { var m = NEXT.screens.market.model.M; if (m.busy[t]) { if (n < 100) suivreFavori(t, avant, n + 1); return; } var est = (D().favorites || []).indexOf(t) >= 0; if (est !== avant && NEXT.toast) NEXT.toast(est ? M.favoriMis : M.favoriRetire); }, 100); }
  V2.gestes(["ordre"], { "[data-soc-champ]": function (x) { E.o[x.getAttribute("data-soc-champ")] = String(x.value).slice(0, 20); E.o.touche = true; majOrdre(); } }, "input");
  V2.gestes(["fiche"], { "[data-soc-onglet]": function (x, e) {
    var l = R.onglets.map(function (k) { return k[0]; }), i = l.indexOf(x.getAttribute("data-soc-onglet"));
    i = e.key === "ArrowRight" ? (i + 1) % l.length : e.key === "ArrowLeft" ? (i + l.length - 1) % l.length : e.key === "Home" ? 0 : e.key === "End" ? l.length - 1 : -1; if (i < 0) return; e.preventDefault(); E.onglet[ici()] = l[i]; redessiner("#socOng-" + l[i]);
  } }, "keydown");
  ["online", "offline"].forEach(function (n) { window.addEventListener(n, function () { var s = S().sub, f; if (!s || !ici()) return; f = FI.st(ici()); if (n === "online") ["hist", "docs", "card"].forEach(function (k) { if (f[k].p === "error") f[k].p = "idle"; }); if (n === "online" && CP) CP.reessayer(); NEXT.refresh(); }); });

  function vue(id, titre, html, plus) { var o = { titre: function () { return titre; }, html: html, charger: function (a) { FI.lire(String(a).split(":")[0]); } }; for (var k in plus) o[k] = plus[k]; V2.declarerVue(id, o); }
  var lireComptes = { charger: function (t) { FI.lire(t); chargerComptes(); } };
  V2.declarer("fiche", { titre: nomDe, html: fiche, charger: charger, tracer: tracerCours });
  vue("historique", M.historique, vueHistorique); vue("reperes", M.reperes, vueReperes, { tracer: tracerReperes }); vue("secteur", M.secteurTitre, vueSecteur, lireComptes); vue("comptes", M.comptesTitre, vueComptes, lireComptes);
  vue("ordre", M.ordreTitre, vueOrdre, { charger: function () { if (E.o) FI.lire(E.o.t); } });
  function feuille(id, titre, html) { V2.declarerFeuille(id, { titre: typeof titre === "function" ? titre : function () { return titre; }, html: html }); }
  feuille("position", M.position, feuillePosition); feuille("reperes", M.reperes, feuilleReperes); feuille("case", titreCase, feuilleCase); feuille("pourquoi", M.pourquoi, feuillePourquoi);
  feuille("critere", function (g) { var z = groupe(g); return z ? z.nom + " : " + z.v : M.criteres; }, feuilleCritere); feuille("lecture", function (id) { var z = section(id); return z ? NEXT.clean(z.resume) : M.lecture; }, feuilleLecture);
  feuille("theorique", M.theorique, feuilleTheorique); feuille("score", M.score, feuilleScore); feuille("savoir", M.aSavoir, feuilleSavoir); feuille("version", M.version, feuilleVersion); feuille("depuis", M.choisirPf, function () { return '<p class="soc-note">' + esc(M.choisirPfTexte) + '</p>' + listePf(); });
  NEXT.v2.ouvrirSociete = ouvrirOnglet;
  NEXT.refresh();
})();
;
(function () {
  "use strict";
  var NEXT = window.NEXT, CFG = window.STONE_NEXT_CONFIG;
  if (!CFG.v2 || !CFG.v2.marche || !NEXT.v2 || !NEXT.screens.market || !NEXT.screens.compare || !NEXT.screens.portfolio) return;
  var V2 = NEXT.v2, R = NEXT.v2R.marche, M = R.mots, T = NEXT.fmt, MK = NEXT.screens.market.model, CP = NEXT.screens.compare.model, C = CP.C, indexModel = NEXT.screens.portfolio.model.indexModel;
  var esc = V2.esc, dire = V2.dire, nom = V2.nom, num = T.num, frDate = T.frDate, sPct = T.sPct, sens = V2.sens, ABS = NEXT.f.absent, NB = NEXT.f.nbsp, SYM = NEXT.f.symbole;
  var MIN = CFG.comparateur.min, MAX = CFG.comparateur.max, root = document.getElementById("root");
  var E = { per: R.periodeDefaut, perIndice: R.periodeIndices, filtre: "tous", tri: "", tout: false, q: "", crit: R.critereDefaut, plus: false, coche: false, autres: false, notes: false, axes: {}, place: { f: "", y: 0 } };
  C.v2 = true; C.periodes = R.comparer.periodes; if (!C.periodes.some(function (p) { return p[0] === C.period; })) C.period = R.comparer.periodeDefaut;

  var IC = {
    loupe: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.500 4.500"/>', etoile: '<path d="M12 3.600l2.500 5.200 5.700.8-4.100 4 1 5.700L12 16.600 6.900 19.300l1-5.700-4.100-4 5.700-.8z"/>', coche: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
    entonnoir: '<path d="M4 6h16l-6 7.500V19l-4 1.500v-7z"/>', balance: '<path d="M12 4v16M6 20h12M5 8h14M5 8l-2.500 6h5zM19 8l-2.500 6h5z"/>', reglettes: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.200"/><circle cx="8" cy="17" r="2.200"/>',
    courbe: '<path d="M3 17l5-6 4 3 8-9"/><path d="M3 21h18" opacity=".45"/>', cases: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>'
  };
  function ic(n) { return !IC[n] ? V2.icone(n) : '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + IC[n] + '</svg>'; }
  function action(icone, texte, sous, attrs) { return '<button type="button" class="v2-li" ' + attrs + '><span class="v2-ic">' + ic(icone) + '</span><span class="v2-t">' + esc(texte) + (sous ? '<small>' + esc(sous) + '</small>' : "") + '</span>' + V2.chevron() + '</button>'; }

  function D() { return NEXT.state.data || {}; }
  function lecteur() { return window.STONE_VISITEUR === true || NEXT.state.reader === true; }
  function cotees() { return MK.quotes().filter(function (q) { return q && q.ticker; }); }
  function cherchables() { var l = cotees(), a = {}; l.forEach(function (q) { a[q.ticker] = true; }); return !l.length ? l : l.concat(Object.keys(D().sectors || {}).filter(function (t) { return !a[t] && nom(t) !== t; }).map(function (t) { return V2.connu(t) || { ticker: t, name: "", close: null, date: "" }; })); }
  function jourSeance() { return cotees().reduce(function (m, q) { var d = String(q.date || "").slice(0, 10); return num(q.close) > 0 && d > m ? d : m; }, ""); }
  function duJour(q, j) { return num(q.close) > 0 && String(q.date || "").slice(0, 10) === j; }
  function varJour(q, j) { return duJour(q, j) && !V2.pasEchangee(q) ? MK.dayPct(q) : null; }
  function jourMois(d) { return V2.date(d, { day: "numeric", month: "long" }); }
  function nul(t) { return /^[+\u2212-]?0(,0+)?\s/.test(t); }
  function pc(v, d) { if (v == null || !isFinite(v)) return ABS; var t = sPct(v, d == null ? 1 : d); return !nul(t) ? t : d == null && Math.abs(v) >= CFG.seuils.variationNulle ? sPct(v, 2) : sPct(0, 0); }
  function cls(v, t) { return v == null || nul(t || pc(v)) ? "" : sens(v); }
  function chiffre(v, d) { var t = pc(v, d); return { t: t, c: cls(v, t) }; }
  function pluriel(n, un, des) { return n > 1 ? des : un; }
  function compte(n) { return n ? dire(n > 1 ? M.compte : M.compteUn, { n: n }) : M.compteZero; }

  function seance() {
    var j = jourSeance(), s = { date: j, up: 0, down: 0, flat: 0, sans: 0, absentes: 0 };
    cotees().forEach(function (q) {
      if (!duJour(q, j) || V2.pasEchangee(q)) { s.absentes++; return; }
      var p = MK.dayPct(q); if (p == null) s.sans++; else if (p > 1e-9) s.up++; else if (p < -1e-9) s.down++; else s.flat++;
    });
    s.suspendues = cherchables().filter(function (q) { return q.suspendue; }).length;
    s.n = s.up + s.down + s.flat + s.sans; return s;
  }

  function regleIndice(ix) { var t = ix.label + " " + ix.symbol; return R.indices.filter(function (r) { return ix.estimated && !r.avec ? false : new RegExp(r.motif, "i").test(t); })[0] || (ix.estimated ? { avec: true, nom: ix.label } : { nom: ix.label }); }
  function indices() {
    var l = (MK.M.idx || []).filter(function (x) { return x && (x.points || []).length > 1; }).map(function (x) { return { x: x, r: regleIndice(x) }; });
    var avec = l.filter(function (o) { return o.r.avec; }).sort(function (a, b) { return (b.x.officiel || !b.x.estimated ? 1 : 0) - (a.x.officiel || !a.x.estimated ? 1 : 0); });
    var rang = function (o) { return R.indices.indexOf(o.r) < 0 ? 99 : R.indices.indexOf(o.r); };
    return l.filter(function (o) { return !o.r.avec || o === avec[0]; }).sort(function (a, b) { return rang(a) - rang(b); });
  }
  function principal() { var l = indices(); return l.filter(function (o) { return o.r.principal; })[0] || l.filter(function (o) { return !o.r.avec && !o.r.secteur; })[0] || null; }
  function indice(sym) { return indices().filter(function (o) { return o.x.symbol === sym; })[0] || null; }
  function variation(ix, k) {
    var p = ix.points, n = p.length, d;
    if (k === "tout") return p[0].v > 0 ? { pct: (p[n - 1].v / p[0].v - 1) * 100, from: p[0].d, to: p[n - 1].d } : null;
    if (k !== "an3") return NEXT.indexPeriod(ix, k);
    d = p[n - 1].d; for (var i = 0; i < 3; i++) d = NEXT.unAnAvant(d); return indexModel(ix, { baseDate: d, endDate: p[n - 1].d });
  }
  function finDe(ix) { var l = (ix && ix.points) || []; return l.length ? l[l.length - 1].d : ""; }
  function periodes(ix) { return R.periodes.map(function (p) { return p[0] === "an3" && !(ix && variation(ix, "an3")) ? R.repli : V2.periodeDite(p, finDe(ix)); }); }
  function periode(ix, k) { var l = periodes(ix), i = l.map(function (p) { return p[0]; }).indexOf(k); return l[i < 0 ? (k === "an3" || k === "tout" ? l.length - 1 : 0) : i]; }
  function fin(p, v) { return dire(p[2], { date: v ? frDate(v.from) : "" }); }
  function dernier(ix) { return MK.last2(ix); }
  function estime(x, d) { return !!x.estimated && !(x.officiel && !(x.officiel.jusque && d > x.officiel.jusque)); }
  function quandIndice(d, t) { var j = jourSeance(); return !d || (j && d === j) ? dire(M.ceJour, { v: t }) : t + " " + dire(M.indiceLe, { date: frDate(d).slice(0, 5) }); }

  function pas(n, max) { var p = Math.max(1, Math.ceil(n / max)), l = []; for (var i = 0; i < n; i++) if (i === 0 || (n - 1 - i) % p === 0) l.push(i); return l; }
  function axe(v) { return sPct(v, Number.isInteger(v) ? 0 : 1); }
  function toile(id, label) { return '<div class="v2-bleed"><div id="' + id + '" class="v2-gr v2m-gr" tabindex="0" role="group" aria-label="' + esc(label) + '"></div><div class="v2-dt num" id="' + id + 'D"></div></div>'; }
  function tracerIndice(o, k) {
    var el = document.getElementById("v2mGraphe"), v = o && variation(o.x, k); if (!el || !v) return;
    var pts = o.x.points.filter(function (p) { return p.d >= v.from && p.d <= v.to; }), b = pts[0].v, idx = pas(pts.length, NEXT.v2R.graphe.points), y = idx.map(function (i) { return (pts[i].v / b - 1) * 100; });
    var quand = document.getElementById("v2mQuand"), pct = document.getElementById("v2mPct"), q0 = quand && quand.textContent, c = chiffre(v.pct);
    V2.tracer(el, { jours: idx.map(function (i) { return pts[i].d; }), hauteur: R.hauteur, marge: NEXT.v2R.graphe.marge, label: dire(M.courbe, { nom: o.r.nom }), etiquette: axe, series: [{ v: y, couleur: v.pct < 0 ? "var(--down)" : "var(--up)", epaisseur: 3.2 }],
      lire: function (i, bout) { if (!quand || !pct) return; var z = bout ? c : chiffre(y[i]); quand.textContent = bout ? q0 : dire(M.leJour, { date: frDate(pts[idx[i]].d) }); pct.textContent = z.t; pct.className = "num " + z.c; } });
  }

  function sansMarche() { return esc(M.videTout) + ' <button type="button" class="btn" data-retry>' + esc(NEXT.txt.reessayer) + '</button>'; }
  function entete() { return '<div class="v2m-tete"><h2>' + esc(M.ecran) + '</h2><button type="button" class="iconbtn" id="v2mLoupe" data-v2m-loupe aria-label="' + esc(M.chercher) + '">' + ic("loupe") + '</button></div>'; }
  function blocSeance() {
    var s = seance(), o = principal(), l = o && dernier(o.x), z = l && l.pct != null ? chiffre(l.pct) : null;
    if (!s.date) return '<div class="v2m-jour"><p class="label" data-k="seance">' + esc(M.sansSeance) + '</p></div>';
    var quel = dire(s.date === NEXT.localDay() ? M.aujourdhui : M.seanceBourse, { date: jourMois(s.date) });
    var bout = function (k, n, un, des) { return '<button type="button" data-v2m-filtre="' + k + '" data-v2m-vers data-k="n-' + k + '">' + n + " " + esc(pluriel(n, un, des)) + '</button>'; };
    return '<div class="v2m-jour"><p class="v2-note v2m-lieu" data-k="lieu">' + esc(M.lieu) + '</p><p class="label" data-k="seance">' + esc(quel) + '</p><div class="v2m-ligne">' +
      (z ? '<span class="v2m-gros num ' + z.c + '" data-k="jour" data-pct="' + l.pct + '" role="img" aria-label="' + esc(M.toute + " : " + quandIndice(l.d, z.t)) + '">' + (z.c ? '<i>' + (z.c === "up" ? "▲" : "▼") + '</i> ' : "") + z.t + '</span>' + (l.d === s.date ? "" : '<span class="v2m-sens" data-k="jour-date">' + esc(dire(M.indiceLe, { date: jourMois(l.d) })) + '</span>') : "") +
      '<span class="v2m-sens" data-k="compte" data-n="' + s.n + '">' + bout("hausse", s.up, M.monte, M.montent) + ', ' + bout("baisse", s.down, M.baisse, M.baissent) + ', <span data-k="n-stable">' + s.flat + " " + esc(pluriel(s.flat, M.stable, M.stables)) + '</span>' + (s.sans ? ', <span data-k="n-sans">' + esc(dire(M.sansVariation, { n: s.sans })) + '</span>' : "") + '</span></div>' +
      (s.absentes || s.suspendues ? '<p class="v2-note" data-k="absentes">' + esc([!s.absentes ? "" : s.absentes > 1 ? dire(M.pasEchangees, { n: s.absentes }) : M.pasEchangee, !s.suspendues ? "" : s.suspendues > 1 ? dire(M.suspendues, { n: s.suspendues }) : M.suspendue].filter(Boolean).join(" ")) + '</p>' : "") + '</div>';
  }
  function etatIndices() {
    var p = MK.M.idxPhase;
    if (p === "loading" || p === "idle") return V2.attente(M.attente, R.hauteur, "indices-attente");
    if (p === "error") return '<div role="alert" data-k="indices-erreur"><p class="v2-note">' + esc(M.indicesErreur) + '</p><button type="button" class="btn" data-v2m-indices>' + esc(NEXT.txt.reessayer) + '</button></div>';
    return '<p class="v2-note" data-k="indices-vides">' + esc(M.indicesVides) + '</p>';
  }
  function courbeDe(o, k, lien) {
    var p = periode(o.x, k), v = variation(o.x, p[0]), z = chiffre(v && v.pct);
    var ligne = '<span><span>' + esc(o.r.nom) + '</span>, <span id="v2mQuand" data-k="quand">' + esc(fin(p, v)) + '</span></span><b id="v2mPct" class="num ' + z.c + '" data-k="periode-pct" data-pct="' + (v ? v.pct : "") + '">' + z.t + '</b>';
    return (lien ? '<button type="button" class="v2m-idx" data-v2-vue="indices">' + ligne + V2.chevron() + '</button>' : '<span class="v2m-idx">' + ligne + '</span>') + (v ? toile("v2mGraphe", dire(M.courbe, { nom: o.r.nom })) : '<p class="v2-note" data-k="sans-historique">' + esc(M.sansHistorique) + '</p>');
  }
  function graphe() { var o = principal(); return o ? courbeDe(o, E.per, true) : etatIndices(); }
  function segment(o, k, attr) { return V2.segment(periodes(o && o.x).map(function (p) { return [p[0], p[1]]; }), periode(o && o.x, k)[0], attr, M.periode); }
  function blocPeriodes() { var o = principal(); return o ? segment(o, E.per, "data-v2m-per") : ""; }
  function alertes() {
    var j = jourSeance(), n = j ? Math.floor((Date.parse(NEXT.localDay()) - Date.parse(j)) / 864e5) : 0; if (!j) return "";
    if (window.navigator && window.navigator.onLine === false) return '<p class="v2-note v2m-date" role="status" data-k="hors-ligne">' + esc(dire(M.horsLigne, { date: jourMois(j) })) + '</p>';
    return n > CFG.seuils.ecartJours ? '<p class="v2-note v2m-date" data-k="vieux">' + esc(dire(M.vieux, { n: n })) + '</p>' : "";
  }
  function mini(t) {
    var v = MK.M.sp && MK.M.sp[t]; v = (v || []).slice(-R.seancesMini).map(Number).filter(function (x) { return isFinite(x) && x > 0; }); if (v.length < 5) return "<span></span>";
    var mn = Math.min.apply(null, v), mx = Math.max.apply(null, v), ev = v[v.length - 1] - v[0];
    return '<svg class="v2-sp ' + sens(ev) + '" viewBox="0 0 72 28" aria-hidden="true" focusable="false"><polyline points="' + v.map(function (y, i) { return (2 + i * 68 / (v.length - 1)).toFixed(1) + "," + (25 - (y - mn) / (mx - mn || 1) * 22).toFixed(1); }).join(" ") + '"/></svg>';
  }
  function triGarde() { try { var v = window.localStorage.getItem(R.cleTri); return v === "var" ? "hausse" : R.tris.some(function (k) { return k[0] === v; }) ? v : ""; } catch (e) { return ""; } }
  function tri() { return E.tri || (E.filtre === "hausse" || E.filtre === "baisse" ? E.filtre : "") || triGarde() || R.triDefaut; }
  function parNom(a, b) { return nom(a.ticker).localeCompare(nom(b.ticker), CFG.locale); }
  function ranger(l, k, j) {
    var v = k === "echange" ? function (q) { return duJour(q, j) && num(q.volume) > 0 ? num(q.volume) * num(q.close) : null; } : k === "nom" ? null : function (q) { return varJour(q, j); }, s = k === "baisse" ? 1 : -1;
    return l.sort(function (a, b) { if (!v) return parNom(a, b); var x = v(a), y = v(b); if (x === y) return parNom(a, b); return x == null ? 1 : y == null ? -1 : (x - y) * s; });
  }
  function filtrees() {
    var j = jourSeance(), f = MK.favs(), h = MK.held();
    return ranger(cotees().filter(function (q) { var p = varJour(q, j); return E.filtre === "favoris" ? f.indexOf(q.ticker) >= 0 : E.filtre === "mes" ? h.indexOf(q.ticker) >= 0 : E.filtre === "hausse" ? p != null && p > 1e-9 : E.filtre === "baisse" ? p != null && p < -1e-9 : true; }), tri(), j);
  }
  function prix(q, j) {
    var a = num(q.close) > 0, p = varJour(q, j), z = chiffre(p);
    var sansEchange = duJour(q, j) && V2.pasEchangee(q);
    return '<span class="v2-r"><b class="num" data-k="cours">' + (a ? T.F(q.close) : esc(M.sansCours)) + '</b><small class="num ' + z.c + '" data-k="var">' + (sansEchange ? esc(NEXT.v2R.pasEchangee) : a && !duJour(q, j) ? esc(q.suspendue ? NEXT.v2R.horsTotal.ligneSuspendue : NEXT.v2R.pasEchangee) : p == null ? ABS : z.t) + '</small></span>';
  }
  function nomCote(q, j, h) {
    var d = String(q.date || "").slice(0, 10);
    return '<span class="v2-n">' + V2.avec(q.ticker, "liste", '<b>' + esc(nom(q.ticker)) + '</b><small>' + esc([q.ticker, h.indexOf(q.ticker) >= 0 ? lecteur() ? M.toiLecteur : M.toi : "", d && num(q.close) > 0 && d < j ? dire(M.ancien, { date: V2.dateCourte(d, j) }) : ""].filter(Boolean).join(" · ")) + '</small>' + (q.suspendue ? '<small class="v2m-etat" data-k="suspendue">' + esc(dire(NEXT.v2R.horsTotal.recherche, { date: V2.dateCourte(q.suspendue, j) })) + '</small>' : "")) + '</span>';
  }
  function rangee(q, j, h) { return '<button type="button" class="v2-row v2m-long" data-v2-fiche="' + esc(q.ticker) + '" data-ticker="' + esc(q.ticker) + '">' + nomCote(q, j, h) + mini(q.ticker) + prix(q, j) + '</button>'; }
  function colonnes(j, l) {
    var sp = MK.M.sp || {}, n = l.reduce(function (m, q) { return Math.max(m, Math.min(R.seancesMini, (sp[q.ticker] || []).length)); }, 0);
    return '<div class="v2m-col"><span>' + esc(M.colonneSociete) + '</span><span data-k="col-courbe">' + (n >= 5 ? esc(dire(M.colonneCourbe, { n: n })) : "") + '</span><span data-k="col-jour">' + esc(!j ? "" : j === NEXT.localDay() ? M.colonneJour : dire(M.colonneLe, { date: V2.dateCourte(j, j) })) + '</span></div>';
  }
  function liste() {
    var j = jourSeance(), h = MK.held(), l = filtrees(), plus = l.length > R.lignes, vus = E.tout ? l : l.slice(0, R.lignes), vide = { favoris: M.videFavoris, mes: lecteur() ? M.videMesLecteur : M.videMes, hausse: M.videHausse, baisse: M.videBaisse };
    var puces = '<div class="v2m-puces" role="group" aria-label="' + esc(M.filtrer) + '" id="v2mListe">' + R.filtres.filter(function (f) { return !(lecteur() && (f[0] === "favoris" || (window.STONE_VISITEUR && f[0] === "mes"))); }).map(function (f) { return '<button type="button" data-v2m-filtre="' + f[0] + '" aria-pressed="' + (E.filtre === f[0]) + '">' + esc(lecteur() && f[0] === "mes" ? M.mesLecteur : f[1]) + '</button>'; }).join("") + '</div>';
    var ordre = E.tout ? '<label class="v2m-tri">' + esc(M.trier) + ' <select id="v2mTri" data-v2m-tri>' + R.tris.map(function (k) { return '<option value="' + k[0] + '"' + (tri() === k[0] ? " selected" : "") + '>' + esc(k[1]) + '</option>'; }).join("") + '</select></label>' : "";
    return V2.carte(puces + ordre + (!E.tout && l.length > 1 && M.classees[tri()] ? '<p class="v2-note" data-k="classees">' + esc(M.classees[tri()]) + '</p>' : "") + '<p class="sr-only" role="status" data-k="compte-liste">' + esc(compte(l.length)) + '</p>' + (MK.M.favErr ? '<p class="v2-note" role="alert" data-k="favori-echec">' + esc(M.favoriEchec) + '</p>' : "") +
      (l.length ? colonnes(j, vus) + vus.map(function (q) { return rangee(q, j, h); }).join("") : '<p class="v2m-vide" data-k="vide">' + (!cotees().length ? sansMarche() : esc((E.filtre === "hausse" || E.filtre === "baisse") && !cotees().some(function (q) { return varJour(q, j) != null; }) ? M.videVariations : vide[E.filtre] || M.videTout)) + '</p>') +
      (plus ? '<button type="button" class="v2m-tout' + (E.tout ? " v2m-ouvert" : "") + '" id="v2mTout" data-v2m-tout aria-expanded="' + E.tout + '">' + esc(E.tout ? M.voirMoins : dire(M.voir, { n: l.length })) + V2.icone("bas") + '</button>' : "") +
      (E.filtre === "favoris" && !lecteur() ? '<button type="button" class="v2m-tout" data-v2m-loupe>' + esc(M.gererFavoris) + V2.chevron() + '</button>' : ""), "v2m-liste", 'data-k="liste"');
  }
  function cherche() {
    if (!SC()) return "";
    return V2.carte(V2.tete(esc(M.chercheTitre)) + R.cherche.map(function (c, i) { return action(c.icone, c.mot, c.sous, 'data-v2m-cherche="' + i + '"'); }).join("") + '<p class="v2-note">' + esc(M.cherchePied) + '</p>', "", 'data-k="cherche"');
  }
  function chercher(i) {
    var c = R.cherche[i], sc = SC(), S = sc && sc.etat(); if (!c || !S) return;
    var a = c.angle && S.data && (S.data.lentilles || []).filter(function (x) { return x.id === c.angle && x.nombre > 0; })[0];
    S.lens = a ? c.angle : "tout"; S.secteur = ""; S.note = ""; S.liq = 0; E.crit = c.critere; V2.ouvrir("trier");
  }
  function outils() {
    if (window.STONE_VISITEUR) return V2.carte('<a class="v2-li" data-k="invitation" href="' + esc(window.STONE_PUBLIC.adresses.compte) + '"><span class="v2-ic">' + ic("etoile") + '</span><span class="v2-t">' + esc(window.STONE_PUBLIC.mots.inviteMarche) + '<small>' + esc(window.STONE_PUBLIC.mots.inviteSous) + '</small></span>' + V2.chevron() + '</a>', "", 'data-k="outils"') + '<p class="v2-note"><a class="lien-acheter" data-k="acheter" href="' + window.STONE_PUBLIC.adresses.acheter + '">' + window.STONE_PUBLIC.mots.lienAcheter + '</a></p>';
    var l = (SC() ? action("entonnoir", M.outilTrier, M.outilTrierSous, 'data-v2-vue="trier" data-k="vers-trier"') : "") + action("balance", M.outilComparer, dire(M.outilComparerSous, { min: MIN, max: MAX }), 'data-v2m-comparer data-k="vers-comparer"') + (lecteur() ? "" : action("reglettes", M.outils, "", 'data-nav="analyse" data-k="vers-outils"'));
    return V2.carte(l, "", 'data-k="outils"');
  }
  var BLOCS = { entete: entete, seance: blocSeance, graphe: graphe, periodes: blocPeriodes, alertes: alertes, cherche: cherche, liste: liste, outils: outils };
  function accueil() { return R.accueil.map(function (b) { return BLOCS[b] ? BLOCS[b]() : ""; }).join(""); }

  function coursDe(t) { return V2.cotation(t) || V2.connu(t); }
  function vus() { try { var l = JSON.parse(window.localStorage.getItem(CFG.choix.cleRecents) || "[]"); return Array.isArray(l) ? l.filter(function (t) { return typeof t === "string" && !!coursDe(t); }).slice(0, R.vus) : []; } catch (e) { return []; } }
  function noterVue(t) { try { var l = JSON.parse(window.localStorage.getItem(CFG.choix.cleRecents) || "[]"); l = (Array.isArray(l) ? l : []).filter(function (x) { return x !== t; }); l.unshift(t); window.localStorage.setItem(CFG.choix.cleRecents, JSON.stringify(l.slice(0, CFG.choix.recentsMax))); } catch (e) { } }
  var ouvrirFiche = NEXT.openFiche;
  NEXT.openFiche = function (t) { var ok = ouvrirFiche(t); if (ok && coursDe(String(t))) noterVue(String(t)); return ok; };
  function trouvees() { var q = MK.fold(E.q.trim()).replace(/[’']/g, " "); if (!q) return null; return cherchables().filter(function (x) { var h = MK.fold(x.ticker + " " + (x.name || "") + " " + nom(x.ticker) + " " + (NEXT.v2R.nomsRecherche[x.ticker] || "")).replace(/[’']/g, " "); return MK.termes(q).some(function (m) { return h.indexOf(m) >= 0; }); }).sort(function (a, b) { var p = function (x) { return MK.fold(x.ticker).indexOf(q) === 0 || MK.fold(nom(x.ticker)).indexOf(q) === 0 ? 0 : 1; }; return p(a) - p(b) || parNom(a, b); }); }
  function resultat(q, j, h, f) {
    var on = f.indexOf(q.ticker) >= 0;
    return '<div class="v2m-res' + (lecteur() ? " v2m-seul" : "") + '" data-ticker="' + esc(q.ticker) + '"><button type="button" class="v2-row" data-v2-fiche="' + esc(q.ticker) + '">' + nomCote(q, j, h) + prix(q, j) + '</button>' + (lecteur() ? "" : '<button type="button" class="v2m-etoile" data-v2m-favori="' + esc(q.ticker) + '" aria-pressed="' + on + '" aria-label="' + esc(dire(on ? M.retirer : M.suivre, { nom: nom(q.ticker) })) + '"' + (MK.M.busy[q.ticker] ? " disabled" : "") + '>' + ic("etoile") + '</button>') + '</div>';
  }
  function resultats() {
    var j = jourSeance(), h = MK.held(), f = MK.favs(), l = trouvees(), bloc = function (t, x, k) { return x.length ? V2.carte(V2.tete(esc(t)) + x.map(function (q) { return resultat(q, j, h, f); }).join(""), "v2-bloc", 'data-k="' + k + '"') : ""; };
    var err = MK.M.favErr ? '<p class="v2-note" role="alert">' + esc(M.favoriEchec) + '</p>' : "";
    if (!cotees().length) return '<p class="v2m-vide">' + sansMarche() + '</p>';
    if (l) return err + '<p class="sr-only" role="status">' + esc(compte(l.length)) + '</p>' + (bloc(compte(l.length), l, "trouvees") || '<p class="v2m-vide" data-k="rien">' + esc(M.rien) + '</p>');
    var r = vus().map(coursDe); return err + bloc(M.vus, r, "vus") + bloc(M.toutes, cherchables().sort(parNom), "toutes");
  }
  function vueRecherche() { return V2.retour(M.chercher) + '<div class="v2m-champ">' + ic("loupe") + '<input id="v2mChamp" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="' + esc(M.champ) + '" aria-label="' + esc(M.chercher) + '" value="' + esc(E.q) + '"></div><div id="v2mResultats">' + resultats() + '</div>'; }

  function vueIndices() {
    var l = indices(), h = V2.retour(M.indices); if (!l.length) return h + etatIndices();
    var P = R.periodes.concat([R.repli]).filter(function (p) { return p[0] === R.periodeIndices; })[0], tete = '<small data-k="periode">' + esc(V2.periodeDite(P, l.reduce(function (m, o) { var d = finDe(o.x); return d > m ? d : m; }, ""))[1]) + '</small>';
    var gros = l.filter(function (o) { return !o.r.secteur; }), sect = l.filter(function (o) { return o.r.secteur; }).map(function (o) { var v = variation(o.x, R.periodeIndices); return { o: o, p: v ? v.pct : null }; }).sort(function (a, b) { return (b.p == null ? -1e9 : b.p) - (a.p == null ? -1e9 : a.p); });
    var lignes = gros.map(function (o) {
      var d = dernier(o.x), j = chiffre(d && d.pct), v = variation(o.x, R.periodeIndices), z = chiffre(v && v.pct);
      return '<button type="button" class="v2-li v2m-ind" data-v2-vue="indice:' + esc(o.x.symbol) + '" data-indice="' + esc(o.x.symbol) + '"><span class="v2-t">' + esc(o.r.nom) + '<small class="num ' + j.c + '">' + (d && d.pct != null ? esc(quandIndice(d.d, j.t)) : ABS) + (d && estime(o.x, d.d) ? '<span class="v2m-est"> · ' + esc(M.estimation) + '</span>' : "") + '</small></span><span class="v2-v num ' + z.c + '" data-pct="' + (v ? v.pct : "") + '">' + z.t + '</span>' + V2.chevron() + '</button>';
    }).join("");
    var mx = Math.max.apply(null, [1].concat(sect.map(function (s) { return Math.abs(s.p || 0); })));
    var barres = sect.map(function (s) { var t = s.p == null ? ABS : sPct(s.p, 0), c = cls(s.p, t); return '<button type="button" class="v2m-sect" data-v2-vue="indice:' + esc(s.o.x.symbol) + '" data-indice="' + esc(s.o.x.symbol) + '"><span>' + esc(s.o.r.nom) + '</span><span class="v2-bar" aria-hidden="true">' + (s.p == null ? "" : '<i class="' + (s.p < 0 ? "down" : "") + '" style="width:' + Math.max(3, Math.abs(s.p) / mx * 100).toFixed(1) + '%"></i>') + '</span><b class="num ' + c + '">' + t + '</b>' + V2.chevron() + '</button>'; }).join("");
    return h + (gros.length ? V2.carte(V2.tete(esc(M.grands), tete) + lignes, "v2-bloc", 'data-k="gros"') : "") + (sect.length ? V2.carte(V2.tete(esc(M.parSecteur), tete) + barres, "v2-bloc", 'data-k="secteurs"') : "");
  }
  function vueIndice(sym) {
    var o = indice(sym); if (!o) return V2.retour(M.indices) + (MK.M.idxPhase === "ready" ? '<p class="v2-note">' + esc(M.indiceAbsent) + '</p>' : etatIndices());
    var x = o.x, d = dernier(x), z = chiffre(d.pct), an = x.points.filter(function (p) { return p.d >= NEXT.unAnAvant(d.d); }).map(function (p) { return p.v; }), f = x.officiel, df = function (n) { return T.df(n, 2); };
    var texte = o.r.avec ? f ? (f.depuis && f.jusque ? dire(M.publieAvec, { debut: frDate(f.depuis), fin: frDate(f.jusque) }) : M.publieAvecSimple) : x.estimated ? M.estimeAvec : M.publieAvecSimple : M.publieSans;
    var vars = R.variations.map(function (k) { var v = variation(x, k), c = chiffre(v && v.pct), n = dire(V2.periodeDite([k, "", "", R.motsPeriodes[k]], finDe(x))[3], { date: v ? frDate(v.from) : "" }); if (k === "an3" && !v) return ""; return '<div class="v2-add" data-k="var-' + k + '"><span>' + esc(n) + '<small>' + (v ? k === "tout" ? "" : esc(dire(M.depuis, { date: frDate(v.from) })) : esc(M.insuffisant)) + '</small></span><b class="num ' + c.c + '">' + c.t + '</b></div>'; }).join("");
    var S = D().sectors || {}, j = jourSeance(), h = MK.held(), soc = o.r.secteur ? ranger(cotees().filter(function (q) { return S[q.ticker] === o.r.secteur; }), "echange", j) : [];
    return V2.retour(o.r.nom) + '<div class="v2-h"><p class="label">' + esc(dire(d.d === NEXT.localDay() ? M.aujourdhui : M.seanceDu, { date: jourMois(d.d) })) + '</p><p class="big num"><span data-k="valeur">' + df(d.v) + '</span></p><p class="v2-l2 num"><b class="' + z.c + '">' + esc(quandIndice(d.d, z.t)) + '</b></p></div>' +
      courbeDe(o, E.perIndice, false) + segment(o, E.perIndice, "data-v2m-peri") + V2.carte(V2.tete(esc(M.variationsTitre)) + vars, "v2-bloc") +
      (soc.length ? V2.carte(V2.tete(esc(M.sesSocietes), '<small>' + esc(compte(soc.length)) + '</small>') + colonnes(j, soc) + soc.map(function (q) { return rangee(q, j, h); }).join(""), "v2-bloc", 'data-k="societes"') : "") +
      '<p class="v2-note" data-k="nature">' + esc(texte) + (an.length > 1 ? " " + esc(dire(M.plage, { bas: df(Math.min.apply(null, an)), haut: df(Math.max.apply(null, an)) })) : "") + '</p>';
  }

  function SC() { return NEXT.scanner && NEXT.scanner.model.charger && !lecteur() && NEXT.scanner.visible() ? NEXT.scanner.model : null; }
  function lettre(l) { return /^[ABCDE]$/.test(l) ? l : "N"; }
  function motLettre(l) { return lettre(l) === "N" ? M.nonNotee : l; }
  function badge(l, c) { var x = lettre(l); return '<i class="v2m-note n' + x + (c ? " " + c : "") + '">' + (x === "N" ? "–" : x) + '</i>'; }
  function critere(id) { return R.criteres.filter(function (c) { return c.id === id; })[0] || R.criteres[0]; }
  function mesure(t, a, id) { return ((t.notes[a] || {}).mesures || []).filter(function (m) { return m.id === id; })[0] || null; }
  function connu(x) { return x !== null && x !== undefined && isFinite(x); }
  function francs(x) { return NEXT.f.dec(x, 1) + NB + SYM; }
  function court(x) { var u = NEXT.f.cfg.unites, g = x >= u.milliard.seuil ? u.milliard.seuil : x >= u.million.seuil ? u.million.seuil : 0; return g ? NEXT.f.dec(x / g, x / g >= 100 ? 0 : 1) + NB + NEXT.f.unite(x) : T.F(x); }
  function valeurDe(t, a, id) {
    var x, m;
    if (a === "rendement") { x = t.rendement; return { x: connu(x) ? x : null, v: connu(x) ? NEXT.f.dec(x * 100, 1) + NB + "%" : ABS, m: mesure(t, a, "rang") }; }
    if (a === "valeur") { x = connu(t.per) && t.per > 0 ? t.per : null; return { x: x, v: x == null ? ABS : francs(x), m: mesure(t, a, "per"), an: x == null ? "" : t.perAnnee || "" }; }
    m = mesure(t, a, id); if (!m || !connu(m.x)) return { x: null, v: ABS, m: m };
    var de = a === "croissance" && /(\d{4}) à \d{4}/.exec(m.q || "");
    return { x: m.x, v: a === "liquidite" ? court(m.x) : a === "croissance" || a === "dynamique" ? pc(m.x * 100) : m.v, m: m, an: [de ? dire(M.depuisAn, { an: de[1] }) : "", m.annee || ""].filter(Boolean).join(", ") };
  }
  function etatDe(t, c, x) {
    var d = t.etatDividende, b = t.etatBenefice;
    if (c.axe === "rendement") return d && d.texte && (x == null || d.etat !== "VERSE") ? d.texte : "";
    if (c.axe === "valeur" && b && b.pasPublie && b.texte) return b.texte;
    if (c.axe === "valeur" && x == null) return t.perMotif ? M.motifsPer[t.perMotif] || majuscule(t.perMotif) : (b && b.texte) || "";
    var n = c.axe ? t.notes[c.axe] || {} : {}; return x == null || (c.axe && lettre(n.lettre) === "N") ? n.motif || "" : "";
  }
  function parCritere(l, c, sc) {
    if (!c.axe) return l.map(function (t) { var b = sc.bonnes(t); return { t: t, x: b, v: dire(M.surSept, { n: b, total: sc.etat().data.axes.length }), l: "" }; }).sort(function (a, b) { return (c.id === "nom" ? 0 : b.x - a.x) || nom(a.t.ticker).localeCompare(nom(b.t.ticker), CFG.locale); });
    var s = c.sens || 1, e = function (o) { return R.echelons[lettre(o.l)]; }, place = function (o) { var k = o.t.notes[c.axe].comparees; return k && k.n ? k.rang / k.n : 1; };
    return l.map(function (t) { var v = valeurDe(t, c.axe, c.mesure); return { t: t, x: v.x, v: v.v, an: v.an, l: t.notes[c.axe].lettre }; }).sort(function (a, b) {
      if (c.parNote) return e(b) - e(a) || place(a) - place(b);
      return a.x === b.x ? 0 : a.x == null ? 1 : b.x == null ? -1 : (b.x - a.x) * s;
    });
  }
  function etatNotes(sc) {
    var S = sc.etat();
    if (S.data && !S.data.titres.length) return '<p class="v2-note" data-k="notes-vides">' + esc(M.notesVides) + '</p>';
    if (S.error && !S.data) return '<div role="alert" data-k="notes-erreur"><p class="v2-note">' + esc(sc.statut()) + '</p><button type="button" class="btn" data-v2m-relire>' + esc(NEXT.txt.reessayer) + '</button></div>';
    return S.data ? "" : '<div role="status" data-k="notes-attente"><p class="v2-note">' + esc(M.notesAttente) + '</p><div class="skel" aria-hidden="true"><i class="card-sk" style="height:300px"></i></div></div>';
  }
  function suiteNotes(sc) {
    var S = sc.etat();
    if (S.loading) return '<p class="v2-note v2m-date" role="status" data-k="notes-relecture">' + esc(M.notesRelecture) + '</p>';
    if (S.error) return '<div class="v2m-suite" role="alert" data-k="notes-echec"><p class="v2-note">' + esc(sc.statut()) + '</p><button type="button" class="btn" data-v2m-relire>' + esc(NEXT.txt.reessayer) + '</button></div>';
    return S.lens === "mes" && !S.pf ? '<div class="v2m-suite" data-k="sans-portefeuille"><p class="v2-note">' + esc(M.sansPortefeuille) + '</p><button type="button" class="btn" data-v2-feuille="filtres">' + esc(M.filtres) + '</button></div>' : "";
  }
  function filtresActifs(sc) {
    var S = sc.etat(), l = [], a = S.lens !== "tout" && (S.data.lentilles || []).filter(function (x) { return x.id === S.lens; })[0], p;
    if (S.lens !== "tout") l.push(["lens", S.lens === "mes" ? M.mesActions : a ? a.nom : S.lens]);
    if (S.secteur) l.push(["secteur", S.secteur]);
    if (S.note) { p = S.note.split(":"); l.push(["note", dire(M.ouMieux, { nom: (R.axes[p[0]] || {}).nom || p[0], note: p[1] })]); }
    if (S.liq) l.push(["liq", dire(M.auPlus, { n: sc.enSeances(S.liq) })]);
    return l;
  }
  function pourquoiVide(sc) {
    var S = sc.etat(), a = S.lens !== "tout" && (S.data.lentilles || []).filter(function (x) { return x.id === S.lens; })[0], p = S.note ? S.note.split(":")[0] : "";
    if (S.lens === "mes") return S.secteur || S.note || S.liq ? M.videFiltre : M.videMes;
    if (a && !a.nombre) return (a.diagnostic || []).some(function (c) { return c.evaluables === 0; }) ? M.videAngle : M.videMethode;
    if (p && !S.data.titres.some(function (t) { return t.notes[p] && lettre(t.notes[p].lettre) !== "N"; })) return M.videAngle;
    return M.videFiltre;
  }
  function vueTrier() {
    var h = V2.retour(M.outilTrier), sc = SC(); if (!sc) return h + '<p class="v2-note" data-k="notes-fermees">' + esc(M.notesFermees) + '</p>';
    var S = sc.etat(), c = critere(E.crit), attente = etatNotes(sc); if (attente) return h + attente;
    var d = S.data, plus = E.plus || !c.court, choix = S.choix, actifs = filtresActifs(sc);
    h += '<div class="v2m-puces" role="group" aria-label="' + esc(M.trier) + '">' + R.criteres.filter(function (k) { return k.court || plus; }).map(function (k) { return '<button type="button" data-v2m-crit="' + k.id + '" aria-pressed="' + (k.id === c.id) + '">' + esc(k.mot) + '</button>'; }).join("") + '<button type="button" class="v2m-nu" id="v2mPlus" data-v2m-plus aria-expanded="' + plus + '">' + esc(plus ? M.moins : M.plus) + '</button></div>';
    h += '<div class="v2m-aide"><button type="button" class="btn" data-v2-feuille="filtres">' + ic("reglettes") + esc(M.filtres) + '</button><span></span><button type="button" class="v2-i" data-v2-feuille="legende" aria-label="' + esc(M.commentLire) + '"><span aria-hidden="true">i</span></button></div>';
    if (actifs.length) h += '<div class="v2m-puces" data-k="actifs">' + actifs.map(function (x) { return '<button type="button" class="v2m-actif" data-v2m-off="' + x[0] + '" aria-label="' + esc(dire(M.retirerFiltre, { nom: x[1] })) + '">' + esc(x[1]) + ' ×</button>'; }).join("") + '<button type="button" class="v2m-nu" data-v2m-off="tout">' + esc(M.effacer) + '</button></div>';
    var suite = suiteNotes(sc); h += suite;
    var l = parCritere(sc.liste(), c, sc), coche = E.coche, plein = choix.length >= MAX;
    var rangs = l.map(function (o) {
      var t = o.t.ticker, n = nom(t) === t ? o.t.nomCourt || o.t.nom || t : nom(t), on = choix.indexOf(t) >= 0, cote = !!V2.cotation(t), bloque = !cote || (!on && plein), etat = etatDe(o.t, c, o.x);
      return '<div class="v2m-soc' + (coche ? " v2m-coche" : "") + '" data-ticker="' + esc(t) + '">' + (coche ? '<button type="button" class="v2m-case" data-v2m-choix="' + esc(t) + '" aria-pressed="' + on + '"' + (bloque ? ' aria-disabled="true"' : "") + ' aria-label="' + esc(dire(M.cocherUne, { nom: n })) + '"><i>' + ic("coche") + '</i></button>' : "") +
        '<button type="button" class="v2m-nom" data-v2m-societe="' + esc(t) + '"><span class="v2-n">' + V2.avec(t, "liste", '<b>' + esc(n) + '</b><small>' + esc(t + (c.parNote && o.x != null ? " · " + (/^Dettes/.test((o.m || mesure(o.t, c.axe, c.mesure) || {}).k) ? M.solideAutre : M.solideBanque)  : "") + (o.an ? " · " + o.an : "") + (o.t.confiance && o.t.confiance.niveau === 0 ? " · " + M.confianceFaible : "")) + '</small>' + (etat ? '<small class="v2m-etat" data-k="etat">' + esc(etat) + '</small>' : "") + (c.mesure === "rn5" && depuisDe(t) ? '<small class="v2m-etat" data-k="depuis">' + esc(depuisDe(t)) + '</small>' : "")) + '</span>' + (etat && (o.x == null || c.axe === "rendement" || (c.axe === "valeur" && (o.t.etatBenefice || {}).pasPublie))  ? '<b class="num" data-k="valeur" data-x=""></b>' : '<b class="num" data-k="valeur" data-x="' + (o.x == null ? "" : o.x) + '">' + o.v + '</b>') + '</button>' +
        '<button type="button" class="v2m-lettre" data-v2-feuille="note:' + esc(t) + (c.axe ? ":" + c.axe : "") + '" aria-label="' + esc(dire(M.noteDe, { nom: n, note: c.axe ? motLettre(o.l) : o.v })) + '">' + (c.axe && !(etat && lettre(o.l) === "N") ? badge(o.l) :  '<span class="v2-i" aria-hidden="true"><span>i</span></span>') + '</button></div>';
    }).join("");
    h += V2.carte(V2.tete('<span data-k="nombre">' + esc(compte(l.length)) + '</span>', '<small data-k="colonne">' + esc(c.colonne + (c.axe ? " · " + M.note : "")) + (c.colonneDit ? '<br>' + esc(c.colonneDit) : "") + '</small>') + (rangs || (suite ? "" : '<p class="v2m-vide" data-k="vide">' + esc(pourquoiVide(sc)) + '</p>' + sc.diagnostic())) +
      (c.axe === "sante" && rangs ? '<p class="v2-note" data-k="dette-courte">' + esc(M.detteCourte) + '</p>' : "") +
      (rangs ? '<button type="button" class="v2m-tout" id="v2mCocher" data-v2m-cocher aria-pressed="' + coche + '">' + esc(coche ? M.finir : M.cocher) + '</button>' : ""), "v2-bloc", 'data-k="tri"');
    if (coche || choix.length) h += barre(choix);
    var an = NEXT.screens.analyse && NEXT.screens.analyse.model;
    if (an && an.has("comptes")) h += V2.carte(action("cases", M.carte, M.carteSous, 'data-v2m-outil="comptes"'));
    var mk = d.marche || {}, avis = [mk.disponible === false ? M.marcheAbsent : "", mk.echec ? M.marcheEchec : "", mk.disponible && mk.ajuste === false ? M.nonAjuste : "", mk.retard ? dire(M.marcheAu, { date: frDate(mk.seance) }) : ""].filter(Boolean).join(" ");
    var rel = d.fondamentaux && d.fondamentaux.exportLe;
    return h + (avis ? '<p class="v2-note" data-k="notes-avis">' + esc(avis) + '</p>' : "") + '<p class="v2-pied" data-k="dates">' + esc(dire(M.cours, { date: frDate(d.session) }) + (rel ? ", " + dire(M.comptes, { date: frDate(rel) }) : "") + ". " + (d.mention || "")) + '</p><div class="v2-liens"><button type="button" data-v2m-relire' + (S.loading ? " disabled" : "") + '>' + esc(S.loading ? M.notesAttente.split(".")[0] : M.actualiser) + '</button></div>';
  }
  function barre(choix) {
    var n = choix.length;
    return '<div class="v2m-barre" role="region" aria-label="' + esc(M.cocher) + '" data-k="barre"><span role="status">' + esc((n > 1 ? dire(M.choisies, { n: n }) : dire(M.choisie, { n: n })) + (n === 1 ? " : " + M.encore : "") + (n >= MAX ? ", " + dire(M.plafond, { n: MAX }) : "")) + '</span>' +
      (n ? '<button type="button" class="btn lien" data-v2m-vider>' + esc(M.decocher) + '</button>' : "") + (n >= MIN ? '<button type="button" class="btn primary" data-v2m-comparer-choix>' + esc(dire(M.comparerCes, { n: n })) + '</button>' : "") + '</div>';
  }

  function societe(t) { var sc = SC(), d = sc && sc.etat().data; return d ? d.titres.filter(function (x) { return x.ticker === t; })[0] || null : null; }
  function axeDe(arg) { var p = String(arg).split(":"); return { t: p[0], a: p[1] || "" }; }
  function titreNote(arg) { var x = axeDe(arg), s = societe(x.t), l = s && x.a && s.notes[x.a] ? lettre(s.notes[x.a].lettre) : "", n = s && nom(x.t) === x.t ? s.nomCourt || s.nom || x.t : nom(x.t); return dire(!l ? M.ses : l === "N" ? M.pourquoiSans : M.pourquoi, { nom: n, note: l }); }
  function sousAxe(t, a) {
    var r = R.axes[a.id] || {}, v = valeurDe(t, a.id, r.mesure), n = t.notes[a.id];
    if (v.x == null) return n.motif || n.raison || (v.m && v.m.manque) || (lettre(n.lettre) === "N" ? M.nonNotee : M.sansDonnee);
    return dire(r.sous || "{v}", { v: v.v, k: v.m ? v.m.k : "" }) + (v.an ? ", " + v.an : "");
  }
  function piste(sc, t, a) {
    var p = sc.place(t, a); if (!p || p.n < 2) return "";
    return '<span class="v2m-piste" aria-hidden="true">' + p.pts.filter(function (q) { return q.t.ticker !== t.ticker; }).map(function (q) { return '<i style="left:' + p.pos(q.v).toFixed(1) + '%"></i>'; }).join("") + (p.med !== null ? '<s style="left:' + p.pos(p.med).toFixed(1) + '%"></s>' : "") + '<u style="left:' + p.pos(p.moi).toFixed(1) + '%"></u></span><small>' + esc(dire(M.laPlace, { n: p.n }).replace(/\.$/, "") + (p.med !== null ? " ; " + M.mediane : "") + ".") + '</small>';
  }
  function phraseNote(t, a) { var n = t.notes[a.id], m = (R.axes[a.id] || {}).nom || a.nom; return m + NB + ": " + String(lettre(n.lettre) === "N" ? M.nonNotee + (n.motif ? ". " + n.motif : "") : n.lecture).replace(/\.\s*$/, "").replace(/\((\d+) /, "($1" + NB) + "."; }
  function detailAxe(sc, t, a) {
    var n = t.notes[a.id];
    return '<p class="v2m-dit">' + esc(phraseNote(t, a)) + '</p>' + (sc.sens(a, n) ? '<p>' + esc(sc.sens(a, n)) + '</p>' : "") + piste(sc, t, a) + (n.mesures || []).map(function (m) {
      var s = [m.c, m.r].filter(Boolean).join(" · "), q = [m.q, m.part].filter(Boolean).join(" · ");
      return '<div class="v2m-me"><span>' + esc(m.k) + '</span><b class="num">' + esc(m.v || M.sansDonnee) + '</b></div>' + [s, m.manque, q].filter(Boolean).map(function (z) { return '<small>' + esc(z) + '</small>'; }).join("");
    }).join("") + '<small style="margin-top:8px">' + esc([sc.placeDe(n), sc.sourcesDe(a)].filter(Boolean).join(" ")) + '</small>';
  }
  function feuilleNote(arg) {
    var x = axeDe(arg), sc = SC(), t = societe(x.t); if (!sc) return '<p>' + esc(M.notesFermees) + '</p>'; if (!t) return etatNotes(sc) || '<p>' + esc(M.nonNotee) + '</p>';
    var d = sc.etat().data;
    return (x.a && t.notes[x.a] ? badge(t.notes[x.a].lettre, "v2m-grande") + '<p class="v2m-m" data-k="phrase"><b>' + esc(phraseNote(t, d.axes.filter(function (a) { return a.id === x.a; })[0])) + '</b></p>' : "") + (t.exercice ? '<p class="v2-note" data-k="annee">' + esc(dire(M.comptesDe, { an: t.exercice })) + '</p>' : "") + d.axes.map(function (a) {
      var l = lettre(t.notes[a.id].lettre), e = R.echelons[l], on = E.axes[x.t + ":" + a.id] === true, id = "v2mD" + a.id, pts = ""; for (var i = 1; i <= 5; i++) pts += '<i' + (i <= e ? ' class="on"' : "") + '></i>';
      return '<button type="button" class="v2m-cr" data-v2m-axe="' + esc(a.id) + '" aria-expanded="' + on + '" aria-controls="' + id + '"><span>' + esc((R.axes[a.id] || {}).nom || a.nom) + '<small>' + esc(sousAxe(t, a)) + '</small></span><span class="v2m-pt" aria-hidden="true">' + pts + '</span>' + badge(l) + '<span class="sr-only">' + esc(M.note + " " + motLettre(l)) + '</span>' + V2.icone("bas", "v2-ch") + '</button><div class="v2m-dt" id="' + id + '"' + (on ? "" : " hidden") + '>' + detailAxe(sc, t, a) + '</div>';
    }).join("") + '<button type="button" class="btn primary v2m-large" data-v2m-societe="' + esc(x.t) + '">' + esc(M.voirSociete) + '</button>' +
      '<button type="button" class="v2m-cr v2m-methode" data-v2m-axe="methode" aria-expanded="' + (E.axes[x.t + ":methode"] === true) + '" aria-controls="v2mDmethode"><span>' + esc(M.commentNote) + '</span>' + V2.icone("bas", "v2-ch") + '</button><div class="v2m-dt" id="v2mDmethode"' + (E.axes[x.t + ":methode"] === true ? "" : " hidden") + '><p data-k="avertit">' + esc(M.avertit) + '</p><p>' + esc(M.toucheCritere) + '</p><p>' + esc(dire(M.confiance, { mot: t.confiance.mot }) + (t.confiance.raisons.length ? " " + t.confiance.raisons.join(" ") : "")) + '</p><p>' + esc(sc.phraseLiquidite(t)) + '</p>' + sc.lectures(t.ticker) +
      (V2.cotation(x.t) ? '<button type="button" class="btn v2m-large" data-v2m-avec="' + esc(x.t) + '">' + esc(M.comparerAvec) + '</button>' : "") + '</div>';
  }

  function feuilleLegende() {
    var sc = SC(), d = sc && sc.etat().data; if (!d) return '<p>' + esc(M.avertit) + '</p>'; var g = d.legende;
    return '<p data-k="conseil">' + esc(M.noteAide + " " + M.avertit) + '</p><p class="v2m-m">' + esc(g.comparaison) + '</p><h3>' + esc(M.echelle) + '</h3>' + g.sens.map(function (s) { return '<div class="v2m-ech">' + badge(s.lettre) + '<span>' + esc(s.mot) + '</span></div>'; }).join("") + '<div class="v2m-ech">' + badge("N") + '<span>' + esc(M.nonNotee) + '</span></div><h3>' + esc(M.lesCriteres) + '</h3>' +
      d.axes.map(function (a) { return '<div class="v2m-def"><b>' + esc((R.axes[a.id] || {}).nom || a.nom) + '</b><small>' + esc(a.phrase) + '</small></div>'; }).join("") + '<p class="v2m-m">' + esc(g.glossaire) + '</p><h3>' + esc(M.limites) + '</h3>' + g.limites.map(function (x) { return '<div class="v2m-def"><small>' + esc(x) + '</small></div>'; }).join("");
  }
  function option(v, t, c) { return '<option value="' + esc(v) + '"' + (String(v) === String(c) ? " selected" : "") + '>' + esc(t) + '</option>'; }
  function feuilleFiltres() {
    var sc = SC(), S = sc && sc.etat(), d = S && S.data; if (!d) return '<p>' + esc(M.notesFermees) + '</p>';
    var pfs = sc.portefeuilles(), ang = d.lentilles.filter(function (l) { return l.id !== "mes"; }), secs = d.titres.map(function (t) { return t.secteur; }).filter(function (x, i, l) { return x && l.indexOf(x) === i; }).sort(), a = ang.filter(function (l) { return l.id === S.lens; })[0];
    return '<label>' + esc(M.angle) + '<select id="v2mLens" data-v2m-f="lens">' + ang.map(function (l) { return option(l.id, l.id === "tout" ? l.nom : dire(M.angleNombre, { nom: l.nom, n: l.nombre }), S.lens); }).join("") + (pfs.length ? option("mes", M.mesActions, S.lens) : "") + '</select></label>' + (a && a.id !== "tout" ? '<p class="v2m-m">' + esc(a.texte) + '</p>' : "") +
      (S.lens === "mes" ? '<label>' + esc(M.portefeuille) + '<select id="v2mPf" data-v2m-f="pf">' + option("", M.choisir, S.pf) + pfs.map(function (p) { return option(p.portfolioId, p.name || p.portfolioId, S.pf); }).join("") + '</select></label>' : "") +
      '<label>' + esc(M.secteur) + '<select id="v2mSec" data-v2m-f="secteur">' + option("", M.tousSecteurs, S.secteur) + secs.map(function (s) { return option(s, s, S.secteur); }).join("") + '</select></label>' +
      '<label>' + esc(M.noteMin) + '<select id="v2mNote" data-v2m-f="note">' + option("", M.aucune, S.note) + d.axes.map(function (x) { return sc.choixNotes.map(function (l) { return option(x.id + ":" + l, dire(M.ouMieux, { nom: (R.axes[x.id] || {}).nom || x.nom, note: l }), S.note); }).join(""); }).join("") + '</select></label>' +
      '<label>' + esc(M.echanges) + '<select id="v2mLiq" data-v2m-f="liq">' + option(0, M.touteCote, S.liq) + sc.choixSeances.map(function (n) { return option(n, dire(M.auPlus, { n: sc.enSeances(n) }), S.liq); }).join("") + '</select></label>' +
      '<label>' + esc(M.montant) + '<input id="v2mMontant" class="v2m-montant num" data-v2m-f="montant" inputmode="numeric" autocomplete="off" value="' + esc(S.saisie !== null ? S.saisie : NEXT.f.nombre(sc.montant())) + '"></label>' + (S.saisie !== null ? NEXT.douteHtml("v2mMontant", S.saisie) : "") + '<p class="v2m-m" role="status" id="v2mReste">' + esc(compte(sc.liste().length)) + '</p>';
  }
  function filtrer(k, el) {
    var sc = SC(), S = sc && sc.etat(); if (!S || !S.data) return; var v = el.value, reste = document.getElementById("v2mReste");
    if (k === "montant") { var n = NEXT.lireMontant(v); NEXT.direDoute(el); if (n.doute) { S.saisie = v; return; } S.saisie = null; S.montant = n.v > 0 ? n.v : null; el.value = NEXT.f.nombre(sc.montant()); }
    else if (k === "liq") S.liq = Number(v) || 0; else if (k === "pf") { S.pf = v; if (v) { sc.charger(false); return; } } else if (k === "note" || k === "secteur") S[k] = v;
    else { S.lens = v; if (v === "mes") { var p = sc.portefeuilles(), ici = String(D().portfolioId || ""); if (!S.pf) S.pf = p.some(function (x) { return x.portfolioId === ici; }) ? ici : p.length === 1 ? p[0].portfolioId : ""; if (S.pf && S.data.portfolioId !== S.pf) sc.charger(false); } V2.redessiner("#v2mLens"); return; }
    if (reste) reste.textContent = compte(sc.liste().length);
  }

  function choix() { C.picks = C.picks.filter(function (t) { return !!V2.cotation(t); }); return C.picks; }
  function trait(i) { var s = R.comparer.traits[i] || R.comparer.repere; return '<svg class="v2m-trait" viewBox="0 0 18 10" aria-hidden="true" focusable="false"><path d="M1 5h16" class="' + s.cls + '" stroke="' + s.couleur + '" stroke-width="' + (s.epaisseur + 0.6) + '"/></svg>'; }
  function fenetre() { var w = choix().length >= MIN ? CP.windowOf() : null; return w && !w.empty && w.lines ? w : null; }
  function perCmp() { return C.periodes.filter(function (p) { return p[0] === C.period; })[0] || C.periodes[0]; }
  function quandCmp(w) { var p = perCmp(), depart = p[1] === 0 || (w.coupes && w.coupes[p[0]] != null && w.coupes[p[0]] < w.common); return depart ? dire(M.depuis, { date: frDate(w.start) }) : p[2] + " (depuis le " + frDate(w.start) + ")"; }
  function majuscule(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function cartes(w) {
    var l = choix(), h = l.map(function (t, i) { var z = w ? chiffre(w.lines[i].pct) : null; return '<div class="v2m-place' + (l.length > MIN ? " v2m-otable" : "") + '"><button type="button" class="v2m-carte" id="v2mC' + i + '" data-v2m-choisir="' + i + '" data-ticker="' + esc(t) + '" aria-label="' + esc(dire(M.changer, { nom: nom(t) })) + '">' + trait(i) + '<b>' + V2.avec(t, "petit", esc(nom(t))) + '</b><small class="num ' + (z ? z.c : "") + '" id="v2mP' + i + '">' + (z ? z.t : ABS) + '</small></button>' + (l.length > MIN ? '<button type="button" class="v2m-oter" data-v2m-oter="' + esc(t) + '" aria-label="' + esc(dire(M.oter, { nom: nom(t) })) + '">×</button>' : "") + '</div>'; });
    for (var i = l.length; i < Math.min(MAX, l.length === MIN ? MIN : Math.max(MIN, l.length + 1)); i++) h.push('<button type="button" class="v2m-carte v2m-libre" id="v2mC' + i + '" data-v2m-choisir="' + i + '">' + V2.icone("plus") + '<span>' + esc(l.length < MIN ? M.choisirUne : M.ajouterUne) + '</span></button>');
    return '<div class="v2m-duo" data-k="choisies">' + h.join("") + '</div>';
  }
  function ajout() { return choix().length === MIN && MIN < MAX ? '<button type="button" id="v2mC' + MIN + '" data-v2m-choisir="' + MIN + '" aria-label="' + esc(M.ajouterUne) + '">' + esc(M.ajouterCourt) + '</button>' : ""; }
  function ouvrirChoix(i, bouton) {
    var l = choix(), ici = l[i], simple = function (s) { return MK.fold(s).replace(/[^a-z0-9]/g, ""); };
    var items = cotees().filter(function (q) { return q.ticker === ici || l.indexOf(q.ticker) < 0; }).map(function (q) { var n = nom(q.ticker), o = q.name ? NEXT.nomSociete(q.name) : n; return { code: q.ticker, nom: simple(o) === simple(n) ? n : n + " (" + o + ")" }; });
    NEXT.choisir({ titre: M.choisirUne, valeur: ici || "", items: items, onChoix: function (t) { var p = choix(); if (i < p.length) p[i] = t; else if (p.length < MAX && p.indexOf(t) < 0) p.push(t); V2.redessiner("#v2mC" + i); } }, bouton);
  }
  function rangCmp(cle, vals, sensM, ecrire, plus, titre, motifs) {
    var l = choix(), n = l.length, t = vals.map(function (v) { return v == null || !isFinite(v) ? null : ecrire(v); }), ok = vals.filter(function (v, i) { return t[i] != null; }), top = null;
    if (sensM && ok.length > 1) { var m = sensM > 0 ? Math.max.apply(null, ok) : Math.min.apply(null, ok); top = t[vals.indexOf(m)]; if (t.filter(function (x) { return x === top; }).length > 1) top = null; }
    return rangTexte(cle, t.map(function (x, i) { return x == null ? "" : x + (plus && plus[i] ? '<small>' + esc(plus[i]) + '</small>' : ""); }), t.map(function (x) { return top != null && x === top; }), n, titre, motifs);
  }
  function phase(m, t) { var s = CP.slot(m, t); return s.p === "none" && R.comparer.absences.indexOf(String(s.d && s.d.code || "")) < 0 ? "error" : s.p; }
  function rangTexte(cle, t, tops, n, titre, motifs) {
    var attend = function (i) { var p = phase(cle === "evolution" ? C.hist : C.card, choix()[i]); return cle === "cours" || cle === "seance" || cle === "echange" ? (motifs && motifs[i]) || M.sansDonnee : p === "idle" || p === "loading" ? M.enCours : p === "error" ? M.nonCharge : (motifs && motifs[i]) || M.sansDonnee; };
    var long = n === 2 && t.some(function (x, i) { return String(x || attend(i)).split("<br>").some(function (y) { return y.replace(/<[^>]*>/g, "").length > R.longTexte; }); });
    var L = R.lexique[cle], c = t.map(function (x, i) { return x ? '<b class="num' + (tops && tops[i] ? " v2m-top" : tops && tops.some(Boolean) ? " v2m-autre" : "") + '" data-t="' + esc(choix()[i]) + '">' + x + (tops && tops[i] ? '<span class="sr-only"> ' + esc(M.enTete) + '</span>' : "") + '</b>' : '<b class="v2m-nd">' + esc(attend(i)) + '</b>'; }), mot = '<em>' + esc(titre || L[0]) + '</em>';
    return '<button type="button" class="v2m-cp v2m-n' + n + (long ? " v2m-lg" : "") + '" data-v2-feuille="mot:' + cle + '" data-ligne="' + cle + '">' + (n === 2 && !long ? c[0] + mot + c[1] : mot + c.join("")) + '</button>';
  }
  function nomsColonnes() { var l = choix(); return l.length > 2 ? '<div class="v2m-cp v2m-noms v2m-n' + l.length + '">' + l.map(function (t) { return '<b>' + esc(nom(t)) + '</b>'; }).join("") + '</div>' : ""; }
  function depuisDe(t) { var f = NEXT.comptes && NEXT.comptes.lectures, L = f && CP.comptesOuverts() ? NEXT.comptes.lectures(t) : null; return L ? L.court : null; }
  function tableau(w) {
    var l = choix(), ouvert = CP.comptesOuverts(), r = function (k, f) { return l.map(function (t) { var v = CP.cmpOf(t, typeof k === "function" ? k(t) : k); return v == null || !isFinite(Number(v)) ? null : num(v) * (f || 1); }); }, j = jourSeance(), pct = function (v) { return NEXT.f.dec(v, 1) + NB + "%"; };
    var dit = function (k) { return l.map(function (t) { return CP.raisonDe(t, k); }); }, tous = function (x) { return l.map(function () { return x; }); }, banques = l.map(CP.bankOf), melange = banques.some(Boolean) && !banques.every(Boolean), h = nomsColonnes(), autres;
    var marche = rangTexte("cours", l.map(function (t) { var q = V2.cotation(t); return num(q.close) > 0 ? T.F(q.close) : ""; }), null, l.length, null, tous(M.coursInconnu)) + rangCmp("seance", l.map(function (t) { return varJour(V2.cotation(t), j); }), 0, pc, null, null, tous(M.sansEchange)) + rangCmp("evolution", l.map(function (t, i) { return w ? w.lines[i].pct : null; }), 0, pc, null, null, tous(M.sansHistorique)) + rangTexte("echange", l.map(function (t) { var x = CP.traded(t); return x === ABS || !duJour(V2.cotation(t), j) ? "" : (/^\d/.test(x) ? "" : "≈" + NB) + court(Number(x.replace(/\D/g, ""))); }), null, l.length, null, tous(M.sansEchange));
    if (ouvert) {
      h += rangCmp("dividende", r("rendement", 100), 1, pct, null, null, dit("rendement")) + rangCmp("prix", r("per").map(function (v) { return v > 0 ? v : null; }), -1, francs, l.map(function (t) { return CP.anneeOf(t, "per"); }), null, dit("per")) + rangCmp("rentabilite", r(function (t) { return CP.bankOf(t) ? "roa" : "roe"; }, 100), melange ? 0 : 1, pct, l.map(function (t, i) { return [banques.some(Boolean) ? banques[i] ? M.surBilan : M.surFonds : "", CP.anneeOf(t, banques[i] ? "roa" : "roe")].filter(Boolean).join(", "); }), banques.some(Boolean) ? M.motAvecBanque : null, dit("rentabilite")) + rangCmp("benefice", r("croissanceRN", 100), 1, function (v) { return pc(v); }, l.map(function (t) { return CP.anneeOf(t, "croissanceRN"); }), null, dit("croissance"));
      if (l.some(depuisDe)) h += rangTexte("depuis", l.map(function (t) { return esc(depuisDe(t) || M.depuisRien); }), null, l.length);
      autres = marche + rangTexte("rendement", l.map(function (t) { return CP.rendTexte(t).split(" · ").map(esc).join("<br>"); }), null, l.length, null, dit("rendement")) + rangTexte("distribue", l.map(function (t) { return esc(CP.payTexte(t)); }), null, l.length, null, l.map(CP.payRaison));
    } else h += marche;
    return V2.carte(h + (E.autres && autres ? autres : ""), "v2m-tab", 'data-k="tableau"') + (autres ? '<div class="v2-liens"><button type="button" id="v2mAutres" data-v2m-autres aria-expanded="' + E.autres + '">' + esc(E.autres ? M.autresMoins : M.autres) + '</button></div>' : "") + notesTableau(ouvert);
  }
  function notesTableau(ouvert) {
    if (!ouvert) return '<p class="v2-note" data-k="comptes-fermes">' + esc(M.comptesFermes) + '</p>';
    if (choix().some(function (t) { return CP.slot(C.card, t).p === "error"; })) return '<div class="v2m-suite" role="alert" data-k="comptes-erreur"><p class="v2-note">' + esc(M.comptesErreur) + '</p><button type="button" class="btn" data-v2m-historique>' + esc(NEXT.txt.reessayer) + '</button></div>';
    return choix().some(function (t) { return CP.slot(C.card, t).p === "error"; }) ? '<div class="v2m-suite" role="alert" data-k="comptes-erreur"><p class="v2-note">' + esc(M.comptesErreur) + '</p><button type="button" class="btn" data-v2m-historique>' + esc(NEXT.txt.reessayer) + '</button></div>' : "";
  }
  function feuilleCalcul() {
    var w = fenetre(), l = choix(), p = [], jours = {}, n;
    if (w) {
      p.push(dire(M.depart, { date: frDate(w.start) })); w.lines.forEach(function (x, i) { if (x.from < w.start) p.push(dire(M.departAncien, { nom: nom(w.keys[i]), date: frDate(x.from) })); });
      if (C.periodes.some(function (k) { return coupee(w, k); })) p.push(w.courts && w.courts.length && w.courts.length < l.length && l.length > MIN ? dire(M.limite, { date: frDate(w.common), nom: w.courts.map(nom).join(", ") }) : dire(M.limiteSimple, { date: frDate(w.common) }));
    }
    if (CP.comptesOuverts()) {
      l.forEach(function (t) { var k = CP.cardOf(t); if (k && k.cours && k.cours.date) jours[k.cours.date] = 1; }); n = Object.keys(jours).sort(); if (n.length) p.push(dire(n.length > 1 ? M.ratiosEntre : M.ratiosAu, { date: frDate(n[0]), fin: frDate(n[n.length - 1]) }));
      p.push(M.enTeteAide); l.forEach(function (t) { var k = CP.cardOf(t); if (k) [k.rendementMotif, CP.cmpOf(t, "per") == null ? k.perRaison : ""].filter(Boolean).forEach(function (m) { p.push(nom(t) + " : " + NEXT.clean(m).replace(/\.?\s*$/, ".")); }); });
    } else p.push(M.comptesFermes);
    return p.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join("");
  }

  function leursNotes() {
    var sc = SC(); if (!sc) return ""; var l = choix(), d = sc.etat().data, attente = etatNotes(sc); if (attente) return attente;
    var s = l.map(societe); if (s.every(function (x) { return !x; })) return "";
    return V2.carte(V2.tete(esc(M.notesTitre), '<span class="v2m-droite"><button type="button" class="v2-i" data-v2-feuille="legende" aria-label="' + esc(M.commentLire) + '"><span aria-hidden="true">i</span></button></span>') + nomsColonnes() + d.axes.map(function (a) {
      var b = s.map(function (x, i) { return x ? '<button type="button" class="v2m-lb" data-v2-feuille="note:' + esc(l[i]) + ":" + esc(a.id) + '" aria-label="' + esc(((R.axes[a.id] || {}).nom || a.nom) + ". " + dire(M.noteDe, { nom: nom(l[i]), note: motLettre(x.notes[a.id].lettre) })) + '">' + badge(x.notes[a.id].lettre) + '</button>' : '<b class="v2m-nd">' + esc(M.nonNotee) + '</b>'; }), mot = '<em>' + esc((R.axes[a.id] || {}).nom || a.nom) + '</em>';
      return '<div class="v2m-cp v2m-n' + l.length + '" data-axe="' + esc(a.id) + '">' + (l.length === 2 ? b[0] + mot + b[1] : mot + b.join("")) + '</div>';
    }).join(""), "v2-bloc", 'data-k="leurs-notes"') + (s.some(function (x) { return x && (((x.notes || {}).sante || {}).mesures || []).some(function (m) { return /^Dettes/.test(m.k); }); }) ? '<p class="v2-note" data-k="dette-courte">' + esc(M.detteCourte) + '</p>' : "") + '<p class="v2-note v2m-date">' + esc(M.avertit) + '</p>';
  }
  function coupee(w, p) { return !!w.coupes && w.coupes[p[0]] != null && w.coupes[p[0]] < w.common; }
  function courbeCmp(w) {
    var l = choix(), st = l.map(function (t) { return phase(C.hist, t); });
    if (st.some(function (p) { return p === "idle" || p === "loading"; })) return V2.attente(M.historiqueAttente, R.hauteurComparer, "attente");
    if (st.some(function (p) { return p === "error"; })) return '<div role="alert" data-k="erreur"><p class="v2-note">' + esc(M.historiqueErreur) + '</p><button type="button" class="btn" data-v2m-historique>' + esc(NEXT.txt.reessayer) + '</button></div>';
    if (!w) return '<p class="v2-note" data-k="sans-courbe">' + esc(M.historiqueCourt) + '</p><div class="v2m-sous">' + ajout() + '</div>';
    var seg = V2.segment(C.periodes.filter(function (p) { return !coupee(w, p) || p[0] === C.period; }).map(function (p) { return [p[0], p[3]]; }), C.period, "data-v2m-perc", M.periode);
    var rep = C.repere && w.keys.indexOf("BRVMC") >= 0 ? w.lines[w.keys.indexOf("BRVMC")] : null;
    return '<div class="v2m-sous"><span id="v2mCQuand" data-k="quand">' + esc(majuscule(quandCmp(w))) + '</span><span class="v2m-liens">' + ajout() + (C.idx.p === "ready" && C.idx.d ? '<button type="button" id="v2mBrvm" data-v2m-brvm aria-pressed="' + !!C.repere + '">' + (rep ? trait(9) + " " + esc(M.brvm) + ' <b class="num" id="v2mPx">' + pc(rep.pct) + '</b> ×' : esc(M.ajouterBrvm)) + '</button>' : "") + '<button type="button" class="v2-i" data-v2-feuille="calcul" aria-label="' + esc(M.commentCalcule) + '"><span aria-hidden="true">i</span></button></span></div>' + toile("v2mCmp", M.courbeComparer) + seg;
  }
  function vueComparer(arg) {
    if (arg === "pf") { C.mode = "pf"; return V2.retour(M.titrePf) + R.motsPf.reduce(function (h, m) { return h.split(m[0]).join(m[1]); }, CP.pfHtml()); }
    C.mode = "titres"; var l = choix(), w = fenetre(), wr = w && CP.avecRepere(w), h = V2.retour(M.comparer) + cartes(w), pf = CP.canPf() ? action("courbe", M.mesPortefeuilles, "", 'data-v2m-pf data-k="vers-pf"') : "", notes = l.length >= MIN && SC() && !E.notes ? action("cases", M.voirNotes, M.voirNotesSous, 'data-v2m-notes data-k="vers-notes"') : ""; pf = notes + pf ? V2.carte(notes + pf) : "";
    return l.length < MIN ? h + '<p class="v2-note v2m-date" data-k="minimum">' + esc(dire(M.minimum, { n: MIN })) + '</p>' + pf : h + courbeCmp(wr) + tableau(w) + (E.notes ? leursNotes() : "") + pf;
  }
  function tracerComparer(arg) {
    if (arg === "pf") { tracerPf(); return; }
    var el = document.getElementById("v2mCmp"), w = arg !== "pf" && fenetre(); if (!el || !w) return; w = CP.avecRepere(w);
    var quand = document.getElementById("v2mCQuand"), q0 = quand && quand.textContent;
    tracerLignes(el, w, function (jour, vals) {
      if (quand) quand.textContent = jour ? dire(M.leJour, { date: frDate(jour) }) : q0;
      w.lines.forEach(function (x, k) { var p = document.getElementById(w.keys[k] === "BRVMC" ? "v2mPx" : "v2mP" + k), z = chiffre(vals[k]); if (p) { p.textContent = z.t; p.className = "num " + z.c; } });
    });
  }
  function tracerLignes(el, w, lire) {
    var vu = {}; w.lines.forEach(function (x) { x.pts.forEach(function (p) { vu[p.d] = 1; }); }); var ds = Object.keys(vu).sort(), idx = pas(ds.length, R.comparer.points), jours = idx.map(function (i) { return ds[i]; });
    var ys = w.lines.map(function (x) { var k = 0; return jours.map(function (d) { while (k + 1 < x.pts.length && x.pts[k + 1].d <= d) k++; return x.pts[k].v - 100; }); });
    V2.tracer(el, { jours: jours, hauteur: R.hauteurComparer, marge: NEXT.v2R.graphe.marge, label: M.courbeComparer, etiquette: axe, series: ys.map(function (y, i) { var s = w.keys[i] === "BRVMC" ? R.comparer.repere : R.comparer.traits[i]; return { v: y, couleur: s.couleur, epaisseur: s.epaisseur, cls: s.cls }; }),
      lire: function (i, bout) { lire(bout ? "" : jours[i], w.lines.map(function (x, k) { return bout ? x.pct : ys[k][i]; })); } });
  }
  function tracerPf() {
    var c = document.getElementById("chartC"), w = C.wPf, lu = document.getElementById("lectureC"), leg = root.querySelector('[data-k="legende"]'); if (!c || !w || !w.lines) return;
    c.removeAttribute("data-graphe"); c.removeAttribute("tabindex"); c.removeAttribute("role"); c.innerHTML = toile("v2mPfG", M.courbeComparer); 
    [leg, root.querySelector('[data-k="aide-courbe"]'), root.querySelector('[data-k="pf-phrase"]'), w.courts && w.courts.length >= w.labels.length ? root.querySelector('[data-k="historique-commun"]') : null].forEach(function (x) { if (x) x.remove(); });
    tracerLignes(document.getElementById("v2mPfG"), w, function (jour, vals) { if (lu) lu.innerHTML = '<b data-k="b-date">' + esc(frDate(jour || w.end)) + '</b>' + w.labels.map(function (n, k) { var z = chiffre(vals[k]); return '<span data-k="b-l">' + trait(k) + ' <b>' + esc(n) + '</b> <span class="' + z.c + '">' + z.t + '</span></span>'; }).join(""); });
  }


  function ouvrirSociete(t) { if (typeof V2.ouvrirSociete === "function") V2.ouvrirSociete(t, "societe"); else NEXT.openFiche(t); }
  function suivreFavori(t, n) { setTimeout(function () { if (MK.M.busy[t]) { if (n < 100) suivreFavori(t, n + 1); return; } var a = document.activeElement, x = root.querySelector('[data-v2m-favori="' + t + '"]'); if (x && (!a || a === document.body)) x.focus({ preventScroll: true }); }, 100); }
  root.addEventListener("scroll", function (e) { if (e.target && e.target.id === "v2Feuille") E.place = { f: NEXT.state.feuille, y: e.target.scrollTop }; }, true);
  root.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest("[data-v2-feuille]")) { E.axes = {}; E.place = { f: "", y: 0 }; } }, true);
  function replacer() { var f = document.getElementById("v2Feuille"); if (f && E.place.f && E.place.f === NEXT.state.feuille) f.scrollTop = E.place.y; }
  var ICI = ["market", "recherche", "indices", "indice", "trier", "compare", "note", "legende", "filtres", "mot", "calcul"], GESTES = ["cherche", "loupe", "filtre", "tout", "per", "peri", "indices", "favori", "comparer-choix", "comparer", "societe", "avec", "outil", "crit", "plus", "cocher", "choix", "vider", "off", "relire", "axe", "choisir", "oter", "perc", "brvm", "autres", "historique", "notes", "pf"], surGeste = {};
  surGeste[GESTES.map(function (g) { return "[data-v2m-" + g + "]"; }).join(", ")] = function (_x, e) {
    var t = e.target, x, sc, S, k, q = function (a) { x = t.closest("[data-v2m-" + a + "]"); return x; }, v = function (a) { return x.getAttribute("data-v2m-" + a); };
    if (q("loupe")) { E.q = ""; V2.ouvrir("recherche"); x = document.getElementById("v2mChamp"); if (x) x.focus(); }
    else if (q("filtre")) { k = v("filtre"); var vers = x.hasAttribute("data-v2m-vers"); E.filtre = k; E.tri = ""; if (vers) E.tout = true; V2.redessiner('.v2m-puces [data-v2m-filtre="' + k + '"]'); if (vers && (x = document.getElementById("v2mListe"))) x.scrollIntoView({ block: "start" }); }
    else if (q("tout")) { E.tout = !E.tout; V2.redessiner("#v2mTout"); if (!E.tout && (x = document.getElementById("v2mTout"))) x.scrollIntoView({ block: "center" }); }
    else if (q("per")) { E.per = v("per"); V2.redessiner('[data-v2m-per="' + E.per + '"]'); }
    else if (q("peri")) { E.perIndice = v("peri"); V2.redessiner('[data-v2m-peri="' + E.perIndice + '"]'); }
    else if (q("indices")) { MK.M.idxPhase = "idle"; MK.loadIdx(); NEXT.refresh(); }
    else if (q("favori")) { k = v("favori"); MK.setFav(k); V2.redessiner('[data-v2m-favori="' + k + '"]'); suivreFavori(k, 0); }
    else if (q("comparer-choix")) { sc = SC(); if (sc) NEXT.compareListe(sc.etat().choix.slice(0, MAX)); }
    else if (q("societe")) ouvrirSociete(v("societe"));
    else if (q("avec")) NEXT.compareAvec(v("avec"));
    else if (q("comparer")) NEXT.compareTitres();
    else if (q("outil")) NEXT.ouvrirOutil(v("outil"));
    else if (q("cherche")) chercher(Number(v("cherche")));
    else if (q("crit")) { E.crit = v("crit"); V2.redessiner('[data-v2m-crit="' + E.crit + '"]'); }
    else if (q("plus")) { E.plus = !(E.plus || !critere(E.crit).court); if (!E.plus && !critere(E.crit).court) E.crit = R.critereDefaut; V2.redessiner("#v2mPlus"); }
    else if (q("cocher")) { E.coche = !E.coche; if (!E.coche && (sc = SC())) sc.etat().choix = []; V2.redessiner("#v2mCocher"); }
    else if (q("choix")) { sc = SC(); k = v("choix"); if (!sc || x.getAttribute("aria-disabled") === "true") return; S = sc.etat(); var i = S.choix.indexOf(k); if (i >= 0) S.choix.splice(i, 1); else if (S.choix.length < MAX) S.choix.push(k); V2.redessiner('[data-v2m-choix="' + k + '"]'); }
    else if (q("vider")) { sc = SC(); if (sc) sc.etat().choix = []; V2.redessiner("#v2mCocher"); }
    else if (q("off")) { sc = SC(); if (!sc) return; S = sc.etat(); k = v("off"); if (k === "lens" || k === "tout") S.lens = "tout"; if (k === "secteur" || k === "tout") S.secteur = ""; if (k === "note" || k === "tout") S.note = ""; if (k === "liq" || k === "tout") S.liq = 0; V2.redessiner('[data-v2-feuille="filtres"]'); }
    else if (q("relire")) { sc = SC(); if (sc && !sc.etat().loading) { sc.charger(!!sc.etat().data); NEXT.refresh(); } }
    else if (q("axe")) { var d = document.getElementById(x.getAttribute("aria-controls")), on = x.getAttribute("aria-expanded") !== "true"; x.setAttribute("aria-expanded", String(on)); if (d) d.hidden = !on; E.axes[String(NEXT.state.feuille).split(":")[1] + ":" + v("axe")] = on; }
    else if (q("choisir")) ouvrirChoix(Number(v("choisir")), x);
    else if (q("oter")) { CP.del(v("oter")); }
    else if (q("perc")) { C.period = v("perc"); V2.redessiner('[data-v2m-perc="' + C.period + '"]'); }
    else if (q("brvm")) { C.repere = !C.repere; V2.redessiner("#v2mBrvm"); }
    else if (q("autres")) { E.autres = !E.autres; V2.redessiner("#v2mAutres"); }
    else if (q("historique")) { choix().forEach(function (y) { [C.hist, C.card].forEach(function (m) { var s = CP.slot(m, y); if (phase(m, y) === "error") s.p = "idle"; }); }); NEXT.refresh(); }
    else if (q("notes")) { E.notes = true; NEXT.refresh(); if ((x = root.querySelector('[data-k="leurs-notes"] button'))) x.focus({ preventScroll: true }); }
    else if (q("pf")) NEXT.naviguer({ kind: "compare", ticker: "pf" });
  };
  V2.gestes(ICI, surGeste);
  V2.gestes(ICI, { "#v2mTri, [data-v2m-f]": function (t) {
    if (t.id === "v2mTri") { E.tri = t.value; try { window.localStorage.setItem(R.cleTri, t.value); } catch (x) {  } V2.redessiner("#v2mTri"); }
    else if (t.getAttribute("data-v2m-f")) filtrer(t.getAttribute("data-v2m-f"), t);
  } }, "change");
  root.addEventListener("input", function (e) { if (e.target && e.target.id === "v2mChamp") { E.q = e.target.value; var r = document.getElementById("v2mResultats"); if (r) r.innerHTML = resultats(); } });
  root.addEventListener("keydown", function (e) { if (e.key !== "Enter" || !e.target || e.target.id !== "v2mChamp") return; var l = trouvees(); if (l && l.length) NEXT.openFiche(l[0].ticker); });
  function ici(noms) { var c = V2.courant(), s = NEXT.state.sub; return !!c && noms.indexOf(!s ? NEXT.state.tab : s.kind === "v2" ? c.vue : s.kind) >= 0; }
  ["online", "offline"].forEach(function (n) { window.addEventListener(n, function () { if (ici(["market"])) { if (n === "online" && MK.M.idxPhase === "error") { MK.M.idxPhase = "idle"; MK.loadIdx(); } NEXT.refresh(); } }); });

  function lireMarche() { NEXT.screens.market.mount(); }
  function lireNotes() { if (SC()) NEXT.scanner.mount(); }
  function lireTri() { lireNotes(); replacer(); }
  if (NEXT.scanner) { var minuterie = 0; NEXT.scanner.suivi = function () { clearTimeout(minuterie); minuterie = setTimeout(function () { if (ici(["trier", "compare"])) NEXT.refresh(); }, 0); }; }
  V2.declarer("market", { titre: function () { return M.ecran; }, html: accueil, charger: lireMarche, tracer: function () { var o = principal(); if (o) tracerIndice(o, periode(o.x, E.per)[0]); } });
  V2.declarerVue("recherche", { titre: function () { return M.chercher; }, html: vueRecherche, charger: lireMarche });
  V2.declarerVue("indices", { titre: function () { return M.indices; }, html: vueIndices, charger: lireMarche });
  V2.declarerVue("indice", { titre: function (s) { var o = indice(s); return o ? o.r.nom : M.indices; }, html: vueIndice, charger: lireMarche, tracer: function (s) { var o = indice(s); if (o) tracerIndice(o, periode(o.x, E.perIndice)[0]); } });
  V2.declarerVue("trier", { titre: function () { return M.outilTrier; }, html: vueTrier, charger: lireTri });
  V2.declarer("compare", { titre: function (a) { return a === "pf" ? M.titrePf : M.comparer; }, html: vueComparer, tracer: tracerComparer,
    charger: function (a) { if (a === "pf") { NEXT.screens.compare.mount(); return; } CP.ensure(); if (E.notes && choix().length >= MIN) lireNotes(); replacer(); } });
  V2.declarerFeuille("note", { titre: titreNote, code: function (arg) { return axeDe(arg).t; }, html: feuilleNote });
  V2.declarerFeuille("legende", { titre: function () { return M.commentLire; }, html: feuilleLegende });
  V2.declarerFeuille("filtres", { titre: function () { return M.filtresTitre; }, html: feuilleFiltres });
  V2.declarerFeuille("calcul", { titre: function () { return M.commentCalcule; }, html: feuilleCalcul });
  V2.declarerFeuille("mot", { titre: function (k) { return (R.lexique[k] || [""])[0]; }, html: function (k) { return '<p>' + esc((R.lexique[k] || ["", ""])[1]) + '</p>'; } });
  NEXT.refresh();
})();