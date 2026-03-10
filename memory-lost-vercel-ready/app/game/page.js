'use client';
import { useState } from "react";
import { calculateDamage } from "../../lib/damageCalc";

export default function Game() {
  const [enemyHP, setEnemyHP] = useState(100);
  const [player, setPlayer] = useState({
    STR: 5,
    INT: 5,
    AGI: 5,
    baseAtk: 10,
    corruption: 0
  });

  const attack = () => {
    const isCrit = Math.random() < player.AGI * 0.002;
    const dmg = calculateDamage(player, isCrit);
    setEnemyHP(prev => prev - dmg);
    setPlayer(prev => ({...prev, corruption: prev.corruption + 1}));
  };

  return (
    <main style={{background:'#000',color:'#fff',minHeight:'100vh',padding:'40px'}}>
      <h2>Enemy HP: {enemyHP}</h2>
      <p>Corruption: {player.corruption}</p>
      <button onClick={attack}>Attack</button>
    </main>
  );
}
