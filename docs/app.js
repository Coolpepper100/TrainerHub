(function () {
  const cfg = window.TRAINERHUB_CONFIG || {};

  const GAMES = [
    {
      id: "mhwilds",
      guideUrl: "mh-wilds-artian-editor.html",
      title: "Monster Hunter Wilds",
      genre: "RPG",
      steamId: "2246340",
      accent: "#e07c48",
      tagline: "Artian Forge 5-Slot Roll Editor • 737 Jewels • REFramework Bridge",
      desc: "Skip 200 hours of Artian savescumming with Artian Forge. Edit all 5 reinforcement rolls, spawn 775 items & 737 decorations, toggle God Mode / Max Sharpness / 100% Crit, and track Live Monster HP.",
      chips: [
        { text: "PRO: Artian Forge", pro: true },
        { text: "PRO: Artian Roll Presets", pro: true },
        { text: "Live Monster HP", pro: false },
        { text: "Auto REFramework Setup", pro: false }
      ]
    },
    {
      id: "eldenring",
      guideUrl: "elden-ring-save-editor.html",
      title: "Elden Ring",
      genre: "RPG",
      steamId: "1245620",
      accent: "#dab256",
      tagline: "Save & Inventory Editor (.sl2 / .co2) • DLC Blessings • Seamless Co-op",
      desc: "Zero anti-cheat tampering. Edit Runes, all 8 Stats, Inventory & Stones/Glovewort/Runes/Talismans Kits, Scadutree Blessings, Meta Build Presets, Slot Cloner & SteamID Transfer — with automatic backups & MD5 signing.",
      chips: [
        { text: "PRO: Inventory & Kits", pro: true },
        { text: "PRO: Build Presets & .co2", pro: true },
        { text: "DLC Blessings", pro: false },
        { text: "Auto-Backup + MD5", pro: false }
      ]
    },
    {
      id: "bg3",
      guideUrl: "bg3-challenge-modes.html",
      title: "Baldur's Gate 3",
      genre: "RPG",
      steamId: "1086940",
      accent: "#da6052",
      tagline: "Persistent Gear Forge • Challenge Modes • Act-Scaled Builds",
      desc: "Forge save-persistent custom weapons & armor, launch 6 Challenge Modes (Tactician+ 2x–5x Enemy HP, Lone Wolf Solo, 1-HP No-Hit, Glass Cannon & Cursed Artifacts), apply Act-scaled Build Kits, and cast instant Camp Buffs.",
      chips: [
        { text: "PRO: Challenge Modes", pro: true },
        { text: "PRO: Custom Gear Forge", pro: true },
        { text: "PRO: 6 Meta Build Kits", pro: true },
        { text: "Auto SE Installer", pro: false }
      ]
    },
    {
      id: "valheim",
      guideUrl: "valheim-blueprint-tool.html",
      title: "Valheim",
      genre: "Survival",
      steamId: "892970",
      accent: "#40c4be",
      tagline: "3D Hologram Blueprints • Flatten Earth • BepInEx Bridge",
      desc: "Preview and place entire fortresses with live 3D shift/rotate holograms, flatten mountain peaks cleanly, reveal Boss/Trader map pins, plus Path of Valheiman & Beyond suites.",
      chips: [
        { text: "PRO: 3D Blueprints", pro: true },
        { text: "PRO: Flatten Earth", pro: true },
        { text: "No-Cost Build & Fly", pro: false },
        { text: "Boss & Trader Pins", pro: false }
      ]
    },
    {
      id: "dos2",
      guideUrl: "dos2-gear-forge.html",
      title: "Divinity: Original Sin 2 DE",
      genre: "RPG",
      steamId: "435150",
      accent: "#bc86ee",
      tagline: "Custom Gear Forge • Realistic vs God-Roll • Build Kits",
      desc: "Forge custom-rolled armor, shields & 2H weapons with Life Steal, Cleave & bonus skills, spawn level-scaled Realistic or God-Roll gear sets, learn level-filtered skills, and clean inventory.",
      chips: [
        { text: "PRO: Custom Gear Forge", pro: true },
        { text: "PRO: Full Build Sets", pro: true },
        { text: "Inventory Cleaner", pro: false },
        { text: "Script Extender", pro: false }
      ]
    },
    {
      id: "balatro",
      guideUrl: "balatro-deck-forge.html",
      title: "Balatro",
      genre: "Roguelike",
      steamId: "2379780",
      accent: "#f05a65",
      tagline: "239-Item Catalog • Viral Combos • Exact Deck Builder",
      desc: "Build dream naneinf runs in seconds. Spawn Polychrome Red-Seal Steel/Glass Kings, trigger viral Joker combos (Blueprint + Baron + Mime), edit money/ante, and unlock all stakes.",
      chips: [
        { text: "PRO: Deck & Card Forge", pro: true },
        { text: "PRO: Viral Combos", pro: true },
        { text: "239-Item Catalog", pro: false },
        { text: "Zero Steamodded", pro: false }
      ]
    },
    {
      id: "skyrim",
      guideUrl: "skyrim-mod-scanner.html",
      title: "The Elder Scrolls V: Skyrim",
      genre: "RPG",
      steamId: "489830",
      accent: "#7ec4f2",
      tagline: "Live ESM/ESP Mod Scanner • Dual-Enchant Forge • LE/SE/AE",
      desc: "Zero-breakage engine that parses Skyrim.esm, DLCs & installed mods live. Forge dual-enchanted Daedric gear, apply 6 tiered Build Kits, unlock all 16 iconic Shouts, and fast-travel anywhere.",
      chips: [
        { text: "PRO: Dual-Enchant Forge", pro: true },
        { text: "PRO: 6 Build Kits", pro: true },
        { text: "Live Mod Scanner", pro: false },
        { text: "LE + SE + AE", pro: false }
      ]
    },
    {
      id: "mhs2",
      guideUrl: "mhs2-gene-editor.html",
      title: "Monster Hunter Stories 2",
      genre: "RPG",
      steamId: "1277400",
      accent: "#7ccc76",
      tagline: "3x3 Monstie Gene Grid Editor • Encrypted Save Editor",
      desc: "Design perfect bingo-stacked Monsties with a visual 3x3 Gene Grid Editor, edit encrypted saves with automatic backups, multiply Zenny/EXP, and lock combat values live.",
      chips: [
        { text: "PRO: 3x3 Gene Grid", pro: true },
        { text: "PRO: Save Editor", pro: true },
        { text: "Auto-Find Scanner", pro: false },
        { text: "Value Lock", pro: false }
      ]
    },
    {
      id: "sts2",
      guideUrl: "slay-the-spire-2-trainer.html",
      title: "Slay the Spire 2",
      genre: "Roguelike",
      steamId: "2868840",
      accent: "#e8b248",
      tagline: "F8 In-Game Overlay • Card & Relic Spawner • Unlock All",
      desc: "God Mode, One-Hit Kill, Infinite Energy & Stars, Free Shop, instant Card/Relic/Potion Spawner, and Unlock All Characters & Ascensions inside a clean F8 overlay.",
      chips: [
        { text: "F8 Overlay", pro: false },
        { text: "Card & Relic Spawner", pro: false },
        { text: "Unlock All", pro: false },
        { text: "Free Forever", pro: false }
      ]
    },
    {
      id: "palworld",
      guideUrl: "palworld-companion.html",
      title: "Palworld",
      genre: "Survival",
      steamId: "1623730",
      accent: "#4cc8ff",
      tagline: "Live UE4SS Companion • Pal IV/Passive Editor • 100% Capture",
      desc: "Automatic Okaetsu UE4SS (palworld-4.0.0) installer + live in-world controls: God Mode, Infinite Stamina, No Hunger/Weight, Free Fly, 100% Capture, Instant Hatch, Item Spawner, World Rates, and Party Pal IV/Passive Editor.",
      chips: [
        { text: "PRO: Pal Editor", pro: true },
        { text: "PRO: Kits & Teleport", pro: true },
        { text: "100% Capture & Hatch", pro: false },
        { text: "Auto UE4SS Setup", pro: false }
      ]
    },
    {
      id: "stardew",
      guideUrl: "stardew-valley-companion.html",
      title: "Stardew Valley",
      genre: "Survival",
      steamId: "413150",
      accent: "#7dd96b",
      tagline: "Live SMAPI Companion • Perfection Suite • Quality Item Spawner",
      desc: "Automatic official Pathoschild/SMAPI installer + direct Launch SMAPI button. God Mode, Freeze Clock, Instant Catch, Super Magnet, One-Hit Monsters, Quality Item Spawner (Normal–Iridium), Instant Grow/Machines, Auto-Pet Animals, Endgame Gear, World Unlocks & Mine Floor Jumper.",
      chips: [
        { text: "PRO: Farm & Perfection", pro: true },
        { text: "PRO: Warp & Mine Jumper", pro: true },
        { text: "Quality Item Spawner", pro: false },
        { text: "Auto SMAPI + Launch", pro: false }
      ]
    }
  ];

  const SPOTLIGHTS = [
    {
      tab: "Stardew Valley — SMAPI Suite",
      badge: "PRO CREATIVE TOOL",
      title: "Automatic SMAPI + Live Farm & Perfection Power Tools.",
      desc: "Skip tedious installer prompts and two-menu launches. TrainerHub installs official Pathoschild/SMAPI cleanly, adds a direct Launch SMAPI button, and connects live to your solo or private co-op farm.",
      bullets: [
        "Automatic official Pathoschild/SMAPI setup + direct Launch SMAPI button (zero extra menu hops)",
        "Player & QoL: God Mode, Infinite Stamina/Water, Freeze Clock, Max Luck, Super Magnet, One-Hit Monsters & Instant Catch Fishing",
        "1.6 Item Spawner with live catalog search & Quality picker (Normal / Silver / Gold / Iridium)",
        "Pro Farm & Mines: Instant Grow/Machines, Auto-Pet + Fill Silos, 36-Slot Bag, Wallet/World Unlocks, Endgame Gear & Mines 120 / Skull 100 Jumper"
      ],
      mockTitle: "Stardew Bridge v2.0.0  •  SMAPI Connected",
      rows: [
        { left: "Goat Farm  •  Spring 1, Yr 1  •  Bag 36/36", right: "LIVE PERFECTION", green: false },
        { left: "Item Spawner: Starfruit (x5)", right: "IRIDIUM (4★)", green: false },
        { left: "Gear: Infinity Blade • Return Scepter • Adv. Rod", right: "ADDED", green: false },
        { left: "Mine Jumper: UndergroundMine220 (Skull 100)", right: "LIVE VERIFIED", green: true }
      ]
    },
    {
      tab: "Palworld — Live Pal Editor",
      badge: "PRO CREATIVE TOOL",
      title: "Auto UE4SS Setup + Live Pal IV & Passive Editor.",
      desc: "No manual DLL juggling or save corruption. Installs official Okaetsu/RE-UE4SS (palworld-4.0.0) cleanly, connects live to your solo or private co-op world, and edits your party Pals on the fly.",
      bullets: [
        "Automatic official Okaetsu UE4SS installer (auto-cleans legacy xinput1_3.dll)",
        "Live World QoL: 100% Capture Rate, Instant Egg Hatch, Time & ExpRate/Drop multipliers",
        "Survival & Combat: God Mode, Infinite Stamina, Zero Weight, Free Fly, Walk Speed & Item Spawner",
        "Pro Pal Editor: Max 100/100/100 IVs, set Level (1–60) & swap 4 passives with ready-made meta presets"
      ],
      mockTitle: "Palworld Bridge v3  •  UE4SS Connected",
      rows: [
        { left: "Party Pal #2  |  BOSS_WizardOwl (Lv 13)", right: "100 / 100 / 100 IV", green: false },
        { left: "Passives: Legend • Demon God • Serenity", right: "META PRESET", green: false },
        { left: "World: PalCaptureRate 100 • Hatch 0h", right: "LIVE MEMORY", green: false },
        { left: "Status: AddItem_ServerInternal", right: "LIVE VERIFIED", green: true }
      ]
    },
    {
      tab: "MH Wilds — Artian Forge",
      badge: "PRO CREATIVE TOOL",
      title: "Stop Savescumming Artian Weapons.",
      desc: "Read your crafted Artian weapons straight out of your MH Wilds Equipment Box and dial in all 5 reinforcement rolls — Attack, Affinity, Element, or Sharpness EX — in 3 seconds flat.",
      bullets: [
        "Direct REFramework native bridge — zero memory-offset crashes",
        "Meta Presets: 4x Attack + 1x Sharpness, 5x Pure Attack, 4x Element EX",
        "Live 775 Item Box + 737 Decoration / Jewel spawner & Meta Jewel Pack",
        "Solo/Private QoL: God Mode, Max Sharpness, Infinite Consumables & Live Monster HP"
      ],
      mockTitle: "Artian Forge  •  Connected to MH Wilds",
      rows: [
        { left: "Box #42  |  Long Sword (Lv 5/5)", right: "ARTIAN", green: false },
        { left: "Reinforce Slots 1–4", right: "Attack Boost EX", green: false },
        { left: "Reinforce Slot 5", right: "Sharpness Boost EX", green: false },
        { left: "Status: Apply Rolls", right: "LIVE VERIFIED", green: true }
      ]
    },
    {
      tab: "Valheim — 3D Blueprints",
      badge: "PRO CREATIVE TOOL",
      title: "Drop Entire Fortresses with Live 3D Holograms.",
      desc: "Preview full community blueprints as crisp glowing 3D holograms in your world, nudge X/Y/Z and rotate in real time, flatten mountain peaks with Flatten Earth, and build instantly.",
      bullets: [
        "Interactive 3D holographic placement preview before committing pieces",
        "Flatten Earth terrain tool for instant clean build pads",
        "Full Path of Valheiman Ascendancy & Beyond mod suite integration",
        "Boss & Trader map pin reveal, No-Cost Build, Fly, God & Ghost"
      ],
      mockTitle: "Valheim Bridge  •  127.0.0.1:47777",
      rows: [
        { left: "Blueprint: Nordic_Mead_Hall.blueprint", right: "1,420 pcs", green: false },
        { left: "Hologram Transform", right: "Rot 90°  |  Y +0.5m", green: false },
        { left: "Terrain Tool: Flatten Earth", right: "Radius 24m", green: false },
        { left: "BepInEx Bridge Sync", right: "CONNECTED", green: true }
      ]
    },
    {
      tab: "BG3 & DOS2 — Gear Forges",
      badge: "PRO CREATIVE TOOL",
      title: "Custom Enchanted Gear & Act-Scaled Meta Builds.",
      desc: "Craft custom weapons and armor with save-persistent bonuses, granted spells, and Realistic Act-Scaled caps so you stay balanced — or flip God-Roll mode whenever you want.",
      bullets: [
        "BG3: Persistent equip listener activates custom armor/ring/weapon perks on equip",
        "BG3: 6 Act-Aware Build Kits (Smite Paladin, TB Monk, Gloomstalker, Storm Sorc, Throwzerker, Light Cleric)",
        "DOS2: Custom Gear Forge with 2H Life Steal/Cleave, Rune Slots & Realistic vs God-Roll Sets",
        "Instant Camp Buffs, Bulk Inventory Cleaner (protects Equipped & Quest items) & Auto SE Setup"
      ],
      mockTitle: "BG3 Gear Forge  •  Script Extender v6",
      rows: [
        { left: "Base: Greatsword (2H)  •  Realistic (Lv 5)", right: "+2 Enchant", green: false },
        { left: "Elemental Strike", right: "+1d6 Radiant", green: false },
        { left: "Wearer Perks", right: "Crit -1  •  Misty Step", green: false },
        { left: "Save Persistence", right: "AUTO-SYNCED", green: true }
      ]
    },
    {
      tab: "Balatro — Deck & Joker Forge",
      badge: "PRO CREATIVE TOOL",
      title: "Craft Viral naneinf Decks in Seconds.",
      desc: "Works on vanilla and modded Balatro with zero Steamodded dependency. Spawn exact Polychrome Red-Seal Steel Kings, duplicate Negative Blueprints, or fire instant viral combos.",
      bullets: [
        "Live catalog of 239 items (150 Jokers plus Tarots, Planets, Spectrals & Vouchers)",
        "Viral Combos: Baron + Mime, Triboulet + Sock & Buskin, Perkeo Observatory",
        "Exact Card Forge: pick Rank, Suit, Enhancement, Edition & Seal — or upgrade whole deck",
        "Automatic Lovely Injector downloader & full Profile / Stake Unlocker"
      ],
      mockTitle: "Balatro Run Builder  •  Lovely Bridge",
      rows: [
        { left: "Card Forge: King of Spades", right: "Polychrome • Red Seal", green: false },
        { left: "Enhancement: Steel Card", right: "Add x10 to Deck", green: false },
        { left: "Combo: Blueprint + Brainstorm + Baron + Mime", right: "NEGATIVE", green: false },
        { left: "Run State: Ante 1  •  $99,999", right: "LIVE SYNCED", green: true }
      ]
    }
  ];

  // Hydrate dynamic config values
  function bindConfig() {
    document.querySelectorAll("[data-version]").forEach(el => { el.textContent = cfg.version || "v2.5.2"; });
    document.querySelectorAll("[data-size]").forEach(el => { el.textContent = cfg.appSize || "1.5 MB"; });
    document.querySelectorAll("[data-monthly-price]").forEach(el => { el.textContent = cfg.monthlyPrice || "$4.99"; });
    document.querySelectorAll("[data-yearly-price]").forEach(el => { el.textContent = cfg.yearlyPrice || "$39.99"; });
    document.querySelectorAll("[data-lifetime-price]").forEach(el => { el.textContent = cfg.lifetimePrice || "$39.99"; });
    document.querySelectorAll("[data-lifetime-regular]").forEach(el => { el.textContent = cfg.lifetimeRegularPrice || "$59.99"; });

    document.querySelectorAll("[data-download]").forEach(el => { el.href = cfg.downloadUrl || "#"; });
    document.querySelectorAll("[data-github]").forEach(el => { el.href = cfg.githubRepoUrl || "#"; });
    document.querySelectorAll("[data-discord]").forEach(el => {
      if (cfg.discordUrl && !cfg.discordUrl.includes("your-invite-here")) {
        el.href = cfg.discordUrl;
        el.target = "_blank";
        el.rel = "noopener";
      } else {
        el.style.display = "none";
      }
    });
    document.querySelectorAll("[data-youtube]").forEach(el => {
      if (cfg.youtubeUrl) {
        el.href = cfg.youtubeUrl;
        el.target = "_blank";
        el.rel = "noopener";
      } else {
        el.style.display = "none";
      }
    });
    applySha(cfg.sha256 || "");
    loadLatestReleaseSha();
    loadFounderStats();

    bindCheckout("[data-buy-monthly]", cfg.stripeMonthlyUrl, "Monthly Pro (" + (cfg.monthlyPrice || "$4.99") + "/mo)");
    bindCheckout("[data-buy-yearly]", cfg.stripeYearlyUrl, "Yearly Pro (" + (cfg.yearlyPrice || "$39.99") + "/yr)");
    bindCheckout("[data-buy-lifetime]", cfg.stripeLifetimeUrl, "Founder's Lifetime Pro (" + (cfg.lifetimePrice || "$39.99") + ")");
  }

  // VirusTotal + SHA-256 verification (auto-syncs with the latest GitHub release asset digest)
  let currentSha = "";
  function applySha(sha) {
    sha = (sha || "").trim().toLowerCase().replace(/^sha256:/, "");
    const valid = /^[0-9a-f]{64}$/.test(sha);
    const vtUrl = valid ? "https://www.virustotal.com/gui/file/" + sha : (cfg.virusTotalUrl || "https://www.virustotal.com/");
    document.querySelectorAll("[data-vt]").forEach(el => { el.href = vtUrl; el.target = "_blank"; el.rel = "noopener"; });
    if (!valid) return;
    currentSha = sha;
    document.querySelectorAll("[data-sha-short]").forEach(el => { el.textContent = sha.slice(0, 10) + "\u2026" + sha.slice(-8); });
    document.querySelectorAll("[data-verify]").forEach(el => { el.hidden = false; });
  }

  function loadLatestReleaseSha() {
    const m = (cfg.githubRepoUrl || "").match(/github\.com\/([^\/]+\/[^\/#?]+)/i);
    if (!m || !window.fetch) return;
    fetch("https://api.github.com/repos/" + m[1] + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(r => r.ok ? r.json() : null)
      .then(rel => {
        if (!rel || !rel.assets) return;
        const exe = rel.assets.find(a => /\.exe$/i.test(a.name));
        if (exe && exe.digest) applySha(exe.digest);
      })
      .catch(() => {});
  }

  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-sha-copy]");
    if (!btn || !currentSha) return;
    const done = () => showToast("SHA-256 copied \u2014 compare it with Get-FileHash or paste it into VirusTotal.");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentSha).then(done, () => window.prompt("SHA-256", currentSha));
    } else {
      window.prompt("SHA-256", currentSha);
    }
  });

  // Live Founder's Batch seat counter (real paid Stripe keys only via Worker /stats)
  function loadFounderStats() {
    const url = cfg.licenseStatsUrl;
    if (!url || !window.fetch) return;
    const meter = document.querySelector("[data-seat-meter]");
    if (!meter) return;

    fetch(url)
      .then(r => r.ok ? r.json() : null)
      .then(d => {
        if (!d || !d.ok || typeof d.batch_remaining !== "number") return;
        const tag = document.querySelector("[data-batch-tag]");
        const nextEl = document.querySelector("[data-batch-next]");
        const textEl = document.querySelector("[data-seat-text]");
        const fillEl = document.querySelector("[data-seat-fill]");

        if (d.sold_out) {
          if (tag) tag.textContent = "Founder's Retired (1,000 / 1,000 Sold)";
          if (nextEl) nextEl.style.display = "none";
          if (textEl) textEl.textContent = "0 left — Sold out";
          if (fillEl) fillEl.style.width = "100%";
          meter.hidden = false;
        } else if (typeof d.batch_sold === "number" && d.batch_sold >= 5) {
          if (tag) tag.textContent = "Batch " + d.batch_number + " • " + d.batch_remaining + " of " + d.batch_cap + " Left";
          if (nextEl && d.next_price) {
            nextEl.textContent = d.next_price === "Retired" ? "Final batch" : ("Next batch: " + d.next_price);
          }
          if (textEl) textEl.textContent = d.batch_remaining + " / " + d.batch_cap + " left at " + d.batch_price;
          const pct = Math.max(3, Math.min(100, Math.round((d.batch_sold / d.batch_cap) * 100)));
          if (fillEl) fillEl.style.width = pct + "%";
          meter.hidden = false;
        } else {
          // Stay cleanly hidden until real momentum begins (avoids showing an empty 200/200 bar)
          meter.hidden = true;
        }
      })
      .catch(() => {});
  }

  function bindCheckout(selector, url, label) {
    document.querySelectorAll(selector).forEach(el => {
      if (url && !url.startsWith("#pricing-setup")) {
        el.href = url;
        el.target = "_blank";
        el.rel = "noopener";
      } else {
        el.href = "#pricing";
        el.addEventListener("click", function (e) {
          e.preventDefault();
          showToast("Checkout launching soon — Stripe Payment Links for " + label + " are being connected in docs/config.js.");
        });
      }
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 4500);
  }

  // Render interactive Pro Spotlight
  function initSpotlight() {
    const tabBar = document.getElementById("spot-tabs");
    const body = document.getElementById("spot-body");
    if (!tabBar || !body) return;

    function render(idx) {
      const s = SPOTLIGHTS[idx];
      tabBar.querySelectorAll(".spot-tab").forEach((b, i) => b.classList.toggle("active", i === idx));
      body.innerHTML = `
        <div>
          <span class="spot-badge">${s.badge}</span>
          <h3 class="spot-title">${s.title}</h3>
          <p class="spot-desc">${s.desc}</p>
          <ul class="spot-list">
            ${s.bullets.map(b => `<li><span class="check-ico">✓</span><span>${b}</span></li>`).join("")}
          </ul>
          <a class="btn btn-gold" href="#pricing">Unlock All Pro Tools →</a>
        </div>
        <div class="spot-mock">
          <div class="mock-bar">
            <div class="mock-dots"><i></i><i></i><i></i></div>
            <span>${s.mockTitle}</span>
          </div>
          <div class="mock-content">
            ${s.rows.map(r => `
              <div class="mock-row">
                <span>${r.left}</span>
                <span class="mock-tag ${r.green ? "green" : ""}">${r.right}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    SPOTLIGHTS.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.className = "spot-tab" + (i === 0 ? " active" : "");
      btn.textContent = s.tab;
      btn.addEventListener("click", () => render(i));
      tabBar.appendChild(btn);
    });
    render(0);
  }

  // Render 8-game library with live filter & search
  function initGames() {
    const grid = document.getElementById("games-grid");
    const search = document.getElementById("game-search");
    const pills = document.querySelectorAll(".pill[data-genre]");
    if (!grid) return;

    let activeGenre = "All";

    function render() {
      const q = (search ? search.value : "").trim().toLowerCase();
      const filtered = GAMES.filter(g => {
        if (activeGenre !== "All" && g.genre !== activeGenre) return false;
        if (!q) return true;
        const hay = (g.title + " " + g.tagline + " " + g.desc + " " + g.chips.map(c => c.text).join(" ")).toLowerCase();
        return hay.includes(q);
      });

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="games-empty" role="status" aria-live="polite">
            <p>No supported games matched <strong></strong>.</p>
            <button type="button" class="btn" id="reset-game-filters">Reset Filters</button>
          </div>
        `;
        const strong = grid.querySelector("strong");
        if (strong) strong.textContent = q ? ('"' + (search ? search.value.trim() : q) + '"') : activeGenre;
        const resetBtn = document.getElementById("reset-game-filters");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            activeGenre = "All";
            if (search) search.value = "";
            pills.forEach(x => x.classList.toggle("active", x.getAttribute("data-genre") === "All"));
            render();
          });
        }
        return;
      }

      grid.innerHTML = filtered.map(g => `
        <article class="game-card" style="--card-accent:${g.accent}">
          <div class="game-banner">
            <span class="genre-badge">${g.genre}</span>
            <span class="live-badge">● Live Verified</span>
            <img src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${g.steamId}/header.jpg"
                 alt="${g.title} cover art" loading="lazy" />
          </div>
          <div class="game-body">
            <h3 class="game-title">${g.title}</h3>
            <div class="game-sub">${g.tagline}</div>
            <p class="game-desc">${g.desc}</p>
            <div class="chips">
              ${g.chips.map(c => `<span class="chip ${c.pro ? "pro" : ""}">${c.text}</span>`).join("")}
            </div>
            ${g.guideUrl ? `<a class="game-card-cta" href="${g.guideUrl}">View ${g.title} Guide →</a>` : ""}
          </div>
        </article>
      `).join("");
    }

    pills.forEach(p => {
      p.addEventListener("click", () => {
        activeGenre = p.getAttribute("data-genre");
        pills.forEach(x => x.classList.toggle("active", x === p));
        render();
      });
    });
    if (search) search.addEventListener("input", render);
    render();
  }

  // FAQ accordion
  function initFaq() {
    document.querySelectorAll(".faq-q").forEach(btn => {
      btn.addEventListener("click", () => {
        const isOpen = btn.parentElement.classList.toggle("open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });
  }

  // Mobile navigation menu
  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("mobile-nav");
    if (!toggle || !menu) return;
    function setOpen(open) {
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    toggle.addEventListener("click", () => setOpen(menu.hidden));
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
    window.addEventListener("resize", () => { if (window.innerWidth > 920 && !menu.hidden) setOpen(false); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindConfig();
    initSpotlight();
    initGames();
    initFaq();
    initMobileNav();
  });
})();
