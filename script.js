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
  "Call of Duty: Modern Warfare 4": "https://sites.google.com/sitesv-images-rt/APXyLQcf2rkZKd27RKE0SXQZYB-CqWdm0vYjMqLZq3Jdwk8zZG0TVzXNDzIE_MSGe-mVyI0RUi3r27AP2r8r0EWz11p75yjXRfagNYXP8lPAhqSb6ZaVo6SR18_qAItmRpSAi35b4xmbnTknvks054Cjr-bGdg2XLpRmGhyo2Ux_KZkxUYqlNiLhPpTZ_bEnOWZOqSKAeDJlek7yyqZd8Ow6w4Y8f5OWAUHfhoBCNhCYAkI%3Dw1280",
  "Prison Architect": "https://sites.google.com/sitesv-images-rt/APXyLQfhS73D5OQla8_3-sYxzyAV7yS7GbXsvA8FHkn0IALPUM3ur_6XBHlNv4zJKG-oZ82hp566E6BuxBjtlyLXlNcFe9zScQZ7GwfEI7TCHU_JdAILSUS7WIdEYld21rr2E9LcF66HJ8LCtmI9jvl2lyL0xPIYloRb6Z6yqq9m1H7b_do1hHEEylyYm9LAn4aA9-CcI5qof41PZZVUgVTBCiZvSqjSnCmoledbfGFBFyk%3Dw1280",
  "Qliphah in Providences Shadow": "https://sites.google.com/sitesv-images-rt/APXyLQfujp8VZ-Qzsxcm0XsA9xXh5AU_tHccyXTdjNLJ_ssOl-fo77TPdzM0ROI11YoFx1zFUDIN7TM26ci_eHNKS24v1NslIYQEqhO2Z3kL5ivxgatkS5BZhgdPcKHsL_RXlSc56Xms-Idn-2ouS7T_6RvSfN9qXNHY8Cz0Vfpa5HddQ8lzLmBsRLeV0Ud3t5lZ8_aNV2xm7m3BXVOx2zU40p2CM0D3iRUH3NXC5la4UOg%3Dw1280",
  "Quarantine Zone The Last Check": "https://sites.google.com/sitesv-images-rt/APXyLQfTM3EPPhjqXjQuv4jjF0oiqueAMAHzXgCbYKzWG1OfsycUp2jZVqovPuJ2Qql5du_Jy5gjHGKREZq-BIIxbHah0v_U-zYBITf8RWJjtyLJ870mgeDOFWV11qwl9tSxTNNnx-jH5qNEidMYRwrBHted3xEPxBW5S9D-YMocP87Yq3D_e-w4eqvPGzdJorkC6x5eOvlMLiyJDjIB9ohC4spVuFg2BzYawBZfVtjQpOE%3Dw1280",
  "Slay The Princess": "https://sites.google.com/sitesv-images-rt/APXyLQfhVmbgFl9sRCav2LDwAqmXdLy7sdBaUipZfjHMy-_vHiZrfHhEOSgzQ31Lxotog9jeH4gbNB1irHuWDnueaA2i-1pmWUoGpaqQqLXWVYSQghXUB4jMvsXzPEX61SpYCX8fIM9jmScCcAqv-d-SREcFrc8KXs3w4Sr_RKrKpxNj-82O7Z73xX1AoDND20KkOsA9OsAepCl1mkUADAFMbINdZijFlITJ-_rY2p11hHE%3Dw1280",
  "Spider-man: Web of Shadows": "https://sites.google.com/sitesv-images-rt/APXyLQeeeV2rEdqvm3plSkv3X0wicbfwD0ZGgNYaaz5HAq92DwuB6fZOSz16hmb4WnDq8VLfflASNwOSgMNl02WPnjykXiv3h4fIG2qXuOlO4dZhBsYFESO3gmdz44JvkWjSBvluGRdSqOUa5UuPx8OE8iJExCHD8dnmkgZ5uf_YOSoeMcBdg1GpK-txgzeyl48QJQe6ivK-haAb2-df8be_6veE4S5brlvNj0MznjMq_Qg%3Dw1280",
  "007 First Light": "https://sites.google.com/sitesv-images-rt/APXyLQf8rtvhG3O_dsWPkXZ5IJoKkF4iEHsr497rPBU7e_fC7Hkq01S7SpvkvPMPCA3GuSkQS9WYWU1Nz-VI5QTlWzDCc-q8IqVz1mzo4qFqiFqXXz0KgaoghXzrgkwnRMr0iEh88umrSY_YJ0tcDe-Jk4fZ6NYVW-7D9lxMqXO61jOzhxwz2tEtKJEFmFuQRlCe0X-UhVuid1uqqKaTi_D8U5vuNyQjSdiSvL1SlKw0%3Dw1280",
  "7 Days To Die": "https://sites.google.com/sitesv-images-rt/APXyLQdAdnZiXoK_FD1C725WYB-qi6-6PHvBxXCpaO2pGjoN8sm-WOTjPlPiJ20GYGOWcykL7EQm7xbljrilrjD7h3coSZxUcOvKTXm5drQA2BDbKOON_KZzluW1q6AwEU_vUxEW8LYnuLT5kZBOClxqooReZmKnZia63TcVEt70pL1Bu8HjQZZi3MfBBMfcDESaqq2C8ByVFXcxWrZvRZ6yBDm0RryOzC8ZPUK1E9roWUQ%3Dw1280",
  "A Difficult Game About Climbing": "https://sites.google.com/sitesv-images-rt/APXyLQeDJbgtSb8Hq-6IHxrugw7xGMxdLhWomx2Fbm5QzE54Vko02XcMlDlhahnoxjax_eoRJksTqnOCUq_VqNFMjLfQI04DwPK2KaHG03SpNA0gPBwYbzNn2CtY6B3BYiM_XYNbSSEg-jPW2NfF0g84OMXmhGdhPZujpy5igpaj1cBsc_KidrI88SXNB_Yt1A0f5Kt1mdeq2AfTZzlY_54ksPnW6eSeW6iJomDXr0xiWEw%3Dw1280",
  "A Little to the Left": "https://sites.google.com/sitesv-images-rt/APXyLQcJi1sMnzYSYDgMB0OoNo2DejyskBlNXlDfisYvuIqUa75IzWNqoIKu8wyT13g_Y-vp-hYOi0awKoTkQYCpGLFwpochRop6RC7CQhdEd49qjNjNLZ3XTqZIfpJYRBgzBRWE-YWx8pfF-nHgWAUAnPI8MZxiCnJpv4Amb8MVkYj3H6vUE0XHrdGh3CfKJf7ylQSy24DuouzGqNiXy7BqtNOOacEZ_9uKOmDV66YYtkE%3Dw1280",
  "A Plague's Tale - Innocence": "https://sites.google.com/sitesv-images-rt/APXyLQfdZRFCY51GzI3dqybBOd1NFKqP2movZsea1-QydVVD4VfXrpdkEb7AmpFf1Qp8CnH44ZUOxunWZv5CQrhSDxzjLhdl8_tZgE_xtPFppgRQt4qeqeszbAmEE-SbNKORC6XKX2MkBOUgHv4-Ro11JJ1AQ8gEQhRuTW7WcNRVWEATZGfCh4r5xar96dYFVUqz2n1q_CdpDNfHz4OMbMg1e1QS6EBB217eDWljk_q3%3Dw1280",
  "A Plague's Tale - Requiem": "https://sites.google.com/sitesv-images-rt/APXyLQcfxS8hUpH7QN4EfQ2ghFOI11pcXiObGegHPD_gNl4jSL94YfFR9KjmpEq2osec71CiKiBq6uMn91Hwt5xdvCczq7V-VqJcR84TG05uf51QKpXmE61fzYHFVke9P7xYZ1ta-wiSXdpy5GvvAwWJW8itCJEX9XTta-8ElWTJW-ukrC_GbyZ5Pz-0X_PV-jOFL2qPUABkZ5RjDkIjN7Wg3wUCy3Zzi882_x0-1yGu4KY%3Dw1280",
  "Ace Combat 7 - Skies Unknown": "https://sites.google.com/sitesv-images-rt/APXyLQcJ5cDL3A9IO3dpfAyZnupwDcRx8YkAmY72XgIyylFXWkT6MD9Bu_Gv-zifqIGsuOmnmw6_XEQZai9z80CWqWp2Y_44Y08UbTj5KzI7dQQFPPXOpMqPBxBitUuOnlGaOy-MuklyiqaqFvBNBKSSVJVzNOzhwbFcGmSwh4UMcahutBr8sEPLXJ9b8OA4R-Wam7IFbzLWsBLM0rKUisnlXbPB9IlB8B-4Zwg95uS2xxk%3Dw1280",
  "Age of Empires": "https://sites.google.com/sitesv-images-rt/APXyLQcofYwoCw9L_rUAWkNfiOJm6gp-k15ihv7KpOSCXVEe8hN-dpo-xm5yCbMr-Jn0HzFGLVg8Q4MTHh-RPZxOfUM1qRMkbLxm6PaxUCt4qmI4IxwrX38sYOBKW8_ESyD8VyWFWLY2HV0bLBps9oHSU1V9y_jXz_7MRMlzzmYfABmoCLxN5LhZZWHk1ETMvTpgk0Z7SnTP_cA3KnzG7IbsceC9xLBaYEJ-ho5q8GYs%3Dw1280",
  "Age of Empires II": "https://sites.google.com/sitesv-images-rt/APXyLQdV4CsksPxVNgW2KNQ33i-7Pa60qCejp_RSKUkXa404ofpe8qwOp_e1qMiL30VffvHJ144RfdBPTfkKEIlQVLVUpC7H-g48Io51Sn4FbdQiJzA49hwyQZFQu9HDa7My9zee0YGSckC6IYXSd1c138C1Ne4mMA0rOmezJsMB_f6Syk7yifOLBCWRcECeNmkF6owZdKfpaBDH8iwFOAHPAHRHYqkij8iw25tNLZ0w%3Dw1280",
  "Age of Empires III": "https://sites.google.com/sitesv-images-rt/APXyLQcq-82IJdPU5tE2jzd3tTOCnaddE5n_N3dsrgGcEHOlQnwAsQ5Nf_BAWhZy181zCFpXJGp_KM7cMPG8UBG_Qk9JO_bEPZWrXN8TyuisnKZnlfqu2c9HU27OS2huoANJ5Nu5pBo6vmOwMYgGSZBLEuvdKlBs_XR1RK2blr2ea_xnW1q19Nqm6QT-IevfHsEZ2BCIVMyvf1hYwHbBSGj3e1LHZEiG6y0zo7R45IaLAKc%3Dw1280",
  "Age of Empires IV": "https://sites.google.com/sitesv-images-rt/APXyLQe8YZb62rAjRjQvIPtzY05ee3aHkzYiermUKHgdh6GHiSfIW0rsL0mnYfbkD-B2KHSCawYw9wwfG6qxC30B4AQf02wplndNSUwLHIdMUJFT_2YREjdhFPe_i_QnusHmFnWjjSO9zZ6zcTWilL6_TO6PTN16nTSaw0V9LzGFVkmUkKvoHEygdH22Re6Jrgy5yxeDlP5PS5S8sG5hpob8MCi_0urk2p7kt8x85r-AC8U%3Dw1280",
  "Alan Wake": "https://sites.google.com/sitesv-images-rt/APXyLQc2J-6PSjc3H28NS6RdiU15jv4v8Txyq2C7ZIswb3PDsGOTFpZWZpf8Iep15ULXjiD_3HCDbV6XfmE9o40KQZA3Iy1uZbt6cQ8cCezaqaHPMZmSnXBnlp6fCeazdabWNE9bzHv0HxBj4mZWFydoUSmE3-dtK5DBG7VsL6Fbctt0mAcjr7rPrvkKn6eAxpfTzLIyZLVNvT-AfSvQkrXpaW8hhx7EY-go0PnOv0Pm%3Dw1280",
  "Alan Wake 2": "https://sites.google.com/sitesv-images-rt/APXyLQdNsEQd_gIIRWbxkWz4sFMBu36JNAM8see18sKklLbGAtMoPIO7scMUYlyr3tUrOad0Q1Ue7766sk1znteLhCiWmtmDzhR_X7Epf53wW3pXIENtAoVBUHNaXQ0hDrra1VI5vTKZMvG5BS11tTnUT1EBN7KPBpIMkTfWfDPF00Ii-CSR_NWfp-fx7jRgGvhhUxpO4tl7XznjpGdfYXZ-wF3Uy00a64j7dx2iVYsA76c%3Dw1280",
  "Alien Isolation": "https://sites.google.com/sitesv-images-rt/APXyLQdd3Q4hzZWbqjctlptHuVkB27gNqw9rYxn53tQINX5tZBH5Quy4nSatBEguIQqyY_kTtPVnFk3yNVebnjimhwr4laqCR8n16oaC_qV759tFDt5ikkk4YYmry4x82tU0MncDQezJ9GTvxsXNedR8H7_WZFXozeWCHfnQNFhctxicCe8cxyFqBgAEBSQ9HJXXo5fwt4whu2rpzhqupV-WSsKngk_yuGp-SNVECljm15I%3Dw1280",
  "Amnesia: The Bunker": "https://sites.google.com/sitesv-images-rt/APXyLQcExNmd29X700XQyvPmSmqIm8J4f2ljjSs1Gs7ko6LkFo5UCgf3Qz2w16kJESx5O3_o3iGEMxqbFKCTEXht25eUvGuUG-DV11vJWQnDUe0qyErY3SRr4_n-i0_jL3ieF3dGFs2_zUD2RAF8eblM1OI6GYnXlSG37IhNIVkxWBLLiXiO_B2cxZgw7OY4og0EKFsK91AZckxbWAuGqi9tFlrPEyDNRwsnO6ElfcmJr0A%3Dw1280",
  "Armored Core VI - Fires of Rubicon": "https://sites.google.com/sitesv-images-rt/APXyLQe01wzGZ9q8DjLKML7xaSTF6alh1GFvAJLnYNLvX3nuse4b9xabjrOCgJVXGHSUYAkor2fD1o-kGVNOsOlB9U_Ks84KLe-vyjomo8ny1yWhpaX_ymbgRvgsPtLMNk1-T76n1hjVl1fr1acVHr0UdjgeeGlqeBE04a7xWRKcFaXKfbdR_4qcaFbKQXGZ0E77zDwTp9Px14Y8oPTNd_E6TPEYgJxIF89Pc8wWzWVkt30%3Dw1280",
  "Assassin's Creed": "https://sites.google.com/sitesv-images-rt/APXyLQczOnELzfHzjpLOdl7_SQX31yp4OaEgnuyOPrI0eGwk5nTAHkbhGxJ2m_0mIvoV-o7plxbw0XCasgKp4LqJFlUMEwLwfos1rvWwxUvGBO2zZ-RWiBHrvQvsvCtTgnNoOX6pLs8f6mNnbXuWioh31Vo9w36VdGBLFxxShO1e831Vn1_y4t1SRrzA1-dBqOwXpGlNFSzomJMkZkGx5AuVKahQL6K74XQTNbXfrstl%3Dw1280",
  "AC II": "https://sites.google.com/sitesv-images-rt/APXyLQdzRD65V_TGxdCLoyyUM7p9RrNc_d45LfW-604cagkTWkxzl2FRkR7H8N85ODJK-wDdsp88wwESfgMcK8rqiY1tFJqwzMl5cXCBTSKNid3ApZLhcV7z9XyU3xCQLxAmq4FQgCF1FVjszeEL7hr0eYl_HglPpnWJiA-dLLGiR-wK5sJxMWDuVDxjvpWkjtEjjcnqecM-UC7-4Asuv1em2f1_y1Sgz8jpuwp46DRW%3Dw1280",
  "AC III": "https://sites.google.com/sitesv-images-rt/APXyLQep8VSA3S4e3tl3i1unS0vsGFLRuxyhhOO1LpnAiHU6JHMVrsf6SOcMu-WIsxXrzhPEf9kESfrrFzaToIuOQs8STkaUkxoepOlFIvmwndmZnJaaw_NqJDOsxgjM8rC53XAv0R4MkxkwEBYyvxVz7X8gRHYQXvfjdprReJGpeLeOXeuBdTp58AgaBbxV98IiVIlTa6qtuT8ZioK040NU6Q3I4LTU3-BUy_yNn2o4%3Dw1280"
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
const games = groupNames.flatMap(group => parseGroup(group).map((title, sourceIndex) => ({ title, group, sourceIndex, glyph: title.replace(/^The /i,'')[0] || 'G' })));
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

const featured = featuredTitles.map(title => games.find(game => game.title === title)).filter(Boolean);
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
  return redirectLists[game.group]?.[game.sourceIndex] || null;
}
function openLinkAttrs(game) {
  const href = officialDestination(game);
  if (!href) return 'href="#" aria-disabled="true"';
  return `href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-label="Open original Game Zeno link for ${escapeHtml(game.title)}"`;
}
function renderTabs() {
  catalogueTabs.innerHTML = tabNames.map(group => {
    const count = group === 'ALL GAMES' ? games.length : parseGroup(group).length;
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
  const original = originalCovers[title];
  if (!original) return '';
  // Google Sites cover links can be blocked when embedded cross-site. Try the
  // public wsrv.nl image cache first, then fall back to the original image URL.
  const proxied = 'https://wsrv.nl/?url=' + encodeURIComponent(original) +
    '&w=' + width + '&output=webp&q=84';
  return `<img class="${escapeHtml(className)}" src="${escapeHtml(proxied)}" data-fallback="${escapeHtml(original)}" alt="${escapeHtml(title)} cover" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if (this.dataset.fallback) { this.src = this.dataset.fallback; this.dataset.fallback = ''; } else { this.classList.add('image-load-failed'); }">`;
}

function gameCard(game, index) {
  const colours = ['#526f4c', '#7c5c43', '#4e6871', '#7a4e50', '#65734b', '#655a83', '#8a6c3e'];
  const initial = originalCovers[game.title]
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
renderNewGames();
renderCatalogue();
