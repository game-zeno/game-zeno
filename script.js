/*
 * Game Zeno catalogue replica
 * Catalogue titles and sections are transcribed from the public reference page.
 * To keep outbound destinations legitimate, each title opens an official-store search,
 * not third-party game archives or installer mirrors.
 */
const sourceGroups = {
  "PRE-INSTALLED PC GAMES (A–Z)": `
007 First Light|7 Days To Die|A Difficult Game About Climbing|A Little to the Left|A Plague's Tale - Innocence|A Plague's Tale - Requiem|Ace Combat 7 - Skies Unknown|Age of Empires|Age of Empires II|Age of Empires III|Age of Empires IV|Alan Wake|Alan Wake 2|Alien Isolation|Amnesia: The Bunker|Armored Core VI - Fires of Rubicon|Assassin's Creed|AC II|AC III|AC IV - Black Flag|Assassin's Creed Black Flag Resynced|AC - Brotherhood|AC - Mirage|AC - Odyssey|AC - Origins|AC - Revelations|AC - Rogue|AC - Shadows|AC - Syndicate|AC - Unity|AC - Valhalla|Assetto Corsa Competizione|Astroneer|Attack on Titan|Attack on Titan 2|Balatro|Baldur's Gate 3|Batman - Arkham Asylum|Batman - Arkham Knight|Battle Realms - Zen Edition|Battlefield 1|Battlefield V|Bendy and the Ink Machine|Bendy and the Dark Revival|BeamNG Drive|Bioshock|Black Myth: Wukong|Blasphemous|Blasphemous 2|Borderlands|Borderlands 2|Brothers - Remake|Bully|Burnout Paradise|Call of Duty|Call of Duty 2|COD - Advanced Warfare|COD - Black Ops|COD - Black Ops II|COD - Black Ops III|COD - Ghosts|COD - Infinite Warfare|COD - Modern Warfare|COD - Modern Warfare 2|COD - Modern Warfare 3|Call of Duty: Modern Warfare 4|COD - World at War (VPN Multiplayer)|COD - WWII|Celeste|Chrono Trigger|Cities Skylines|Cities Skylines II|Civilization V|C&C - Generals Zero Hour|C&C - Red Alert 2|C&C - Red Alert 3|C&C 3 - Tiberium Wars|Company of Heroes|Company of Heroes 2|Company of Heroes 3|Contraband Police|Counter Strike 1.6|Counter Strike - Extreme|Crash Bandicoot 4 - It's About Time|Crimson Desert|Cult of the Lamb|Cuphead|Cyberpunk 2077|Danganronpa - Trigger Happy Havoc|Dark Souls|Dark Souls 2|Dark Souls 3|Dave the Diver|Days Gone|Dead Cells|Dead Island|Dead Island 2|Dead Rising|Dead Rising 2|Dead Rising 3|Dead Rising 4|Dead Space|Dead Space 2|Dead Space 3|Deadpool|Death Stranding - Director's Cut|Death Stranding 2 - On the Beach|Deliver At All Costs|Deltarune|Detroit - Become Human|Devil May Cry 1-3|Devil May Cry 4|Devil May Cry 5|Diablo|Diablo II|Dispatch|Do Not Feed the Monkeys|Don't Starve|DOOM Eternal|Doki Doki Literature Club Plus!|DBZ - Kakarot|Dragon Ball: Sparking! ZERO|Dragon Ball: XenoVerse|Dredge|Driver San Fransisco|Dungreed|Dying Light|Dying Light 2|Dying Light - The Beast|Elden Ring|Euro Truck Simulator 2|Expedition 33|F1 2020|Fable Anniversary|Factorio|Fallout 4|Far Cry|Far Cry 2|Far Cry 3|Far Cry 4|Far Cry 5|Far Cry 6|Far Cry Primal|FIFA 23|FTF - Home Alone|FTF - Northwood Hitchhike|FTF - Carson House|FTF - Ironbark Lookout|FTF - Woodbury Getaway|FNAF|FNAF 2|FNAF 3|FNAF 4|FNAF - Sister Location|FNAF - Security Breach|FNAF - Into the Pit|FF - I-VI Remastered|FF VII Remake Integrade|FF VII Rebirth|Forager|Forza Horizon 6|Frostpunk|Gears Of War|Geometry Dash|Get to Work|Getting Over It with Bennett Foddy|Ghost of Tsushima|God of War|God of War - Ragnarok|GTA III|GTA - Vice City|GTA - San Andreas|GTA IV|GTA V|Hades|Halo - The Master Chief Collection|Happy Game|Harvest Moon - Light of Hope|Harvest Moon - One World|Harvest Moon - The Winds of Anthos|High on Life|Hitman: Blood Money|Hitman: World of Assasination|Hogwarts Legacy|Hollow Knight|Hollow Knight - Silksong|House Flipper|Horizon Forbidden West|Horizon Zero Dawn|Hotline Miami|Hotline Miami 2 - Wrong Number|InZOI|Jump Force|Kingdoms of Amalur Re-Reckoning|Kingdom Come: Deliverance II|Left 4 Dead|Left 4 Dead 2|Legionbound|LEGO City - Undercover|LEGO Marvel Super Heroes|LEGO Star Wars The Complete Saga|Lies Of P|Limbo|Little Nightmares|Little Nightmares II|Little Nightmares III|Life is Strange Remastered|Life is Strange - Before the Storm Remastered|Life is Strange - True Colors|MADDEN NFL 20|Mafia|Mafia II|Mafia III|Manhunt|Manhunt 2|MARVEL vs CAPCOM - Fighting Collection Arcade Classics|Marvel's Guardians of the Galaxy|Marvel's Spider-Man Miles Morales|Marvel's Spider-Man Remastered|Marvel's Spider-Man 2|Max Payne|Max Payne 2|Medal of Honor: Airborne|Medal of Honor (2010)|Metal Gear Rising - Revengeance|Metal Gear Solid V - The Phantom Pain|Metal Gear Solid - Snake Eater|Metaphor: ReFantazio|Microsoft Flight Simulator|Minecraft|Minecraft Dungeons|Minecraft Dungeons II|Minecraft Story Mode|Minecraft Story Mode - Season Two|Mirror's Edge|Monster Hunter Rise: Sunbreak|Mortal Kombat X|MotoGP 26|Mount and Blade Warband|Mount and Blade II - Bannerlord|Mouse: P.I For Hire|Naruto - UNS|Naruto - UNS 2|Naruto - UNS 3|Naruto - UNS 4|NBA 2K14|NBA 2K16|NBA 2K19|NBA 2K23|NBA 2K27|NFS Carbon|NFS Heat|NFS - Hot Pursuit|NFS MW 2005|NFS MW 2012|NFS ProStreet|NFS Rivals|NFS Shift|NFS Underground|NFS Underground 2|NieR Automata|NINJA GAIDEN 2 Black|NINJA GAIDEN 4|NINJA GAIDEN - Ragebound|No, I'm not a Human|Not A Hero|OMORI|One Piece Odyssey|Only Up!|Outlast|Outlast 2|Oxygen Not Included|Papers, Please|Pentiment|Portal|PRAGMATA|Prince of Persia - The Forgotten Sands|Prison Architect|Project Zomboid|Prototype|Prototype 2|Ready or Not|Red Dead Redemption 2|Red Dead Redemption|Resident Evil 0|Resident Evil|Resident Evil 2|Resident Evil 3|Resident Evil 4|Resident Evil 5|Resident Evil 6|Resident Evil 7 - Biohazard|Resident Evil Village|Resident Evil Requiem|Resident Evil - Revelations|Resident Evil Revelations 2|RimWorld|Rise of the Tomb Raider|Schedule I|Sekiro: Shadows Die Twice|Shadow of the Tomb Raider|SIFU|Silent Hill Homecoming|Silent Hill 2|Silent Hill f|Sleeping Dogs|SNK vs. Capcom: SVC Chaos|Sons of the Forest|Spec Ops: The Line|Splinter Cell - Chaos Theory|Stardew Valley|State of Decay|State of Decay 2|STElNS;GATE|Stray|Street Fighter 30th Anniversary Collection|Street Fighter V|Stronghold - Definitive Edition|Stronghold Crusader|Subnautica|Subnautica Below Zero|Suikoden I & II HD Remaster|Tales from the Borderlands|TEKKEN 8|Terraria|Tetris - Forever|The Binding of Isaac|The Evil Within|The Evil Within 2|The Elder Scrolls IV: Oblivion Remastered|The Elder Scrolls V: Skyrim Legendary Edition|The Escapists|The Forest|The House of the Dead (Remake)|The King is Watching|The Last Of Us Part 1|The Last Of Us Part II - Remastered|The Lord of the Rings - The Battle for Middle Earth|The Lord of the Rings - The Battle for Middle Earth II|The NOexistenceN of you AND me|The Precinct|The Sims - Legacy Collection|The Sims 2 - Legacy Collection|The Sims 3|The Sims 4|The Walking Dead - Definitive Edition|The Witcher 3 - Wild Hunt|The Witcher 3 Wild Hunt Remastered|This War of Mine|To the Moon|Tomb Raider|Totally Accurate Battle Simulator|Transformers - Fall of Cybertron|Transformers - War for Cybertron|Ultimate Marvel Vs. Capcom 3|Uncharted - Legacy of Thieves Collection|Undertale|Ultimate Spider-man|Unleaving|Until Then|Warcraft III|Warhammer 40k - Space Marines|Warhammer 40k - Space Marines 2|Watch Dogs|Watch Dogs 2|What Remains of Edith Finch|World War Z - Aftermath|WWE 2K25|Zombie Army - Trilogy
  `,
  "MORE PRE-INSTALLED GAMES": `
Baldi's Basics Plus|Bum Simulator|Heretic + Hexen|IDLE BOSS RUSH|Misao|NEEDY STREAMER OVERLOAD|Qliphah in Providences Shadow|Quarantine Zone The Last Check|Refuted Wind|Slay The Princess|Spider-man: Web of Shadows|Sixty Four|Supermarket Simulator
  `,
  "CLASSIC GAMES (A–Z)": `
Alchemy|Alice Greenfingers|Amazing Adventures: The Lost Tomb|Amazing Adventures 2: Around the World|Amazing Adventures 3: The Caribbean Secret|Amazing Adventures 4: The Forgotten Dynasty|Amazing Adventures 5: Riddle of the Two Knights|AstroPop Deluxe|Bejeweled Deluxe|Bejeweled 2 Deluxe|Bejeweled 3|Bejeweled Blitz|Bejeweled Twist|Bookworm Adventures Deluxe|Bookworm Adventures Volume 2|Bookworm Deluxe|Diner Dash 2 - Restaurant Rescue|Family Feud|Feeding Frenzy|Feeding Frenzy 2: Shipwreck Showdown Deluxe|Peggle Deluxe|Peggle Nights Deluxe - Expanded Edition|Peggle - World Of Warcraft Edition|Plants vs. Zombies|Zuma Deluxe|Zuma's Revenge
  `,
  "EMULATOR GAMES (A–Z)": `
Animal Crossing - New Horizons|Demon Slayer - The Hinokami Chronicles|Fight Night Champions|Kirby's Return to Dream Land|Mario Kart 8 Deluxe|Persona 3 Portable|Persona 4 Golden|Persona 5 Royal|Pokemon Legends - Arceus|Super Mario Bros. Wonder|Super Smash Bros. Ultimate|The Legend Of Zelda - Breath of the Wild
  `
};

const originalCovers = {
  "007 First Light": "images/covers/007-first-light.jpg",
  "7 Days To Die": "images/covers/7-days-to-die.png",
  "A Difficult Game About Climbing": "images/covers/a-difficult-game-about-climbing.jpg",
  "A Little to the Left": "images/covers/a-little-to-the-left.jpg",
  "A Plague's Tale - Innocence": "images/covers/a-plague-s-tale-innocence.jpg",
  "A Plague's Tale - Requiem": "images/covers/a-plague-s-tale-requiem.jpg",
  "Ace Combat 7 - Skies Unknown": "images/covers/ace-combat-7-skies-unknown.png",
  "Age of Empires": "images/covers/age-of-empires.jpg",
  "Age of Empires II": "images/covers/age-of-empires-ii.jpg",
  "Age of Empires III": "images/covers/age-of-empires-iii.jpg",
  "Age of Empires IV": "images/covers/age-of-empires-iv.jpg",
  "Alan Wake": "images/covers/alan-wake.jpg",
  "Alan Wake 2": "images/covers/alan-wake-2.jpg",
  "Alien Isolation": "images/covers/alien-isolation.jpg",
  "Amnesia: The Bunker": "images/covers/amnesia-the-bunker.jpg",
  "Armored Core VI - Fires of Rubicon": "images/covers/armored-core-vi-fires-of-rubicon.jpg",
  "Assassin's Creed": "images/covers/assassin-s-creed.jpg",
  "AC II": "images/covers/ac-ii.jpg",
  "AC III": "images/covers/ac-iii.jpg",
  "AC IV - Black Flag": "images/covers/ac-iv-black-flag.jpg",
  "Assassin's Creed Black Flag Resynced": "images/covers/assassin-s-creed-black-flag-resynced.jpg",
  "AC - Brotherhood": "images/covers/ac-brotherhood.jpg",
  "AC - Mirage": "images/covers/ac-mirage.jpg",
  "AC - Odyssey": "images/covers/ac-odyssey.jpg",
  "AC - Origins": "images/covers/ac-origins.png",
  "AC - Revelations": "images/covers/ac-revelations.jpg",
  "AC - Rogue": "images/covers/ac-rogue.jpg",
  "AC - Shadows": "images/covers/ac-shadows.jpg",
  "AC - Syndicate": "images/covers/ac-syndicate.jpg",
  "AC - Unity": "images/covers/ac-unity.jpg",
  "AC - Valhalla": "images/covers/ac-valhalla.jpg",
  "Assetto Corsa Competizione": "images/covers/assetto-corsa-competizione.jpg",
  "Astroneer": "images/covers/astroneer.jpg",
  "Attack on Titan": "images/covers/attack-on-titan.jpg",
  "Attack on Titan 2": "images/covers/attack-on-titan-2.jpg",
  "Balatro": "images/covers/balatro.jpg",
  "Baldur's Gate 3": "images/covers/baldur-s-gate-3.jpg",
  "Batman - Arkham Asylum": "images/covers/batman-arkham-asylum.jpg",
  "Batman - Arkham Knight": "images/covers/batman-arkham-knight.jpg",
  "Battle Realms - Zen Edition": "images/covers/battle-realms-zen-edition.jpg",
  "Battlefield 1": "images/covers/battlefield-1.jpg",
  "Battlefield V": "images/covers/battlefield-v.jpg",
  "Bendy and the Ink Machine": "images/covers/bendy-and-the-ink-machine.jpg",
  "Bendy and the Dark Revival": "images/covers/bendy-and-the-dark-revival.jpg",
  "BeamNG Drive": "images/covers/beamng-drive.png",
  "Bioshock": "images/covers/bioshock.jpg",
  "Black Myth: Wukong": "images/covers/black-myth-wukong.jpg",
  "Blasphemous": "images/covers/blasphemous.jpg",
  "Blasphemous 2": "images/covers/blasphemous-2.jpg",
  "Borderlands": "images/covers/borderlands.jpg",
  "Borderlands 2": "images/covers/borderlands-2.png",
  "Brothers - Remake": "images/covers/brothers-remake.jpg",
  "Bully": "images/covers/bully.jpg",
  "Burnout Paradise": "images/covers/burnout-paradise.jpg",
  "Call of Duty": "images/covers/call-of-duty.jpg",
  "Call of Duty 2": "images/covers/call-of-duty-2.jpg",
  "COD - Advanced Warfare": "images/covers/cod-advanced-warfare.jpg",
  "COD - Black Ops": "images/covers/cod-black-ops.png",
  "COD - Black Ops II": "images/covers/cod-black-ops-ii.jpg",
  "COD - Black Ops III": "images/covers/cod-black-ops-iii.jpg",
  "COD - Ghosts": "images/covers/cod-ghosts.jpg",
  "COD - Infinite Warfare": "images/covers/cod-infinite-warfare.jpg",
  "COD - Modern Warfare": "images/covers/cod-modern-warfare.jpg",
  "COD - Modern Warfare 2": "images/covers/cod-modern-warfare-2.png",
  "COD - Modern Warfare 3": "images/covers/cod-modern-warfare-3.jpg",
  "Call of Duty: Modern Warfare 4": "images/covers/call-of-duty-modern-warfare-4.jpg",
  "COD - World at War (VPN Multiplayer)": "images/covers/cod-world-at-war-vpn-multiplayer.jpg",
  "COD - WWII": "images/covers/cod-wwii.jpg",
  "Celeste": "images/covers/celeste.jpg",
  "Chrono Trigger": "images/covers/chrono-trigger.jpg",
  "Cities Skylines": "images/covers/cities-skylines.jpg",
  "Cities Skylines II": "images/covers/cities-skylines-ii.jpg",
  "Civilization V": "images/covers/civilization-v.jpg",
  "C&C - Generals Zero Hour": "images/covers/c-c-generals-zero-hour.jpg",
  "C&C - Red Alert 2": "images/covers/c-c-red-alert-2.jpg",
  "C&C - Red Alert 3": "images/covers/c-c-red-alert-3.jpg",
  "C&C 3 - Tiberium Wars": "images/covers/c-c-3-tiberium-wars.jpg",
  "Company of Heroes": "images/covers/company-of-heroes.jpg",
  "Company of Heroes 2": "images/covers/company-of-heroes-2.jpg",
  "Company of Heroes 3": "images/covers/company-of-heroes-3.jpg",
  "Contraband Police": "images/covers/contraband-police.jpg",
  "Counter Strike 1.6": "images/covers/counter-strike-1-6.jpg",
  "Counter Strike - Extreme": "images/covers/counter-strike-extreme.jpg",
  "Crash Bandicoot 4 - It's About Time": "images/covers/crash-bandicoot-4-it-s-about-time.jpg",
  "Crimson Desert": "images/covers/crimson-desert.jpg",
  "Cult of the Lamb": "images/covers/cult-of-the-lamb.jpg",
  "Cuphead": "images/covers/cuphead.jpg",
  "Cyberpunk 2077": "images/covers/cyberpunk-2077.jpg",
  "Danganronpa - Trigger Happy Havoc": "images/covers/danganronpa-trigger-happy-havoc.jpg",
  "Dark Souls": "images/covers/dark-souls.jpg",
  "Dark Souls 2": "images/covers/dark-souls-2.jpg",
  "Dark Souls 3": "images/covers/dark-souls-3.jpg",
  "Dave the Diver": "images/covers/dave-the-diver.jpg",
  "Days Gone": "images/covers/days-gone.jpg",
  "Dead Cells": "images/covers/dead-cells.jpg",
  "Dead Island": "images/covers/dead-island.jpg",
  "Dead Island 2": "images/covers/dead-island-2.jpg",
  "Dead Rising": "images/covers/dead-rising.jpg",
  "Dead Rising 2": "images/covers/dead-rising-2.jpg",
  "Dead Rising 3": "images/covers/dead-rising-3.jpg",
  "Dead Rising 4": "images/covers/dead-rising-4.jpg",
  "Dead Space": "images/covers/dead-space.jpg",
  "Dead Space 2": "images/covers/dead-space-2.jpg",
  "Dead Space 3": "images/covers/dead-space-3.jpg",
  "Deadpool": "images/covers/deadpool.jpg",
  "Death Stranding - Director's Cut": "images/covers/death-stranding-director-s-cut.jpg",
  "Death Stranding 2 - On the Beach": "images/covers/death-stranding-2-on-the-beach.jpg",
  "Deliver At All Costs": "images/covers/deliver-at-all-costs.png",
  "Deltarune": "images/covers/deltarune.jpg",
  "Detroit - Become Human": "images/covers/detroit-become-human.jpg",
  "Devil May Cry 1-3": "images/covers/devil-may-cry-1-3.jpg",
  "Devil May Cry 4": "images/covers/devil-may-cry-4.jpg",
  "Devil May Cry 5": "images/covers/devil-may-cry-5.jpg",
  "Diablo": "images/covers/diablo.jpg",
  "Diablo II": "images/covers/diablo-ii.jpg",
  "Dispatch": "images/covers/dispatch.jpg",
  "Do Not Feed the Monkeys": "images/covers/do-not-feed-the-monkeys.jpg",
  "Don't Starve": "images/covers/don-t-starve.jpg",
  "DOOM Eternal": "images/covers/doom-eternal.jpg",
  "Doki Doki Literature Club Plus!": "images/covers/doki-doki-literature-club-plus.jpg",
  "DBZ - Kakarot": "images/covers/dbz-kakarot.jpg",
  "Dragon Ball: Sparking! ZERO": "images/covers/dragon-ball-sparking-zero.jpg",
  "Dragon Ball: XenoVerse": "images/covers/dragon-ball-xenoverse.jpg",
  "Dredge": "images/covers/dredge.jpg",
  "Driver San Fransisco": "images/covers/driver-san-fransisco.jpg",
  "Dungreed": "images/covers/dungreed.jpg",
  "Dying Light": "images/covers/dying-light.jpg",
  "Dying Light 2": "images/covers/dying-light-2.jpg",
  "Dying Light - The Beast": "images/covers/dying-light-the-beast.jpg",
  "Elden Ring": "images/covers/elden-ring.jpg",
  "Euro Truck Simulator 2": "images/covers/euro-truck-simulator-2.jpg",
  "Expedition 33": "images/covers/expedition-33.jpg",
  "F1 2020": "images/covers/f1-2020.jpg",
  "Fable Anniversary": "images/covers/fable-anniversary.jpg",
  "Factorio": "images/covers/factorio.jpg",
  "Fallout 4": "images/covers/fallout-4.jpg",
  "Far Cry": "images/covers/far-cry.jpg",
  "Far Cry 2": "images/covers/far-cry-2.jpg",
  "Far Cry 3": "images/covers/far-cry-3.jpg",
  "Far Cry 4": "images/covers/far-cry-4.jpg",
  "Far Cry 5": "images/covers/far-cry-5.jpg",
  "Far Cry 6": "images/covers/far-cry-6.jpg",
  "Far Cry Primal": "images/covers/far-cry-primal.jpg",
  "FIFA 23": "images/covers/fifa-23.jpg",
  "FTF - Home Alone": "images/covers/ftf-home-alone.jpg",
  "FTF - Northwood Hitchhike": "images/covers/ftf-northwood-hitchhike.jpg",
  "FTF - Carson House": "images/covers/ftf-carson-house.jpg",
  "FTF - Ironbark Lookout": "images/covers/ftf-ironbark-lookout.png",
  "FTF - Woodbury Getaway": "images/covers/ftf-woodbury-getaway.jpg",
  "FNAF": "images/covers/fnaf.jpg",
  "FNAF 2": "images/covers/fnaf-2.jpg",
  "FNAF 3": "images/covers/fnaf-3.jpg",
  "FNAF 4": "images/covers/fnaf-4.jpg",
  "FNAF - Sister Location": "images/covers/fnaf-sister-location.jpg",
  "FNAF - Security Breach": "images/covers/fnaf-security-breach.jpg",
  "FNAF - Into the Pit": "images/covers/fnaf-into-the-pit.jpg",
  "FF - I-VI Remastered": "images/covers/ff-i-vi-remastered.jpg",
  "FF VII Remake Integrade": "images/covers/ff-vii-remake-integrade.jpg",
  "FF VII Rebirth": "images/covers/ff-vii-rebirth.png",
  "Forager": "images/covers/forager.jpg",
  "Forza Horizon 6": "images/covers/forza-horizon-6.jpg",
  "Frostpunk": "images/covers/frostpunk.jpg",
  "Gears Of War": "images/covers/gears-of-war.jpg",
  "Geometry Dash": "images/covers/geometry-dash.jpg",
  "Get to Work": "images/covers/get-to-work.jpg",
  "Getting Over It with Bennett Foddy": "images/covers/getting-over-it-with-bennett-foddy.jpg",
  "Ghost of Tsushima": "images/covers/ghost-of-tsushima.jpg",
  "God of War": "images/covers/god-of-war.jpg",
  "God of War - Ragnarok": "images/covers/god-of-war-ragnarok.jpg",
  "GTA III": "images/covers/gta-iii.jpg",
  "GTA - Vice City": "images/covers/gta-vice-city.jpg",
  "GTA - San Andreas": "images/covers/gta-san-andreas.jpg",
  "GTA IV": "images/covers/gta-iv.jpg",
  "GTA V": "images/covers/gta-v.png",
  "Hades": "images/covers/hades.jpg",
  "Halo - The Master Chief Collection": "images/covers/halo-the-master-chief-collection.png",
  "Happy Game": "images/covers/happy-game.jpg",
  "Harvest Moon - Light of Hope": "images/covers/harvest-moon-light-of-hope.jpg",
  "Harvest Moon - One World": "images/covers/harvest-moon-one-world.jpg",
  "Harvest Moon - The Winds of Anthos": "images/covers/harvest-moon-the-winds-of-anthos.jpg",
  "High on Life": "images/covers/high-on-life.jpg",
  "Hitman: Blood Money": "images/covers/hitman-blood-money.jpg",
  "Hitman: World of Assasination": "images/covers/hitman-world-of-assasination.jpg",
  "Hogwarts Legacy": "images/covers/hogwarts-legacy.jpg",
  "Hollow Knight": "images/covers/hollow-knight.jpg",
  "Hollow Knight - Silksong": "images/covers/hollow-knight-silksong.jpg",
  "House Flipper": "images/covers/house-flipper.jpg",
  "Horizon Forbidden West": "images/covers/horizon-forbidden-west.jpg",
  "Horizon Zero Dawn": "images/covers/horizon-zero-dawn.jpg",
  "Hotline Miami": "images/covers/hotline-miami.jpg",
  "Hotline Miami 2 - Wrong Number": "images/covers/hotline-miami-2-wrong-number.jpg",
  "InZOI": "images/covers/inzoi.jpg",
  "Jump Force": "images/covers/jump-force.jpg",
  "Kingdoms of Amalur Re-Reckoning": "images/covers/kingdoms-of-amalur-re-reckoning.jpg",
  "Kingdom Come: Deliverance II": "images/covers/kingdom-come-deliverance-ii.jpg",
  "Left 4 Dead": "images/covers/left-4-dead.jpg",
  "Left 4 Dead 2": "images/covers/left-4-dead-2.jpg",
  "Legionbound": "images/covers/legionbound.jpg",
  "LEGO City - Undercover": "images/covers/lego-city-undercover.jpg",
  "LEGO Marvel Super Heroes": "images/covers/lego-marvel-super-heroes.jpg",
  "LEGO Star Wars The Complete Saga": "images/covers/lego-star-wars-the-complete-saga.jpg",
  "Lies Of P": "images/covers/lies-of-p.jpg",
  "Limbo": "images/covers/limbo.jpg",
  "Little Nightmares": "images/covers/little-nightmares.jpg",
  "Little Nightmares II": "images/covers/little-nightmares-ii.jpg",
  "Little Nightmares III": "images/covers/little-nightmares-iii.jpg",
  "Life is Strange Remastered": "images/covers/life-is-strange-remastered.jpg",
  "Life is Strange - Before the Storm Remastered": "images/covers/life-is-strange-before-the-storm-remastered.jpg",
  "Life is Strange - True Colors": "images/covers/life-is-strange-true-colors.png",
  "MADDEN NFL 20": "images/covers/madden-nfl-20.jpg",
  "Mafia": "images/covers/mafia.jpg",
  "Mafia II": "images/covers/mafia-ii.jpg",
  "Mafia III": "images/covers/mafia-iii.jpg",
  "Manhunt": "images/covers/manhunt.jpg",
  "Manhunt 2": "images/covers/manhunt-2.jpg",
  "MARVEL vs CAPCOM - Fighting Collection Arcade Classics": "images/covers/marvel-vs-capcom-fighting-collection-arcade-classics.jpg",
  "Marvel's Guardians of the Galaxy": "images/covers/marvel-s-guardians-of-the-galaxy.jpg",
  "Marvel's Spider-Man Miles Morales": "images/covers/marvel-s-spider-man-miles-morales.jpg",
  "Marvel's Spider-Man Remastered": "images/covers/marvel-s-spider-man-remastered.jpg",
  "Marvel's Spider-Man 2": "images/covers/marvel-s-spider-man-2.jpg",
  "Max Payne": "images/covers/max-payne.jpg",
  "Max Payne 2": "images/covers/max-payne-2.jpg",
  "Medal of Honor: Airborne": "images/covers/medal-of-honor-airborne.jpg",
  "Medal of Honor (2010)": "images/covers/medal-of-honor-2010.jpg",
  "Metal Gear Rising - Revengeance": "images/covers/metal-gear-rising-revengeance.jpg",
  "Metal Gear Solid V - The Phantom Pain": "images/covers/metal-gear-solid-v-the-phantom-pain.jpg",
  "Metal Gear Solid - Snake Eater": "images/covers/metal-gear-solid-snake-eater.jpg",
  "Metaphor: ReFantazio": "images/covers/metaphor-refantazio.jpg",
  "Microsoft Flight Simulator": "images/covers/microsoft-flight-simulator.jpg",
  "Minecraft": "images/covers/minecraft.jpg",
  "Minecraft Dungeons": "images/covers/minecraft-dungeons.jpg",
  "Minecraft Dungeons II": "images/covers/minecraft-dungeons-ii.jpg",
  "Minecraft Story Mode": "images/covers/minecraft-story-mode.jpg",
  "Minecraft Story Mode - Season Two": "images/covers/minecraft-story-mode-season-two.jpg",
  "Mirror's Edge": "images/covers/mirror-s-edge.jpg",
  "Monster Hunter Rise: Sunbreak": "images/covers/monster-hunter-rise-sunbreak.jpg",
  "Mortal Kombat X": "images/covers/mortal-kombat-x.jpg",
  "MotoGP 26": "images/covers/motogp-26.png",
  "Mount and Blade Warband": "images/covers/mount-and-blade-warband.jpg",
  "Mount and Blade II - Bannerlord": "images/covers/mount-and-blade-ii-bannerlord.jpg",
  "Mouse: P.I For Hire": "images/covers/mouse-p-i-for-hire.jpg",
  "Naruto - UNS": "images/covers/naruto-uns.jpg",
  "Naruto - UNS 2": "images/covers/naruto-uns-2.jpg",
  "Naruto - UNS 3": "images/covers/naruto-uns-3.jpg",
  "Naruto - UNS 4": "images/covers/naruto-uns-4.jpg",
  "NBA 2K14": "images/covers/nba-2k14.jpg",
  "NBA 2K16": "images/covers/nba-2k16.jpg",
  "NBA 2K19": "images/covers/nba-2k19.jpg",
  "NBA 2K23": "images/covers/nba-2k23.jpg",
  "NBA 2K27": "images/covers/nba-2k27.jpg",
  "NFS Carbon": "images/covers/nfs-carbon.jpg",
  "NFS Heat": "images/covers/nfs-heat.png",
  "NFS - Hot Pursuit": "images/covers/nfs-hot-pursuit.jpg",
  "NFS MW 2005": "images/covers/nfs-mw-2005.jpg",
  "NFS MW 2012": "images/covers/nfs-mw-2012.png",
  "NFS ProStreet": "images/covers/nfs-prostreet.png",
  "NFS Rivals": "images/covers/nfs-rivals.jpg",
  "NFS Shift": "images/covers/nfs-shift.png",
  "NFS Underground": "images/covers/nfs-underground.jpg",
  "NFS Underground 2": "images/covers/nfs-underground-2.jpg",
  "NieR Automata": "images/covers/nier-automata.jpg",
  "NINJA GAIDEN 2 Black": "images/covers/ninja-gaiden-2-black.jpg",
  "NINJA GAIDEN 4": "images/covers/ninja-gaiden-4.jpg",
  "NINJA GAIDEN - Ragebound": "images/covers/ninja-gaiden-ragebound.png",
  "No, I'm not a Human": "images/covers/no-i-m-not-a-human.jpg",
  "Not A Hero": "images/covers/not-a-hero.jpg",
  "OMORI": "images/covers/omori.jpg",
  "One Piece Odyssey": "images/covers/one-piece-odyssey.jpg",
  "Only Up!": "images/covers/only-up.jpg",
  "Outlast": "images/covers/outlast.jpg",
  "Outlast 2": "images/covers/outlast-2.jpg",
  "Oxygen Not Included": "images/covers/oxygen-not-included.png",
  "Papers, Please": "images/covers/papers-please.jpg",
  "Pentiment": "images/covers/pentiment.jpg",
  "Portal": "images/covers/portal.jpg",
  "PRAGMATA": "images/covers/pragmata.jpg",
  "Prince of Persia - The Forgotten Sands": "images/covers/prince-of-persia-the-forgotten-sands.jpg",
  "Prison Architect": "images/covers/prison-architect.jpg",
  "Project Zomboid": "images/covers/project-zomboid.jpg",
  "Prototype": "images/covers/prototype.png",
  "Prototype 2": "images/covers/prototype-2.jpg",
  "Ready or Not": "images/covers/ready-or-not.jpg",
  "Red Dead Redemption 2": "images/covers/red-dead-redemption-2.jpg",
  "Red Dead Redemption": "images/covers/red-dead-redemption.jpg",
  "Resident Evil 0": "images/covers/resident-evil-0.jpg",
  "Resident Evil": "images/covers/resident-evil.jpg",
  "Resident Evil 2": "images/covers/resident-evil-2.jpg",
  "Resident Evil 3": "images/covers/resident-evil-3.jpg",
  "Resident Evil 4": "images/covers/resident-evil-4.jpg",
  "Resident Evil 5": "images/covers/resident-evil-5.jpg",
  "Resident Evil 6": "images/covers/resident-evil-6.jpg",
  "Resident Evil 7 - Biohazard": "images/covers/resident-evil-7-biohazard.jpg",
  "Resident Evil Village": "images/covers/resident-evil-village.jpg",
  "Resident Evil Requiem": "images/covers/resident-evil-requiem.jpg",
  "Resident Evil - Revelations": "images/covers/resident-evil-revelations.jpg",
  "Resident Evil Revelations 2": "images/covers/resident-evil-revelations-2.jpg",
  "RimWorld": "images/covers/rimworld.jpg",
  "Rise of the Tomb Raider": "images/covers/rise-of-the-tomb-raider.jpg",
  "Schedule I": "images/covers/schedule-i.jpg",
  "Sekiro: Shadows Die Twice": "images/covers/sekiro-shadows-die-twice.jpg",
  "Shadow of the Tomb Raider": "images/covers/shadow-of-the-tomb-raider.jpg",
  "SIFU": "images/covers/sifu.jpg",
  "Silent Hill Homecoming": "images/covers/silent-hill-homecoming.jpg",
  "Silent Hill 2": "images/covers/silent-hill-2.jpg",
  "Silent Hill f": "images/covers/silent-hill-f.jpg",
  "Sleeping Dogs": "images/covers/sleeping-dogs.jpg",
  "SNK vs. Capcom: SVC Chaos": "images/covers/snk-vs-capcom-svc-chaos.jpg",
  "Sons of the Forest": "images/covers/sons-of-the-forest.jpg",
  "Spec Ops: The Line": "images/covers/spec-ops-the-line.jpg",
  "Splinter Cell - Chaos Theory": "images/covers/splinter-cell-chaos-theory.jpg",
  "Stardew Valley": "images/covers/stardew-valley.jpg",
  "State of Decay": "images/covers/state-of-decay.jpg",
  "State of Decay 2": "images/covers/state-of-decay-2.jpg",
  "STElNS;GATE": "images/covers/stelns-gate.jpg",
  "Stray": "images/covers/stray.jpg",
  "Street Fighter 30th Anniversary Collection": "images/covers/street-fighter-30th-anniversary-collection.jpg",
  "Street Fighter V": "images/covers/street-fighter-v.jpg",
  "Stronghold - Definitive Edition": "images/covers/stronghold-definitive-edition.jpg",
  "Stronghold Crusader": "images/covers/stronghold-crusader.jpg",
  "Subnautica": "images/covers/subnautica.jpg",
  "Subnautica Below Zero": "images/covers/subnautica-below-zero.jpg",
  "Suikoden I & II HD Remaster": "images/covers/suikoden-i-ii-hd-remaster.jpg",
  "Tales from the Borderlands": "images/covers/tales-from-the-borderlands.jpg",
  "TEKKEN 8": "images/covers/tekken-8.jpg",
  "Terraria": "images/covers/terraria.jpg",
  "Tetris - Forever": "images/covers/tetris-forever.jpg",
  "The Binding of Isaac": "images/covers/the-binding-of-isaac.jpg",
  "The Evil Within": "images/covers/the-evil-within.jpg",
  "The Evil Within 2": "images/covers/the-evil-within-2.jpg",
  "The Elder Scrolls IV: Oblivion Remastered": "images/covers/the-elder-scrolls-iv-oblivion-remastered.png",
  "The Elder Scrolls V: Skyrim Legendary Edition": "images/covers/the-elder-scrolls-v-skyrim-legendary-edition.png",
  "The Escapists": "images/covers/the-escapists.jpg",
  "The Forest": "images/covers/the-forest.jpg",
  "The House of the Dead (Remake)": "images/covers/the-house-of-the-dead-remake.png",
  "The King is Watching": "images/covers/the-king-is-watching.jpg",
  "The Last Of Us Part 1": "images/covers/the-last-of-us-part-1.jpg",
  "The Last Of Us Part II - Remastered": "images/covers/the-last-of-us-part-ii-remastered.jpg",
  "The Lord of the Rings - The Battle for Middle Earth": "images/covers/the-lord-of-the-rings-the-battle-for-middle-earth.jpg",
  "The Lord of the Rings - The Battle for Middle Earth II": "images/covers/the-lord-of-the-rings-the-battle-for-middle-earth-ii.jpg",
  "The NOexistenceN of you AND me": "images/covers/the-noexistencen-of-you-and-me.jpg",
  "The Precinct": "images/covers/the-precinct.jpg",
  "The Sims - Legacy Collection": "images/covers/the-sims-legacy-collection.jpg",
  "The Sims 2 - Legacy Collection": "images/covers/the-sims-2-legacy-collection.jpg",
  "The Sims 3": "images/covers/the-sims-3.jpg",
  "The Sims 4": "images/covers/the-sims-4.jpg",
  "The Walking Dead - Definitive Edition": "images/covers/the-walking-dead-definitive-edition.jpg",
  "The Witcher 3 - Wild Hunt": "images/covers/the-witcher-3-wild-hunt.jpg",
  "The Witcher 3 Wild Hunt Remastered": "images/covers/the-witcher-3-wild-hunt-remastered.png",
  "This War of Mine": "images/covers/this-war-of-mine.jpg",
  "To the Moon": "images/covers/to-the-moon.jpg",
  "Tomb Raider": "images/covers/tomb-raider.jpg",
  "Totally Accurate Battle Simulator": "images/covers/totally-accurate-battle-simulator.jpg",
  "Transformers - Fall of Cybertron": "images/covers/transformers-fall-of-cybertron.jpg",
  "Transformers - War for Cybertron": "images/covers/transformers-war-for-cybertron.png",
  "Ultimate Marvel Vs. Capcom 3": "images/covers/ultimate-marvel-vs-capcom-3.jpg",
  "Uncharted - Legacy of Thieves Collection": "images/covers/uncharted-legacy-of-thieves-collection.jpg",
  "Undertale": "images/covers/undertale.jpg",
  "Ultimate Spider-man": "images/covers/ultimate-spider-man.jpg",
  "Unleaving": "images/covers/unleaving.jpg",
  "Until Then": "images/covers/until-then.jpg",
  "Warcraft III": "images/covers/warcraft-iii.jpg",
  "Warhammer 40k - Space Marines": "images/covers/warhammer-40k-space-marines.jpg",
  "Warhammer 40k - Space Marines 2": "images/covers/warhammer-40k-space-marines-2.jpg",
  "Watch Dogs": "images/covers/watch-dogs.jpg",
  "Watch Dogs 2": "images/covers/watch-dogs-2.jpg",
  "What Remains of Edith Finch": "images/covers/what-remains-of-edith-finch.jpg",
  "World War Z - Aftermath": "images/covers/world-war-z-aftermath.jpg",
  "WWE 2K25": "images/covers/wwe-2k25.jpg",
  "Zombie Army - Trilogy": "images/covers/zombie-army-trilogy.jpg",
  "Baldi's Basics Plus": "images/covers/baldi-s-basics-plus.jpg",
  "Bum Simulator": "images/covers/bum-simulator.jpg",
  "Heretic + Hexen": "images/covers/heretic-hexen.jpg",
  "IDLE BOSS RUSH": "images/covers/idle-boss-rush.jpg",
  "Misao": "images/covers/misao.jpg",
  "NEEDY STREAMER OVERLOAD": "images/covers/needy-streamer-overload.jpg",
  "Qliphah in Providences Shadow": "images/covers/qliphah-in-providences-shadow.jpg",
  "Quarantine Zone The Last Check": "images/covers/quarantine-zone-the-last-check.jpg",
  "Refuted Wind": "images/covers/refuted-wind.jpg",
  "Slay The Princess": "images/covers/slay-the-princess.jpg",
  "Spider-man: Web of Shadows": "images/covers/spider-man-web-of-shadows.jpg",
  "Sixty Four": "images/covers/sixty-four.jpg",
  "Supermarket Simulator": "images/covers/supermarket-simulator.jpg",
  "Alchemy": "images/covers/alchemy.jpg",
  "Alice Greenfingers": "images/covers/alice-greenfingers.jpg",
  "Amazing Adventures: The Lost Tomb": "images/covers/amazing-adventures-the-lost-tomb.jpg",
  "Amazing Adventures 2: Around the World": "images/covers/amazing-adventures-2-around-the-world.jpg",
  "Amazing Adventures 3: The Caribbean Secret": "images/covers/amazing-adventures-3-the-caribbean-secret.png",
  "Amazing Adventures 4: The Forgotten Dynasty": "images/covers/amazing-adventures-4-the-forgotten-dynasty.png",
  "Amazing Adventures 5: Riddle of the Two Knights": "images/covers/amazing-adventures-5-riddle-of-the-two-knights.png",
  "AstroPop Deluxe": "images/covers/astropop-deluxe.png",
  "Bejeweled Deluxe": "images/covers/bejeweled-deluxe.jpg",
  "Bejeweled 2 Deluxe": "images/covers/bejeweled-2-deluxe.jpg",
  "Bejeweled 3": "images/covers/bejeweled-3.jpg",
  "Bejeweled Blitz": "images/covers/bejeweled-blitz.png",
  "Bejeweled Twist": "images/covers/bejeweled-twist.png",
  "Bookworm Adventures Deluxe": "images/covers/bookworm-adventures-deluxe.jpg",
  "Bookworm Adventures Volume 2": "images/covers/bookworm-adventures-volume-2.jpg",
  "Bookworm Deluxe": "images/covers/bookworm-deluxe.jpg",
  "Diner Dash 2 - Restaurant Rescue": "images/covers/diner-dash-2-restaurant-rescue.jpg",
  "Family Feud": "images/covers/family-feud.jpg",
  "Feeding Frenzy": "images/covers/feeding-frenzy.jpg",
  "Feeding Frenzy 2: Shipwreck Showdown Deluxe": "images/covers/feeding-frenzy-2-shipwreck-showdown-deluxe.jpg",
  "Peggle Deluxe": "images/covers/peggle-deluxe.jpg",
  "Peggle Nights Deluxe - Expanded Edition": "images/covers/peggle-nights-deluxe-expanded-edition.jpg",
  "Peggle - World Of Warcraft Edition": "images/covers/peggle-world-of-warcraft-edition.png",
  "Plants vs. Zombies": "images/covers/plants-vs-zombies.jpg",
  "Zuma Deluxe": "images/covers/zuma-deluxe.jpg",
  "Zuma's Revenge": "images/covers/zuma-s-revenge.jpg",
  "Animal Crossing - New Horizons": "images/covers/animal-crossing-new-horizons.jpg",
  "Demon Slayer - The Hinokami Chronicles": "images/covers/demon-slayer-the-hinokami-chronicles.jpg",
  "Fight Night Champions": "images/covers/fight-night-champions.jpg",
  "Kirby's Return to Dream Land": "images/covers/kirby-s-return-to-dream-land.png",
  "Mario Kart 8 Deluxe": "images/covers/mario-kart-8-deluxe.png",
  "Persona 3 Portable": "images/covers/persona-3-portable.jpg",
  "Persona 4 Golden": "images/covers/persona-4-golden.jpg",
  "Persona 5 Royal": "images/covers/persona-5-royal.jpg",
  "Pokemon Legends - Arceus": "images/covers/pokemon-legends-arceus.jpg",
  "Super Mario Bros. Wonder": "images/covers/super-mario-bros-wonder.jpg",
  "Super Smash Bros. Ultimate": "images/covers/super-smash-bros-ultimate.jpg",
  "The Legend Of Zelda - Breath of the Wild": "images/covers/the-legend-of-zelda-breath-of-the-wild.jpg"
};

const featuredTitles = [
  'Call of Duty: Modern Warfare 4',
  'Prison Architect',
  'Qliphah in Providences Shadow',
  'Quarantine Zone The Last Check',
  'Slay The Princess',
  'Spider-man: Web of Shadows'
];
const groupNames = Object.keys(sourceGroups);
const tabNames = ['ALL GAMES', ...groupNames];
const parseGroup = (group) => sourceGroups[group].split('|').map(s => s.trim()).filter(Boolean);
let games = groupNames.flatMap(group => parseGroup(group).map((title, sourceIndex) => ({ baseTitle: title, title, group, sourceIndex, cover: originalCovers[title] || '', customRedirect: undefined, glyph: title.replace(/^The /i,'')[0] || 'G' })));
const allTitles = new Set(games.map(game => game.title));

const redirectLists = {
  "PRE-INSTALLED PC GAMES (A–Z)": [
    "https://filekeeper.net/mkfe42uo543w/007_First_Light.rar",
    "https://www.mediafire.com/file/3q3206c9prnm3av/7-Days-To-Die.rar/file",
    "https://www.mediafire.com/file/n2q6lvhdrdzg34g/A-Difficult-Game-About-Climbing.zip/file",
    "https://www.mediafire.com/file/vuhoazbm0dv4551/A-Little-to-the-Left.rar/file",
    "https://datanodes.to/ph65s1kg0kzb/A-Plague-Tale-Innocence.rar",
    "https://datanodes.to/bpigc2fwsm6v/A-Plague-Tale-Requiem.rar",
    "https://datanodes.to/k67noeadvlh2/ACE-COMBAT-7-SKIES-UNKNOWN.rar",
    "https://www.mediafire.com/file/d0ayn400othqbd1/Age-of-Empires-Definitive-Edition.rar/file",
    "https://datanodes.to/yo35u835zs6t/Age-of-Empires-II-Definitive-Edition.rar",
    "https://datanodes.to/kzsbt6tocytn/Age-of-Empires-III-Definitive-Edition.rar",
    "https://datanodes.to/6nyxky4rwone/Age-of-Empires-IV-SteamRIP.com.rar",
    "https://datanodes.to/c4f77pbsdfxt/Alan-Wake-Remastered.rar",
    "https://datanodes.to/njba4e0o87rp/Alan-Wake-2.rar",
    "https://www.mediafire.com/file/d3iw2xxhfnd4r9i/Alien-Isolation.rar/file",
    "https://www.mediafire.com/file/uhj3heg4y5w5uvu/Amnesia-The-Bunker.rar/file",
    "https://datanodes.to/ll3y4ud6chrd/ARMORED-CORE-VI-FIRES-OF-RUBICON.rar",
    "https://www.mediafire.com/file/mrm0yfk3xf3gokw/Assassins-Creed.rar/file",
    "https://www.mediafire.com/file/5ndwb16712tzm1o/Assassin-Creed-2.rar/file",
    "https://www.mediafire.com/file/g57mkrcbr8l23pa/Assassins-Creed-3.rar/file",
    "https://www.mediafire.com/file/wv6spxo0y52euzj/Assassins-Creed-4-Black-Flag.rar/file",
    "https://filekeeper.net/aerktgajd6ev/Assassins-Creed-Black-Flag-Resynced.rar",
    "https://www.mediafire.com/file/1cho3e043wf1x5r/Assassins-Creed-Brotherhood.rar/file",
    "https://datanodes.to/elqd3t1vgqqm/Assassins-Creed-Mirage.rar",
    "https://datanodes.to/4ovy1or5faxq/Assassin-Creed-Odyssey.rar",
    "https://datanodes.to/c9g7rpp4rxej/Assassins-Creed-Origin.rar",
    "https://www.mediafire.com/file/a89ouyix7refj9x/Assassins-Creed-Revelations.rar/file",
    "https://www.mediafire.com/file/etibiggrjp9mvti/Assassins-Creed-Rogue.rar/file",
    "https://filekeeper.net/hu6kqpgeg6zm/Assassins-Creed-Shadows.rar",
    "https://datanodes.to/8lkneqhf7nu1/Assassins-Creed-Syndicate-Gold-Edition.rar",
    "https://datanodes.to/86jrhudbfkp6/Assassins-Creed-Unity.rar",
    "https://datanodes.to/hsc09soyr3rf/Assassins-Creed-Valhalla.rar",
    "https://www.mediafire.com/file/jvbug2bgywvlyzs/Assetto-Corsa-Competizione.rar/file",
    "https://www.mediafire.com/file/9l4n3tw3c6ke1z7/Astroneer.rar/file",
    "https://www.mediafire.com/file/cin10v88hacot0r/Attack-on-Titan-Wings-of-Freedom.rar/file",
    "https://datanodes.to/busbg4xisfrr/Attack-on-Titan-2-Final-Battle.rar",
    "https://www.mediafire.com/file/96c65hnen0l03av/Balatro.rar/file",
    "https://datanodes.to/evyv5r508o4e/Baldurs-Gate-3.rar",
    "https://www.mediafire.com/file/o5nfbp6vigqauh8/Batman-Arkham-Asylum-GOTY.rar/file",
    "https://datanodes.to/5zoxo8wy096f/Batman-Arkham-Knight.rar",
    "https://www.mediafire.com/file/h4plk8cwzz1mfjq/Battle-Realms-Zen-Edition.zip/file",
    "https://datanodes.to/l50q667pgxbi/Battlefield-1.rar",
    "https://datanodes.to/7rtbr0cpxp7p/Battlefield-V.rar",
    "https://www.mediafire.com/file/1k9rt7feaduiz5o/Bendy-and-the-Ink-Machine.rar/file",
    "https://www.mediafire.com/file/19yxcb1kjoxnqip/Bendy-and-the-Dark-Revival.rar/file",
    "https://filekeeper.net/rm3qvu0uq244/BeamNG-drive.rar",
    "https://www.mediafire.com/file/w4q6qmdb5tt7828/Bioshock.rar/file",
    "https://filekeeper.net/9hetu5ggpumv/Black-Myth-Wukong.rar",
    "https://www.mediafire.com/file/8zrax87bh0a5eiw/Blasphemous.rar/file",
    "https://www.mediafire.com/file/b0pmnrlm6brrkhi/Blasphemous-2.rar/file",
    "https://datanodes.to/db7w3rek6qmf/Borderlands-Game-of-the-Year-Enhanced.rar",
    "https://datanodes.to/8994bplzch0a/Borderlands-2-Remastered.rar",
    "https://www.mediafire.com/file/rb70ztrkqh14qfv/Brothers-A-Tale-of-Two-Sons-Remake.rar/file",
    "https://www.mediafire.com/file/svb6269zuc46aac/BuIIy.7z/file",
    "https://www.mediafire.com/file/e9b2qzl9zsg4hjo/Burnout-Paradise.rar/file",
    "https://www.mediafire.com/file/gakx1z2hbrwsdej/Call-of-Duty.rar/file",
    "https://www.mediafire.com/file/56snpjdc2o762or/Call-of-Duty-2.rar/file",
    "https://datanodes.to/vtz20ehdnnbv/Call-of-Duty-Advanced-Warfare.rar",
    "https://www.mediafire.com/file/at4j4j9in1e0o5m/Call-of-Duty-Black-Ops.rar/file",
    "https://datanodes.to/7nhc4bicdq8t/Call-of-Duty-Black-Ops-2.rar",
    "https://datanodes.to/cdkmzl4hn1l1/Call-of-Duty-Black-Ops-3.rar",
    "https://datanodes.to/qdv26cujzrc5/Call-of-Duty-Ghosts-.rar",
    "https://datanodes.to/nfjwdeevhzz2/Call-of-Duty-Infinite-Warfare.rar",
    "https://www.mediafire.com/file/egmw7tevoxulamm/Call-of-Duty-4-Modern-Warfare.rar/file",
    "https://www.mediafire.com/file/l5dstp7klvbujsf/Call-of-Duty-Modern-Warfare-2.rar/file",
    "https://www.mediafire.com/file/n1fl9lwu25yasrg/Call-of-Duty-Modern-Warfare-3.rar/file",
    "https://filekeeper.net/119p7v7vohzj/Call-of-Duty-Modern-Warfare-4.rar",
    "https://www.mediafire.com/file/cjfalif7qj2y24s/Call-of-Duty-World-at-War.rar/file",
    "https://datanodes.to/x471ek60oi7b/Call-of-Duty-WWII-Multiplayer-_-Zombies-_-Bots.rar",
    "https://www.mediafire.com/file/k6ttbawkpi1nkng/Celeste.7z/file",
    "https://www.mediafire.com/file/hm39lsik4l1yg3u/Chrono-Trigger.rar/file",
    "https://www.mediafire.com/file/86by4mhfmnnnz2u/Cities-Skylines-Hotels-and-Retreats.7z/file",
    "https://filekeeper.net/faik4fra4h4s/Cities-Skylines-II.rar",
    "https://www.mediafire.com/file/1mfd5o1ndla1epk/Sid-Meiers-Civilization-V.rar/file",
    "https://www.mediafire.com/file/uazk6swh36t0rio/C%26C-Generals.rar/file",
    "https://www.mediafire.com/file/ohnzo77qf3n4xlv/C%2526C-Red-Alert-2.rar/file",
    "https://www.mediafire.com/file/nlx50m54ao1in1e/C-C-Red-Alert-3.rar/file",
    "https://www.mediafire.com/file/p7diow4op0gsa91/C%2526C-3-Tiberium-Wars%252BKane%2527s-Wrath.rar/file",
    "https://www.mediafire.com/file/gs8t5n8l6n3mwg3/Company-Of-Heroes-Complete-Edition.rar/file",
    "https://datanodes.to/ugewt0m6cemm/Company-of-Heroes-2-Master-Collection.rar",
    "https://datanodes.to/12aocw3e2ool/Company-of-Heroes-3.zip",
    "https://www.mediafire.com/file/h1ejiyq4xaw3ay1/Contraband-Police.rar/file",
    "https://www.mediafire.com/file/mea9l4cv1fkgvtz/Counter-Strike-1.6.rar/file",
    "https://www.mediafire.com/file/y1fituhvq6v7p1j/CS-eXtreme.7z/file",
    "https://datanodes.to/8k3rbnl1lcgb/Crash-Bandicoot-4-Its-About-Time.rar",
    "https://filekeeper.net/p8nximqdotpn/Crimson-Desert.rar",
    "https://www.mediafire.com/file/t7xjv4bezdn6ejp/Cult-of-the-Lamb.rar/file",
    "https://www.mediafire.com/file/d0px47xxm0muq98/Cuphead.rar/file",
    "https://datanodes.to/98pb9hb7g2y5/Cbpunk-2ksvenseven-SteamRIP.com.rar",
    "https://www.mediafire.com/file/lu2qclopy4l5msc/Danganronpa-THH.rar/file",
    "https://www.mediafire.com/file/wm4k712u77lnx5f/Dark-Souls-Remastered.rar/file",
    "https://datanodes.to/83ahqseo6z5u/Dark-Souls-II-Scholar-of-the-First-Sin.rar",
    "https://datanodes.to/5sk6e4dd665n/Dark-Souls-III.rar",
    "https://www.mediafire.com/file/gl1m7ibyz7f2aga/DAVE-THE-DIVER.rar/file",
    "https://datanodes.to/zqkxgmvs683v/Days-Gone.rar",
    "https://www.mediafire.com/file/w6ga3m4ou687ejz/Dead-Cells.rar/file",
    "https://www.mediafire.com/file/az6oqipuvbhb2e8/Dead-Island-Definitive-Collection.rar/file",
    "https://datanodes.to/y4hdn42r5o4v/Dead-Island-2.rar",
    "https://www.mediafire.com/file/ca7to71x8lr90og/Dead-Rising.rar/file",
    "https://www.mediafire.com/file/hoi17wh6xem2mwv/Dead-Rising-2.rar/file",
    "https://datanodes.to/4ttkjqr4dcoz/Dead-Rising-3.rar",
    "https://datanodes.to/2biipvqs41dz/Dead.Rising.4.rar",
    "https://www.mediafire.com/file/1hb56zca5qhw6fq/Dead-Space.rar/file",
    "https://www.mediafire.com/file/sr5mpnjk5sgnu55/Dead-Space-2.rar/file",
    "https://www.mediafire.com/file/nelwhcbal5l8nws/Dead-Space-3.rar/file",
    "https://www.mediafire.com/file/bb5nmevyl4dpkz1/Deadpool.rar/file",
    "https://datanodes.to/bd98pwgbskxr/Death-Stranding.rar",
    "https://datanodes.to/d5ubpyf4tpw2/DEATH-STRANDING-2-ON-THE-BEACH.rar",
    "https://www.mediafire.com/file/bco9tnyg1ycxrdh/Deliver-At-All-Costs.rar/file",
    "https://www.mediafire.com/file/cv5wfz69dmuh63y/Deltarune.rar/file",
    "https://datanodes.to/4oarkswez8ha/Detroit-Become-Human.rar",
    "https://www.mediafire.com/file/lm82pieu9sm35c5/Devil-May-Cry-HD-Collection.7z/file",
    "https://filekeeper.net/45wpwtmmqxyf/Devil-May-Cry-4-Special-Edition.rar",
    "https://datanodes.to/sg8n4qbqtlod/Devil-May-Cry-5-Repack-Games.rar",
    "https://www.mediafire.com/file/xsc5e2i4gs8azbh/Diablo.rar/file",
    "https://www.mediafire.com/file/7iwhk1vl3p3l6ml/Diablo-II.rar/file",
    "https://www.mediafire.com/file/zg94dexg8z4wiaq/Dispatch.rar/file",
    "https://www.mediafire.com/file/jsjcmx9105wyp1c/Do-Not-Feed-the-Monkeys.rar/file",
    "https://www.mediafire.com/file/7tk577o580i58fi/Don%27t-Starve.rar/file",
    "https://datanodes.to/vun6p2nbg2q6/DOOM-Eternal.rar",
    "https://www.mediafire.com/file/p9btmse823v9fnf/Doki-Doki-Literature-Club-Plus.rar/file",
    "https://datanodes.to/j29cti6oipw1/Dragon-Ball-Z-Kakarot.rar",
    "https://filekeeper.net/foso88sdfp58/DRAGON-BALL-Sparking-ZERO.rar",
    "https://www.mediafire.com/file/0vq9o57exuisy3m/Dragon-Ball-XenoVerse.rar/file",
    "https://www.mediafire.com/file/p3lb9y3ix8n8j26/DREDGE.rar/file",
    "https://www.mediafire.com/file/xumhosa7pqblfmf/Driver-San-Francisco.rar/file",
    "https://www.mediafire.com/file/9llbwsvj1b5z0o6/Dungreed.rar/file",
    "https://datanodes.to/23kbs9vzllh9/Dying-Light-The-Following.rar",
    "https://datanodes.to/vceu3r30pbon/Dying-Light-2-SteamRIP.com.rar",
    "https://datanodes.to/omosgcc9mg4h/Dying-Light-The-Beast.rar",
    "https://datanodes.to/ybq15k840ory/ELDEN-RING.rar",
    "https://datanodes.to/eklemajzvfdy/Euro-Truck-Simulator-2.rar",
    "https://datanodes.to/0jqj2rq10620/Clair-Obscur-Expedition-33.rar",
    "https://datanodes.to/91yi9ykhjunr/F1-2020.rar",
    "https://www.mediafire.com/file/kgps8fx7pwt33bk/FabIe-Anniversary.7z/file",
    "https://www.mediafire.com/file/hwdvdejyixu7cn3/Factorio.rar/file",
    "https://datanodes.to/ljwap9n2z3yz/Fallout-4.rar",
    "https://www.mediafire.com/file/opnb6okgz0pehy7/Far-Cry.zip/file",
    "https://www.mediafire.com/file/xqeygrco26pdd45/Far-Cry-2-Fortunes-Edition.zip/file",
    "https://www.mediafire.com/file/7ycbt33pww5ric3/Far-Cry-3.rar/file",
    "https://datanodes.to/uawetyg1lkhc/Far-Cry-4.rar",
    "https://datanodes.to/wd1cdarjjwyb/Far-Cry-5-Gold-Edition.rar",
    "https://datanodes.to/i5gt5glezeox/Far-Cry-6-Ultimate-Edition.rar",
    "https://www.mediafire.com/file/cyuy4owm4z0awxy/Far-Cry-Primal.rar/file",
    "https://datanodes.to/cy4ebbl24qs8/FIFA-23-Ultimate-Edition.rar",
    "https://www.mediafire.com/file/slkit7ws19qf4y8/Fears-to-Fathom-Home-Alone.zip/file",
    "https://www.mediafire.com/file/xpwqbawuxyoioen/Fears-to-Fathom-Norwood-Hitchhike.rar/file",
    "https://www.mediafire.com/file/msbikuid0d6rvtd/Fears-to-Fathom-Carson-House.rar/file",
    "https://www.mediafire.com/file/rlcbfhukv37ptod/Fears-to-Fathom-Ironbark-Lookout.rar/file",
    "https://www.mediafire.com/file/wi51x9tq7a4gfio/Fears-to-Fathom-Woodbury-Getaway.rar/file",
    "https://www.mediafire.com/file/h3gzsrh1soedpl2/Five-Nights-at-Freddys.rar/file",
    "https://www.mediafire.com/file/qka1ebefvm8xs9d/Five-Nights-at-Freddys-2.rar/file",
    "https://www.mediafire.com/file/du8brelckcksmqa/Five-Nights-at-Freddys-3.rar/file",
    "https://www.mediafire.com/file/xuobel7doohtby3/Five-Nights-at-Freddys-4.rar/file",
    "https://www.mediafire.com/file/fu4179afnp0p081/Five-Nights-at-Freddys-Sister-Location.rar/file",
    "https://datanodes.to/14rmnjer213r/Five-Nights-at-Freddys-Security-Breach.rar",
    "https://www.mediafire.com/file/nr4l7jiiqixmj23/Five-Nights-At-Freddys-Into-The-Pit.rar/file",
    "https://www.mediafire.com/file/dmncr1wk86hfr5a/Final-Fantasy-I-VI-Bundle-Pixel-Remaster.rar/file",
    "https://datanodes.to/ol207ih5jukc/Final-Fantasy-Vii-Remake-Intergrade.rar",
    "https://datanodes.to/y7k9k9f3i5qy/FINAL-FANTASY-VII-REBIRTH.rar",
    "https://www.mediafire.com/file/q5ddyqwmmewnpvg/Forager.rar/file",
    "https://filekeeper.net/9ji9i0kpfwgn/Forza-Horizon-6.zip",
    "https://www.mediafire.com/file/kgus2lmuvoe1fg9/Frostpunk.rar/file",
    "https://www.mediafire.com/file/folpcq9lhxs2wn8/Gears-Of-War.rar/file",
    "https://www.mediafire.com/file/o058a9697x410iw/Geometry-Dash.rar/file",
    "https://www.mediafire.com/file/y4sgn8qgdmt3e6y/Get-To-Work.rar/file",
    "https://www.mediafire.com/file/bk2nawqwgd1fy0z/Getting-Over-It-with-Bennett-Foddy.rar/file",
    "https://filekeeper.net/lp3fyl1z2ltq/Ghost-of-Tsushima-Directors-Cut.zip",
    "https://datanodes.to/i5rt60chb1v3/God-of-War.rar",
    "https://datanodes.to/lqie5ze8yfqy/God-of-War-Ragnarok.rar",
    "https://www.mediafire.com/file/76d8vv7rax7aq8x/GTA-III.zip/file",
    "https://www.mediafire.com/file/abphkyqpzb5nrqc/GTA-Vice-City.zip/file",
    "https://www.mediafire.com/file/azasvrjdu7yxa6x/GTA-San-Andreas.rar/file",
    "https://www.mediafire.com/file/fcvyxq8wpeoo95c/GTA-IV.rar/file",
    "https://datanodes.to/eeydzbjft414/Grand-Theft-Auto-V.rar",
    "https://www.mediafire.com/file/ys5fxrtk7p784f1/Hades.zip/file",
    "https://datanodes.to/sv020gy43d4u/Halo-The-Master-Chief-Collection.rar",
    "https://www.mediafire.com/file/003fk8fy9gz5gv7/Happy-Game.rar/file",
    "https://www.mediafire.com/file/1swjwt3dsx2a80l/Harvest-Moon-Light-of-Hope.zip/file",
    "https://www.mediafire.com/file/b5beshp9xbhepmi/Harvest-Moon-One-World.rar/file",
    "https://www.mediafire.com/file/n6ma9oum2zaay9x/Harvest-Moon-The-Winds-of-Anthos.rar/file",
    "https://datanodes.to/bybp577s7sdi/High-On-Life.rar",
    "https://www.mediafire.com/file/mpbhr7ayo53d0tv/Hitman-Blood-Money.rar/file",
    "https://datanodes.to/mz186oq0pn9y/Hitman-World-of-Assassination.rar",
    "https://filekeeper.net/fbro7817ehfx/Hogwart-Legacy-Deluxe-Edition.rar",
    "https://www.mediafire.com/file/6ogm3iq19xxfjvl/Hollow-Knight.rar/file",
    "https://www.mediafire.com/file/s0ukw79agagdywh/Hollow-Knight-Silksong.rar/file",
    "https://www.mediafire.com/file/od6xnm82y5vqjgj/House-Flipper.rar/file",
    "https://datanodes.to/1ngxzokzx2e4/Horizon-Forbidden-West-Complete-Edition.rar",
    "https://datanodes.to/qn3s6fr7v417/Horizon-Zero-Dawn.rar",
    "https://www.mediafire.com/file/0b9b8tovwqrxjly/Hotline-Miami.rar/file",
    "https://www.mediafire.com/file/cqh8twg6zlotec6/Hotline-Miami-2-Wrong-Number.rar/file",
    "https://datanodes.to/z7bwtrw91782/InZOI.rar",
    "https://filekeeper.net/84wr8f8v7pci/Jump-FORCE.rar",
    "https://datanodes.to/wlak6sbqsi6y/Kingdoms-of-Amalur-Re-Reckoning.rar",
    "https://datanodes.to/v1t1sr7e7tw1/Kingdom-Come-Deliverance-2.rar",
    "https://www.mediafire.com/file/lp7jag0th5c980p/Left-4-Dead.rar/file",
    "https://www.mediafire.com/file/nl05byxf6aiyqqj/Left-4-Dead-2.rar/file",
    "https://www.mediafire.com/file/4j12wy8dcm71vpx/Legionbound.rar/file",
    "https://www.mediafire.com/file/z2vbsa3a9ur1k53/LEGO-City-Undercover.rar/file",
    "https://www.mediafire.com/file/ttwgibmb3jqhpbp/LEGO-Marvel-Super-Heroes.7z/file",
    "https://datanodes.to/ptajyhpnrz13/LEGO-Star-Wars-The-Complete-Saga.rar",
    "https://datanodes.to/yzlrbjx8bo2o/Lies-of-P-Overture.rar",
    "https://www.mediafire.com/file/yuzerrjmjiel9g4/LIMBO.rar/file",
    "https://www.mediafire.com/file/773978k2oq5vj5e/Little-Nightmares-Secrets-of-The-Maw.rar/file",
    "https://www.mediafire.com/file/xlpo3l75e7a8sri/Little-Nightmares-II.rar/file",
    "https://www.mediafire.com/file/e84l4dqwm8zrnc3/Little-Nightmares-III.rar/file",
    "https://www.mediafire.com/file/8f8lldkqgxfnf88/Life-is-Strange-Remastered.rar/file",
    "https://www.mediafire.com/file/7i1qpm4i9cmdvwd/Life-is-Strange-Before-the-Storm-Remastered.rar/file",
    "https://datanodes.to/wt8pbdi9bbjq/Life-is-Strange-True-Colors.rar",
    "https://datanodes.to/qnvl8y5kwggm/Madden-NFL-20.rar",
    "https://datanodes.to/fxvopzu9olkh/Mafia-Definitive-Edition.rar",
    "https://datanodes.to/dje8y6v7bg4k/Mafia-2-DE.rar",
    "https://datanodes.to/ro4jzg5nahyb/Mafia-3-DE.rar",
    "https://www.mediafire.com/file/59rjy0z2a6l6p37/Manhunt.rar/file",
    "https://www.mediafire.com/file/vvz8k8q1er4a0pp/Manhunt-2.rar/file",
    "https://www.mediafire.com/file/8mfez63mjesntgh/MARVEL-vs-CAPCOM-Fighting-Collection-AC.rar/file",
    "https://datanodes.to/c4b7c5613gb2/Marvels-Guardians-of-the-Galaxy.rar",
    "https://filekeeper.net/vtsqwhpti7mt/Marvel-Spider-Man-Miles-Morales.rar",
    "https://datanodes.to/zhl6v62x1y31/Marvels-Spider-Man-Remastered.rar",
    "https://filekeeper.net/rn52hx6dtg8h/Marvels-Spider-Man-2.rar",
    "https://www.mediafire.com/file/tkkl8baz83v1u9n/Max-Payne.rar/file",
    "https://www.mediafire.com/file/62bj2r4lwgfzl62/Max-Payne-2.rar/file",
    "https://www.mediafire.com/file/83ywjguodqijbah/Medal-of-Honor-Airborne.rar/file",
    "https://www.mediafire.com/file/0ej8xchuvliciax/Medal-Of-Honor.rar/file",
    "https://datanodes.to/bjy6lxo2zrci/Metal-Gear-Rising-Revengeance.rar",
    "https://datanodes.to/6bvbr7arq5sq/Metal-Gear-Solid-V-The-Phantom-Pain.rar",
    "https://datanodes.to/en3jgudojc4k/Metal-Gear-Solid-Delta-Snake-Eater.rar",
    "https://datanodes.to/tzvlpb67y07g/METAPHOR.REFANTAZIO.rar",
    "https://datanodes.to/4b8kpzr0pyw5/Microsoft-Flight-Simulator.rar",
    "https://www.mediafire.com/file/0dosuo6cp2aiae2/Minecraft-Java-Edition.rar/file",
    "https://www.mediafire.com/file/k987259py1guevy/Minecraft-Dungeons.rar/file",
    "https://www.mediafire.com/file/havecg12zyca4r7/Minecraft-Dungeons-II.rar/file",
    "https://www.mediafire.com/file/sbmt33a686sreqk/Minecraft-Story-Mode-Season-One.rar/file",
    "https://www.mediafire.com/file/w84m4y8n0r1b1dt/Minecraft-Story-Mode-Season-Two.rar/file",
    "https://www.mediafire.com/file/8n7klk41dvb6co6/Mirrors-Edge.rar/file",
    "https://datanodes.to/vo50ev8azp1x/Monster-Hunter-Rise.rar",
    "https://datanodes.to/y8jxta5r4ghq/Mortal-Kombat-X.rar",
    "https://gofile.io/d/vm4akZ",
    "https://www.mediafire.com/file/ccll2weakwfian6/Mount-and-Blade-Warband.rar/file",
    "https://datanodes.to/sip8g0i6of3b/Mount-Blade-II-Bannerlord.rar",
    "https://www.mediafire.com/file/yahkip2gtel2gj3/MOUSE-PI-For-Hire.rar/file",
    "https://www.mediafire.com/file/z2ziw5sw8hr0ddz/Naruto-Ultimate-Ninja-Storm.rar/file",
    "https://www.mediafire.com/file/yutw4ujwpb0phy1/Naruto-Shippuden-Ultimate-Ninja-Storm-2.rar/file",
    "https://datanodes.to/ddg2in74jwjk/Naruto-shippuden-Ultimate-Ninja-storm-3-Full-Burst.rar",
    "https://datanodes.to/nxo1euoqzyah/NARUTO-SHIPPUDEN-Ultimate-Ninja-STORM-4.rar",
    "https://www.mediafire.com/file/us601toe05p6zev/NBA-2K14.rar/file",
    "https://datanodes.to/z1kxk49jvzab/NBA-2K16.rar",
    "https://datanodes.to/77jm2iu4bfdr/NBA-2K19.rar",
    "https://datanodes.to/stedlovk6niw/NBA-2K23.rar",
    "https://datanodes.to/b6pp6xphl32h/NBA-2K27.rar",
    "https://www.mediafire.com/file/2n6nnyw0upx232e/Need-for-Speed-Carbon.zip/file",
    "https://datanodes.to/anfhcmt6gdi0/Need-for-Speed-Heat.rar",
    "https://www.mediafire.com/file/mepoak9y24uqqnm/Need-for-Speed-Hot-Pursuit.rar/file",
    "https://www.mediafire.com/file/o6559joyzn5p1qf/Need-for-Speed-Most-Wanted-2005.zip/file",
    "https://www.mediafire.com/file/uhrq411tohur54z/Need-for-Speed-Most-Wanted-Limited-Edition-2012.rar/file",
    "https://www.mediafire.com/file/0zbtwztktcve19i/Need-For-Speed-ProStreet.rar/file",
    "https://www.mediafire.com/file/inmyxn32g148q0i/Need-for-Speed-Rivals.rar/file",
    "https://www.mediafire.com/file/t2kqxttalfok7ke/Need-for-Speed-Shift.rar/file",
    "https://www.mediafire.com/file/v0mja8b5oo8r0yt/Need-for-Speed-Underground.rar/file",
    "https://www.mediafire.com/file/r31tto6bzluwed9/Need-for-Speed-Underground-2.rar/file",
    "https://www.mediafire.com/file/333zkr5867qmrsy/NieR-Automata.rar/file",
    "https://datanodes.to/lhmwj2evgb8d/NINJA-GAIDEN-2-Black.rar",
    "https://datanodes.to/rn1v7r6uo5oh/NINJA-GAIDEN-4.rar",
    "https://www.mediafire.com/file/h4wuopo2x38u38d/NINJA-GAIDEN-Ragebound.rar/file",
    "https://www.mediafire.com/file/x17cn3z525mfdjx/No-Im-not-a-Human.rar/file",
    "https://www.mediafire.com/file/hc1yq3flte2bmu6/Not-A-Hero.rar/file",
    "https://www.mediafire.com/file/w67onqu7u8t4xqo/OMORI.rar/file",
    "https://datanodes.to/yn331baajvxa/ONE-PIECE-ODYSSEY.rar",
    "https://www.mediafire.com/file/ripvkmx5jezysov/Only-Up.rar/file",
    "https://www.mediafire.com/file/ql967ldcwc0wa2m/Outlast.rar/file",
    "https://datanodes.to/ptl91lpdirz9/Outlast-2.rar",
    "https://www.mediafire.com/file/tiwqr1z3v0su0wq/Oxygen-Not-Included.rar/file",
    "https://www.mediafire.com/file/2b1qf9lgtmyusos/Papers-Please.rar/file",
    "https://www.mediafire.com/file/yuhtcfw8v0xj4ub/Pentiment.rar/file",
    "https://www.mediafire.com/file/2gp99rk0x0w05oq/Portal.rar/file",
    "https://filekeeper.net/0tr33afazspc/PRAGMATA.rar",
    "https://www.mediafire.com/file/59axjbgxc2y9als/Prince-of-Persia-TFS.rar/file",
    "https://www.mediafire.com/file/fdc7q9v9l6dqemz/Prison-Architect.rar/file",
    "https://www.mediafire.com/file/owqtykirkhijr01/Project-Zomboid.rar/file",
    "https://www.mediafire.com/file/04w3l8pc03az9ak/Prototype.rar/file",
    "https://www.mediafire.com/file/jhfou8gbamxysgx/Prototype-2.rar/file",
    "https://filekeeper.net/sl7dhgzi64eb/Ready-Or-Not.rar",
    "https://datanodes.to/zq37gl81g35i/Red-Dead-Redemption-2.rar",
    "https://www.mediafire.com/file/q8hcpujm0h6efs0/Red-Dead-Redemption.rar/file",
    "https://www.mediafire.com/file/e7xd0pk50hornv9/Resident-Evil-0.rar/file",
    "https://www.mediafire.com/file/4mwzioyj7ps5emm/Resident-Evil-HD-Remaster.rar/file",
    "https://datanodes.to/c3s8xt14wm3t/Resident-Evil-2-SteamRIP.com.rar",
    "https://datanodes.to/usy2roi9g0uo/Resident-Evil-3-Ramke.rar",
    "https://filekeeper.net/iiiuuf29o70f/Resident-Evil-4-Remake.zip",
    "https://www.mediafire.com/file/yiwfqe0yska5dul/Resident-Evil-5-Gold-Edition.zip/file",
    "https://www.mediafire.com/file/dfp89tg65i4iw9h/Resident-Evil-6.rar/file",
    "https://datanodes.to/5b164sqc8e2v/Resident-Evil-7",
    "https://datanodes.to/kk3pn7dijh5m/Resident-Evil-Village.rar",
    "https://datanodes.to/qm27t9fh96da/Resident-Evil-Requiem.zip",
    "https://www.mediafire.com/file/2ftqjut063jjgp9/Resident-Evil-Revelations.rar/file",
    "https://www.mediafire.com/file/d1lk6f5ath63bvf/Resident-Evil-Revelations-2.rar/file",
    "https://www.mediafire.com/file/re3uvkqgaokql88/Rimworld.rar/file",
    "https://datanodes.to/zos9v2m5q74a/Rise-of-the-Tomb-Raider-SteamRIP.com.rar",
    "https://www.mediafire.com/file/0dyptmmbpu4k05d/Schedule%2BI.7z/file",
    "https://www.mediafire.com/file/ebhqi217lqv95kb/Sekiro-Shadows-Die-Twice.rar/file",
    "https://datanodes.to/8krgzv5e8dfp/Shadow-of-the-Tomb-Raider.rar",
    "https://buzzheavier.com/fx56v77o7kqx",
    "https://www.mediafire.com/file/muy1jo3647ayybp/Silent-Hill-Homecoming.rar/file",
    "https://datanodes.to/8og8g65l9tvv/Silent-Hill-2-Remake.rar",
    "https://datanodes.to/sey82xjpcorz/SILENT-HILL-f.rar",
    "https://www.mediafire.com/file/vesgajoacra73ox/Sleeping-Dogs-Definitive-Edition.rar/file",
    "https://www.mediafire.com/file/n9o3u90rrpix97x/SNK-vs-Capcom-SVC-Chaos.rar/file",
    "https://datanodes.to/peznrvhajx0k/Sons-Of-The-Forest.rar",
    "https://www.mediafire.com/file/92cyw84e3c715iq/Spec-Ops-The-Line.rar/file",
    "https://www.mediafire.com/file/e502gonuhbbqiyc/Tom-Clancys-Splinter-Cell-Chaos-Theory.rar/file",
    "https://www.mediafire.com/file/mla196g6dce76jr/Stardew-Valley.rar/file",
    "https://www.mediafire.com/file/xjztiye6lo3v4bv/State%2Bof%2BDecay%2BYear-One.7z/file",
    "https://datanodes.to/ltizz4bnztao/State-of-Decay-2-Juggernaut-Edition.rar",
    "https://www.mediafire.com/file/g9vk35lrn8d2r9t/STElNS%3BGATE.7z/file",
    "https://www.mediafire.com/file/m74q7ymzcm5io8x/Stray.rar/file",
    "https://www.mediafire.com/file/ptq6v90bzugbtld/Street-Fighter-30th-AC.rar/file",
    "https://datanodes.to/cbn0t0plg8s0/Street-Fighter-V.rar",
    "https://www.mediafire.com/file/k16nbfjcln2wc9r/Stronghold-Definitive-Edition.rar/file",
    "https://www.mediafire.com/file/apzmw678vp1uo6m/Stronghold-Crusader-DE.rar/file",
    "https://www.mediafire.com/file/7lyqvi0jgj4kkh0/Subnautica.rar/file",
    "https://www.mediafire.com/file/qurulfk3swmaajn/Subnautica-Below-Zero.rar/file",
    "https://www.mediafire.com/file/5adsj0b5pylf0tm/Suikoden-I-and-II-HD-Remaster.7z/file",
    "https://www.mediafire.com/file/72jir2u7so5adg6/Tales.from.the.Borderlands.rar/file",
    "https://filekeeper.net/7bqr60pdek9b/TEKKEN-8.rar",
    "https://www.mediafire.com/file/hl81c90596o26gr/Terraria.rar/file",
    "https://www.mediafire.com/file/zu02hm39o7l5ufa/Tetris-Forever.rar/file",
    "https://www.mediafire.com/file/650ngyafpzevo9d/The-Binding-of-Isaac.rar/file",
    "https://datanodes.to/46911utdo23f/The-Evil-Within.rar",
    "https://datanodes.to/zve552sm8hho/The-Evil-Within-2.rar",
    "https://datanodes.to/zfij2b8o6tg7/The-Elder-Scrolls-IV-Oblivion-Remastered.rar",
    "https://www.mediafire.com/file/f7j3qb7y3fbgpur/The-Elders-Scrolls-V-Skyrim-Legendary-Edition.rar/file",
    "https://www.mediafire.com/file/drpo7ia7n2almlo/The-Escapists.rar/file",
    "https://www.mediafire.com/file/0dsj741675y0zkg/The-Forest.rar/file",
    "https://www.mediafire.com/file/rs6k7qkmed2ff2i/The-House-Of-The-Dead-Remake.rar/file",
    "https://www.mediafire.com/file/50qnzgkf3uwlrtj/The-King-is-Watching.rar/file",
    "https://datanodes.to/6xt7wdj5a43i/The-Last-Of-Us-Part-1",
    "https://datanodes.to/94doisq6y6j2/The-Last-of-Us-Part-II-Remastered.rar",
    "https://www.mediafire.com/file/lcc1rqvmv8uw1ja/The-Lord-of-the-Rings-The-Battle-for-Middle-Earth.rar/file",
    "https://www.mediafire.com/file/65pogv3qj2mhh4w/The-Lord-of-the-Rings-The-Battle-for-Middle-Earth-II.rar/file",
    "https://www.mediafire.com/file/xt67gbvkk196j1r/The.NOexistenceN.of.you.AND.me.rar/file",
    "https://www.mediafire.com/file/q870adkh8ry6kb8/The-Precinct.rar/file",
    "https://www.mediafire.com/file/rs9t7h8577340os/The-Sims-Legacy-Collection.rar/file",
    "https://www.mediafire.com/file/r9rj7g6flpbemji/The-Sims-2-Legacy-Collection.rar/file",
    "https://datanodes.to/75muxe78tus7/The-Sims-3.rar",
    "https://datanodes.to/bmeksrs5h7ff/The-Sims-4.rar",
    "https://datanodes.to/ymel8kavq6wm/The-Walking-Dead-The-Telltale-Definitive-Series.rar",
    "https://datanodes.to/zjl0ykorgxcu/The-Witcher-3-Wild-Hunt.zip",
    "https://datanodes.to/el8y8dswrnyr/The-Witcher-3-Wild-Hunt-Remastered.rar",
    "https://www.mediafire.com/file/7mvc6hinq1e2il6/This-War-of-Mine.rar/file",
    "https://www.mediafire.com/file/8yrzh2vj5shihlj/To-the-Moon.rar/file",
    "https://datanodes.to/q5q2szv3kxfe/Tomb-Raider-GOTY.rar",
    "https://www.mediafire.com/file/0jdbkfrl5dbhedi/Totally-Accurate-Battle-Simulator.7z/file",
    "https://www.mediafire.com/file/zkhjkpdbzrltwkb/Transformers-Fall-of-Cybertron.rar/file",
    "https://www.mediafire.com/file/jlr3buut3e4o7fa/Transformers-War-for-Cybertron.rar/file",
    "https://www.mediafire.com/file/c9nsj9abnjldni6/Ultimate-Marvel-vs-Capcom-3.rar/file",
    "https://datanodes.to/ywsn8o2y9ep3/Uncharted-Legacy-of-Thieves-Collection.rar",
    "https://www.mediafire.com/file/ei8keldxshtlb2l/Undertale.rar/file",
    "https://www.mediafire.com/file/6h6y11k29xh7u0z/Ultimate-Spider-Man.rar/file",
    "https://www.mediafire.com/file/b81j4jk7oxaaecn/Unleaving.rar/file",
    "https://www.mediafire.com/file/jicswajsd0l5sfc/Until-Then.rar/file",
    "https://www.mediafire.com/file/s7gegxj8wmfdu1d/WarCraft-III-Complete-Edition.rar/file",
    "https://www.mediafire.com/file/uw7vq1h821rpxv5/Warhammer-40000-Space-Marine.rar/file",
    "https://datanodes.to/djvfyz7um8f4/Warhammer-40000-Space-Marine-2.rar",
    "https://www.mediafire.com/file/w5v67hn63cw9bfy/Watch-Dogs.rar/file",
    "https://datanodes.to/gu86375e2tas/Watch-Dogs-2.rar",
    "https://www.mediafire.com/file/o3rvgf96f4zrxtd/What-Remains-of-Edith-Finch.rar/file",
    "https://datanodes.to/9mg1yx6905u0/World-War-Z-Aftermath.rar",
    "https://datanodes.to/skwus4tuu33r/WWE-2K25.rar",
    "https://www.mediafire.com/file/30qpxvafy12cuhy/Zombie-Army-Trilogy.rar/file"
  ],
  "MORE PRE-INSTALLED GAMES": [
    "https://www.mediafire.com/file/hclknejjce4qrp7/Baldis-Basics-Plus.rar/file",
    "https://www.mediafire.com/file/b0n2waz0uiezo37/Bum-Simulator.rar/file",
    "https://www.mediafire.com/file/4l5fy2jl4yrri30/Heretic-Hexen.rar/file",
    "https://www.mediafire.com/file/eka3ijg97u4fo1j/IDLE-BOSS-RUSH.rar/file",
    "https://www.mediafire.com/file/dceeh9462xibobh/Misao.rar/file",
    "https://www.mediafire.com/file/ob1qn8bjq0k218d/NEEDY-STREAMER-OVERLOAD.rar/file",
    "https://www.mediafire.com/file/x26p5a1znn2u29b/Qliphah-in-Providences-Shadow.rar/file",
    "https://www.mediafire.com/file/4f3v75y9v2rgys4/Quarantine-Zone-TLC.rar/file",
    "https://www.mediafire.com/file/3uq5ruu75u7kap4/Refuted-Wind.rar/file",
    "https://www.mediafire.com/file/6usvp0n34fu9fsp/Slay-The-Princess.rar/file",
    "https://www.mediafire.com/file/f0yxlylzicp0691/Spider-man-Web-of-Shadows.rar/file",
    "https://www.mediafire.com/file/dwy0cwmk2fht6yr/Sixty-Four.rar/file",
    "https://www.mediafire.com/file/3v4vegazqbscogc/Supermarket-Simulator.rar/file"
  ],
  "CLASSIC GAMES (A–Z)": [
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQCHx3QFyxaHTaa8P2ZdHGFFAQUmKSX1fxxdRPMIV7vQU1g?e=KIPeJg",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQCXVAl769mNSIPsopiynxjxAZ9_Y4GfAmgc7QMVAcDSBCo?e=PnOL4t",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQCSy10RPnyITZMBzXqkCbz2Afftg7iiLhNYXWte0-k8HPA?e=AgDsQC",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQDdOvWMuckzQbciD_l7qjYVAfCAYUm28o1U2BtkITVJcQw?e=fcRmGI",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQDdOvWMuckzQbciD_l7qjYVAfCAYUm28o1U2BtkITVJcQw?e=fcRmGI",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQBOGlBRZ5DgTLuKMYg9OBQGAcXq6EgD-0hd9VKZGBgBjes?e=SARTZ2",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQCo44RA1hlGQLbJr4u8obcwAXQuCaPR3gCFACq56xdm4FU?e=US6f3Z",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQCw5LVrQHcfT6-o6zNCSk7KAaEs3SNmVgnwElpqQv8AmSo?e=DbnZ6K",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQCeYaBjWSGTSaDrI_vDPi3OAXnkE-5lUWnCS31jncwIWGo?e=zqveZU",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQAuC9c2_YLURrcWsudik0LcAR1p-Vyl57B_UieEkd7gQqQ?e=HqI56f",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQBQUEfQ_z_gRYsLs-W50N10AXIfZaS2A79gP8N-iiA6_oQ?e=6QBnNN",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQC95o3OQFAMIID0zAAAAAAAAQ8huQ4MKwkp1H_OinklFEs?e=wmUmFT",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQDKe3_raWcBT6cYq4keHka6AYQUsE5i4zX6noiQ70ruCyE?e=8F7YiO",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQCQBUIgEdZ7TI0kGZC6zmJrAVakPtSZVq_VReLsWWP0lBc?e=GyVHWG",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQA83p27P2DoQqGHZxPKuErPARvhqx6SExLb3Ct0_5QmdRw?e=kCuWFH",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQC95o3OQFAMIID0zAAAAAAAAQ8huQ4MKwkp1H_OinklFEs?e=wmUmFT",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQAPUoVIb0y4QKVENS-tY8MmAQVZ3Ns7ydoqziDlXkYnYDk?e=OW5Dfi",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQD8zmPyBTkmSa4fzDcwK5ciAerngzvYF54YWFqqr4S2eW8?e=GCrZyu",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQC95o3OQFAMIID0yQAAAAAAAd0WxRiY0FDkWEdN1ri9pwI?e=w8wDG6",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQAVCanUL1nySKMchq8oLMQWAaie6DYqZtBLf5SG7FCLEJ4?e=ChnggF",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQDx649NXanbTZK8pbijA7GMAQ3Dj3_DDTb9xNc6ArThgnY?e=cLDLSJ",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQBcoLSbXKMfS4xq7fFwII6EATB49y0os6uOGwEbQbbGQ00?e=7T11Iv",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQD5zqdHRfWMT5ZIEB4NcagFAYroPy8xDlV7hnlDXjx0fZc?e=MicsnI",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQC95o3OQFAMIID0ywAAAAAAAZoYBkDl7JrUTaNYDK8A8Tg?e=1IrwyB",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQC95o3OQFAMIID0yAAAAAAAAf7B5wZ_eoD3bFpF8X0a_bI?e=4yAR1s",
    "https://1drv.ms/u/c/f40c5040ce8de6bd/IQC95o3OQFAMIID0zQAAAAAAARPhE2YJqWzBoBzuk0gnWeM?e=UMCdEH"
  ],
  "EMULATOR GAMES (A–Z)": [
    "https://www.mediafire.com/file/4jq3s53k1rmvz67/Animal-Crossing-New-Horizons.rar/file",
    "https://www.mediafire.com/file/jf6vjvd923ej2y5/Demon-Slayer-Kimetsu-no-Yaiba.rar/file",
    "https://www.mediafire.com/file/ux2ml1lu6w0c92y/Fight-Night-Champion.rar/file",
    "https://www.mediafire.com/file/iqtpwsbqhufjy7o/Kirby%2527s-Return-to-Dream-Land_Deluxe.rar/file",
    "https://www.mediafire.com/file/yth57ecewrlyamf/Mario-Kart-8-Deluxe.rar/file",
    "https://www.mediafire.com/file/2nkclhnt2gkjlkm/Persona-3-Portable.rar/file",
    "https://www.mediafire.com/file/dvmv63hfo6wnowm/Persona-4-Golden.rar/file",
    "https://www.mediafire.com/file/vnfji3w6m5ulkf2/Persona-5-Royal.rar/file",
    "https://www.mediafire.com/file/gxdnhkwm46ftczo/Pokemon-Legends-Arceus.rar/file",
    "https://www.mediafire.com/file/kz9nbxuttuvurm2/Super-Smash-Bros.-Ultimate.rar/file",
    "https://www.mediafire.com/file/kz9nbxuttuvurm2/Super-Smash-Bros.-Ultimate.rar/file",
    "https://www.mediafire.com/file/twmjuj1ghuwtwz0/The-Legend-of-Zelda-Breath-of-the-Wild.rar/file"
  ]
};

let featured = [];
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const alphabetFilter = document.getElementById('alphabetFilter');
const catalogueTabs = document.getElementById('catalogueTabs');
const catalogueGrid = document.getElementById('catalogueGrid');
const newGamesGrid = document.getElementById('newGamesGrid');
const gameSearch = document.getElementById('gameSearch');
const gameSort = document.getElementById('gameSort');
const gameCount = document.getElementById('gameCount');
const emptyState = document.getElementById('emptyState');
let activeLetter = 'ALL';
let activeGroup = groupNames[0];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

/*
 * The source page's outbound buttons lead to external game archive hosts.
 * This version keeps the same one-click outbound behavior, but routes visitors
 * to a store search for the named title instead of reproducing archive mirrors.
 */
function officialDestination(game) {
  if (game.customRedirect !== undefined) return game.customRedirect;
  return redirectLists[game.group]?.[game.sourceIndex] || null;
}
function openLinkAttrs(game) {
  const href = officialDestination(game);
  if (!href) return 'href="#" aria-disabled="true"';
  return `href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-label="Open original Game Zeno link for ${escapeHtml(game.title)}"`;
}
function renderTabs() {
  catalogueTabs.innerHTML = tabNames.map(group => {
    const count = group === 'ALL GAMES' ? games.length : games.filter(game => game.group === group).length;
    return `<button class="category-button ${activeGroup === group ? 'active' : ''}" data-group="${escapeHtml(group)}" aria-pressed="${activeGroup === group}">${escapeHtml(group)} <span>${count}</span></button>`;
  }).join('');
}
function getVisibleGames() {
  const query = gameSearch.value.trim().toLowerCase();
  return games.filter(game => {
    const groupMatch = activeGroup === 'ALL GAMES' || game.group === activeGroup;
    const letterMatch = activeLetter === 'ALL' || game.title.toUpperCase().startsWith(activeLetter);
    const queryMatch = !query || game.title.toLowerCase().includes(query);
    return groupMatch && letterMatch && queryMatch;
  }).sort((a, b) => gameSort.value === 'za'
    ? b.title.localeCompare(a.title)
    : a.title.localeCompare(b.title));
}
function coverImageMarkup(title, className, width = 480) {
  const game = games.find(item => item.title === title || item.baseTitle === title);
  const source = game ? game.cover : (originalCovers[title] || '');
  if (!source) return '';
  return `<img class="${escapeHtml(className)}" src="${escapeHtml(source)}" alt="${escapeHtml(title)} cover" loading="lazy" decoding="async">`;
}

function gameCard(game, index) {
  const colours = ['#526f4c', '#7c5c43', '#4e6871', '#7a4e50', '#65734b', '#655a83', '#8a6c3e'];
  const initial = game.cover
    ? '<span class="catalogue-initial image-thumb" style="--initial-bg:' + colours[index % colours.length] + '">' + coverImageMarkup(game.title, 'catalogue-cover', 140) + '<span>' + escapeHtml(game.glyph) + '</span></span>'
    : '<span class="catalogue-initial" style="--initial-bg:' + colours[index % colours.length] + '">' + escapeHtml(game.glyph) + '</span>';
  return '<a class="catalogue-card" ' + openLinkAttrs(game) + '>' + initial +
    '<span class="catalogue-game-text"><strong title="' + escapeHtml(game.title) + '">' + escapeHtml(game.title) + '</strong><small>' + escapeHtml(game.group.replace(' (A–Z)','').toUpperCase()) + '</small></span>' +
    '<span class="catalogue-open" aria-hidden="true">↗</span></a>';
}
function renderAlphabet() {
  const available = new Set(games.filter(game => activeGroup === 'ALL GAMES' || game.group === activeGroup).map(game => game.title[0].toUpperCase()));
  alphabetFilter.innerHTML = `<button class="letter-button ${activeLetter === 'ALL' ? 'active' : ''}" data-letter="ALL">ALL</button>` +
    alphabet.map(letter => `<button class="letter-button ${activeLetter === letter ? 'active' : ''}" data-letter="${letter}" ${available.has(letter) ? '' : 'disabled'}>${letter}</button>`).join('');
}
function renderCatalogue() {
  const result = getVisibleGames();
  gameCount.textContent = String(result.length).padStart(2, '0');
  catalogueGrid.innerHTML = result.map(gameCard).join('');
  emptyState.hidden = result.length !== 0;
  catalogueGrid.hidden = result.length === 0;
  renderTabs();
  renderAlphabet();
}
function renderNewGames() {
  newGamesGrid.innerHTML = featured.map((game, index) => {
    const image = coverImageMarkup(game.title, 'poster-image', 640);
    const gradients = ['linear-gradient(135deg,#9b4641,#28343a)','linear-gradient(135deg,#597f6d,#24353b)','linear-gradient(135deg,#7561a0,#262b3c)','linear-gradient(135deg,#a06d42,#2e3432)','linear-gradient(135deg,#6c598e,#272d3e)','linear-gradient(135deg,#4c7582,#26383c)'];
    return '<a class="new-game-card" ' + openLinkAttrs(game) + '>' +
      '<div class="game-poster" style="--poster:' + gradients[index] + '">' + image +
      '<div class="poster-orb"></div><div class="poster-glyph">' + escapeHtml(game.glyph) + '</div>' +
      '<span class="poster-label">GAME ZENO / NEWLY ADDED</span><strong class="poster-title">' + escapeHtml(game.title.toUpperCase()) + '</strong></div>' +
      '<div class="new-card-info"><div><small>PC GAME / ' + escapeHtml(game.group.replace(' (A–Z)','').toUpperCase()) + '</small><strong>' + escapeHtml(game.title) + '</strong></div><span class="round-arrow" aria-hidden="true">↗</span></div></a>';
  }).join('');
}
catalogueTabs.addEventListener('click', event => {
  const button = event.target.closest('[data-group]');
  if (!button) return;
  activeGroup = button.dataset.group;
  activeLetter = 'ALL';
  renderCatalogue();
});
alphabetFilter.addEventListener('click', event => {
  const button = event.target.closest('[data-letter]');
  if (!button || button.disabled) return;
  activeLetter = button.dataset.letter;
  renderCatalogue();
});
gameSearch.addEventListener('input', renderCatalogue);
gameSort.addEventListener('change', renderCatalogue);
document.getElementById('clearFilters').addEventListener('click', () => {
  activeLetter = 'ALL';
  activeGroup = groupNames[0];
  gameSearch.value = '';
  gameSort.value = 'az';
  renderCatalogue();
});
document.getElementById('menuToggle').addEventListener('click', () => {
  const button = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');
  const open = nav.classList.toggle('open');
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.getElementById('primaryNav').addEventListener('click', event => {
  if (event.target.closest('a')) {
    document.getElementById('primaryNav').classList.remove('open');
    document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
  }
});
const themeToggle = document.getElementById('themeToggle');
function applyTheme(theme, persist = false) {
  const selected = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = selected;
  const isDark = selected === 'dark';
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(!isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    const icon = themeToggle.querySelector('.theme-toggle-icon');
    const label = themeToggle.querySelector('.theme-toggle-label');
    if (icon) icon.textContent = isDark ? '☼' : '☾';
    if (label) label.textContent = isDark ? 'LIGHT MODE' : 'DARK MODE';
  }
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = isDark ? '#080b09' : '#f5f7f5';
  if (persist) {
    try { localStorage.setItem('gamezeno-theme', selected); } catch (error) {}
  }
}
let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('gamezeno-theme') || 'dark'; } catch (error) {}
applyTheme(savedTheme);
themeToggle?.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
});

document.getElementById('year').textContent = new Date().getFullYear();
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    gameSearch.focus();
    document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
  }
});
async function initializeGameCatalogue() {
  try {
    const response = await fetch('game-overrides.json', { cache: 'no-store' });
    if (response.ok) {
      const overrides = await response.json();
      for (const game of games) {
        const override = overrides[game.baseTitle];
        if (!override) continue;
        if (typeof override.name === 'string' && override.name.trim()) {
          game.title = override.name.trim();
          game.glyph = game.title.replace(/^The /i, '')[0] || 'G';
        }
        if (typeof override.image === 'string') game.cover = override.image.trim();
        if (typeof override.redirect === 'string') game.customRedirect = override.redirect.trim();
      }
    }
  } catch (error) {
    console.warn('Game Zeno: using default catalogue because game overrides could not be loaded.', error);
  }
  const dbConfig = window.GAMEZENO_SUPABASE_CONFIG || {};
  if (dbConfig.url && dbConfig.publishableKey) {
    try {
      const dbResponse = await fetch(dbConfig.url.replace(/\/$/, '') + '/rest/v1/games?select=base_title,display_name,category,thumbnail_url,redirect_url', {
        cache: 'no-store',
        headers: { apikey: dbConfig.publishableKey, Authorization: 'Bearer ' + dbConfig.publishableKey }
      });
      if (!dbResponse.ok) throw new Error('Supabase HTTP ' + dbResponse.status);
      const records = await dbResponse.json();
      const byTitle = new Map(records.map(row => [row.base_title, row]));
      const existingTitles = new Set(games.map(game => game.baseTitle));
      for (const game of games) {
        const row = byTitle.get(game.baseTitle);
        if (!row) continue;
        if (row.display_name) { game.title = row.display_name; game.glyph = game.title.replace(/^The /i, '')[0] || 'G'; }
        if (typeof row.thumbnail_url === 'string') game.cover = row.thumbnail_url;
        if (typeof row.redirect_url === 'string') game.customRedirect = row.redirect_url;
      }
      for (const row of records) {
        if (existingTitles.has(row.base_title)) continue;
        const group = groupNames.includes(row.category) ? row.category : groupNames[0];
        const title = row.display_name || row.base_title;
        games.push({
          baseTitle: row.base_title,
          title,
          group,
          sourceIndex: -1,
          cover: row.thumbnail_url || '',
          customRedirect: row.redirect_url || '',
          glyph: title.replace(/^The /i, '')[0] || 'G'
        });
      }
    } catch (error) { console.warn('Supabase catalogue unavailable; using bundled game data.', error); }
  }
  featured = featuredTitles.map(title => games.find(game => game.baseTitle === title)).filter(Boolean);
  renderNewGames();
  renderCatalogue();
}
initializeGameCatalogue();
