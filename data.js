function waveSpawn(w) {
  const dm = Math.pow(1.13, stg - 1);
  if (w === maxW) {
    const bhp = Math.round((1050 + w * 200) * dm);
    const bStyle = stg % 3; // 0: Éventail, 1: Spirale, 2: Invocateur
    ens.push({ x: W / 2, y: 110, r: 35, hp: bhp, mhp: bhp, spd: Math.min(110, 60 + stg * 0.7), t: 'BOSS', cd: 1.0, bs: bStyle, ang: 0 });
    return;
  }
  const cnt = 6 + w * 2 + Math.floor(stg / 4);
  for (let i = 0; i < cnt; i++) {
    const r = Math.random();
    let t = 'GOB', hp = (42 + w * 18) * dm, spd = Math.min(175, 95 + w * 6 + stg * 1.1), rad = 14;
    if (r < 0.22) { t = 'MAG'; hp = (36 + w * 15) * dm; spd = Math.min(110, 62 + stg * 0.7); rad = 15; }
    else if (r < 0.38 && (w >= 2 || stg >= 2)) { t = 'ASSN'; hp = (32 + w * 12) * dm; spd = Math.min(195, 115 + stg * 1.2); rad = 13; }
    else if (r < 0.52 && (w >= 2 || stg >= 3)) { t = 'BOMB'; hp = (28 + w * 10) * dm; spd = Math.min(185, 110 + stg * 1.1); rad = 13; }
    else if (r < 0.64 && (w >= 3 || stg >= 4)) { t = 'SNIP'; hp = (38 + w * 14) * dm; spd = 45; rad = 15; }
    else if (r < 0.74 && (w >= 3 || stg >= 5)) { t = 'NECR'; hp = (55 + w * 20) * dm; spd = 40; rad = 16; }
    else if (r > 0.84 && (w >= 2 || stg >= 2)) { t = 'BRT'; hp = (95 + w * 35) * dm; spd = Math.min(125, 68 + stg * 0.8); rad = 20; }
    ens.push({ x: 25 + Math.random() * (W - 50), y: 55 + Math.random() * 145, r: rad, hp: Math.round(hp), mhp: Math.round(hp), spd: spd, t: t, cd: 0.8 + Math.random() * 1.2, aim: 0 });
  }
}
