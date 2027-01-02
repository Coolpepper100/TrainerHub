# TrainerHub

A lightweight, portable **1.5 MB** Windows companion suite for **11 single-player and private co-op PC games**. No installer, no Electron bloat, no account login, and no 2-hour daily timer.

[![Latest Release](https://img.shields.io/github/v/release/Coolpepper100/TrainerHub?color=e6b856&label=Release)](https://github.com/Coolpepper100/TrainerHub/releases/latest)
[![VirusTotal v2.5.2](https://img.shields.io/badge/VirusTotal%20v2.5.2-59%2F60%20Clean-57cf87)](https://www.virustotal.com/gui/file/8e26c583f63488a5394a2f0cde9bdeb44fca4e4f8cc9ecc196cd7884a13e7644)
[![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11%20x64-4cc8ff)](https://github.com/Coolpepper100/TrainerHub/releases/latest)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2)](https://discord.gg/jBKutW7bax)

- **Website & Full Guides:** https://coolpepper100.github.io/TrainerHub/
- **Download Latest Build (`v2.5.2`, 1.5 MB):** https://github.com/Coolpepper100/TrainerHub/releases/latest
- **32-Second App Tour (YouTube):** https://www.youtube.com/watch?v=3MQdkeMu8Ug

> **Note on this repo:** This repository hosts the official GitHub Releases binaries and landing site (`docs/`). The app source code itself is not public right now. Every release includes a public SHA-256 hash and live VirusTotal scan link.

---

## Screenshots & In-Game Results

| Live Palworld Companion | In-Game Result (100 IV + 4 Passives) |
| :---: | :---: |
| ![Palworld Companion UI](docs/img/palworld-companion.png) | ![Palworld Lamball God Roll](docs/img/palworld-lamball.jpg) |

| Baldur's Gate 3 Gear Forge | Challenge Roulette (All 11 Games) |
| :---: | :---: |
| ![BG3 Gear Forge UI](docs/img/bg3-gear-forge.png) | ![Challenge Roulette UI](docs/img/challenge-roulette.png) |

---

## Supported Games (11 Live-Verified Companions)

| Game | Free Core Features | Pro Creative Tools | Guide |
| :--- | :--- | :--- | :--- |
| **Palworld** | Auto UE4SS (`Okaetsu/RE-UE4SS`) setup, God Mode, Stamina, Fly, Speed, 100% Capture, Instant Hatch, World Rates & Item Spawner | Live Party Pal Editor (`100/100/100` IVs + 4 Passives + Meta Presets), Kits & Teleport | [Palworld Guide](https://coolpepper100.github.io/TrainerHub/palworld-companion.html) |
| **Stardew Valley** | Auto SMAPI setup + Launch SMAPI, God Mode, Freeze Clock, Instant Catch, Magnet, 1.6 Quality Item Spawner (`Normal` to `Iridium`) | Instant Grow/Machines, Auto-Pet Animals, World Unlocks, Endgame Gear & Mine Floor Jumper | [Stardew Guide](https://coolpepper100.github.io/TrainerHub/stardew-valley-companion.html) |
| **Monster Hunter Wilds** | Auto REFramework setup, God Mode, Max Sharpness, Infinite Pouch, 100% Crit, 775 Items & 737 Jewels, Live Monster HP | Artian Forge 5-Slot Reinforcement Roll Editor & Meta Presets | [MH Wilds Guide](https://coolpepper100.github.io/TrainerHub/mh-wilds-artian-editor.html) |
| **Elden Ring (+ DLC)** | Offline & Seamless Co-op Save Editor (`.sl2` / `.co2`), Runes, 8 Stats, Scadutree & Spirit Ash Blessings, Auto-Backup + MD5 signing | Live Inventory & Kits, 6 Meta Build Presets, `.sl2` <-> `.co2` Converter, Slot Cloner & SteamID Transfer | [Elden Ring Guide](https://coolpepper100.github.io/TrainerHub/elden-ring-save-editor.html) |
| **Baldur's Gate 3** | Auto Script Extender setup, Character/Skills/Cheats, Item & Spell Spawners, Camp Buffs, Inventory Cleaner | Save-Persistent Custom Gear Forge, 6 Challenge Modes (up to `5x` HP / `1-HP` No-Hit) & 6 Act-Scaled Build Kits | [BG3 Guide](https://coolpepper100.github.io/TrainerHub/bg3-challenge-modes.html) |
| **Valheim** | Auto BepInEx bridge setup, God/Ghost/Fly, No-Cost Build, Portal Ore, Boss & Trader Pins | Live 3D Hologram Blueprint Placer, Flatten Earth & Path of Valheiman / Beyond Suites | [Valheim Guide](https://coolpepper100.github.io/TrainerHub/valheim-blueprint-tool.html) |
| **Divinity: Original Sin 2 DE** | Auto Script Extender setup, Party Stats/Gold/Source, Skill Unlocker & Inventory Cleaner | Custom Gear Forge (Life Steal, Cleave, Rune Slots) & Realistic vs God-Roll Build Sets | [DOS2 Guide](https://coolpepper100.github.io/TrainerHub/dos2-gear-forge.html) |
| **Balatro** | Auto Lovely setup (zero Steamodded required), 239-Item Catalog, Money/Hands/Ante/Speed Controls | Deck & Card Forge (Rank/Suit/Enhancement/Edition/Seal) & Viral Joker Combos | [Balatro Guide](https://coolpepper100.github.io/TrainerHub/balatro-deck-forge.html) |
| **Skyrim (LE / SE / AE)** | Live `.esm`/`.esp` Mod Scanner, Skills/Stats/Gold, Shout Unlocker & Console Bridge | Dual-Enchantment Gear Forge & 6 Tiered Build Kits | [Skyrim Guide](https://coolpepper100.github.io/TrainerHub/skyrim-mod-scanner.html) |
| **Monster Hunter Stories 2** | Auto-Find Scanner, Zenny/EXP Multipliers & Combat Value Locks | Visual `3x3` Monstie Gene Grid Editor & Encrypted Save Editor with Backups | [MHS2 Guide](https://coolpepper100.github.io/TrainerHub/mhs2-gene-editor.html) |
| **Slay the Spire 2** | `F8` In-Game Overlay, God Mode, One-Hit Kill, Infinite Energy/Stars, Free Shop, Card/Relic/Potion Spawner, Unlock All | Included in Free tier | [STS2 Guide](https://coolpepper100.github.io/TrainerHub/slay-the-spire-2-trainer.html) |

---

## Free vs. Pro

- **Free Forever (`$0`):** Unlimited core cheats, spawners, Challenge Roulette, automatic official mod loader installers, and GitHub Release auto-updates. No account required and no daily playtime cap.
- **Optional Pro (`$4.99/mo` or `$39.99` Lifetime):** Unlocks the deeper creative editors/forges across all 11 games (Pal Editor, Artian Forge, 3D Blueprints, BG3/DOS2/Skyrim Forges, Balatro Deck Forge, Stardew Perfection Suite, Elden Ring `.sl2`/`.co2` Converter & Kits) plus custom app themes on up to 3 Windows PCs.

---

## Safety, VirusTotal & SmartScreen

- **Single-player and private co-op only:** TrainerHub never targets competitive multiplayer titles and never includes anti-cheat bypasses. Official community mod loaders (`Pathoschild/SMAPI`, `Okaetsu/RE-UE4SS`, `REFramework`, `Norbyte's Script Extender`, `Lovely`, `BepInEx`) are pulled directly from their authors' official GitHub releases.
- **VirusTotal (`v2.5.2`):** **59/60 engines clean** (only SecureAge flagged; local Windows Defender reports 0 threats). [View live VirusTotal report](https://www.virustotal.com/gui/file/8e26c583f63488a5394a2f0cde9bdeb44fca4e4f8cc9ecc196cd7884a13e7644).
- **SHA-256 (`TrainerHub.exe` v2.5.2):**
  ```text
  8e26c583f63488a5394a2f0cde9bdeb44fca4e4f8cc9ecc196cd7884a13e7644
  ```
- **Windows SmartScreen:** Because `TrainerHub.exe` is an unsigned indie executable, Windows SmartScreen will show a warning on first run (`More info -> Run anyway`). Verify the SHA-256 above before running if you want to be sure it matches the official release.

---

## Links & Feedback

- **Website:** https://coolpepper100.github.io/TrainerHub/
- **Discord:** https://discord.gg/jBKutW7bax
- **YouTube:** https://www.youtube.com/@TrainerHubPC
- **Bug reports / game requests:** Open an issue in this repo or drop a note in Discord.
