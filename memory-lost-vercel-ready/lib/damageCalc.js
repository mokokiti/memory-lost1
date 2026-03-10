export function calculateDamage(player, isCrit) {
  const ATK = player.baseAtk + (player.STR * 2);
  const skillMultiplier = 1 + (player.INT * 0.03);
  const corruptionBonus = 1 + (player.corruption * 0.015);

  let damage = ATK * skillMultiplier * corruptionBonus;
  if (isCrit) damage *= 1.5;

  return Math.floor(damage);
}
