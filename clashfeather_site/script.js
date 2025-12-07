
const characters = [
  { name: "Galinha Gladiadora", role: "Melee Rápida", rarity: "Épica", mana: 3, ability: "Piruada Furiosa", desc: "Galinha cartoon, plumas espetadas e elmo pequeno. Cacareja e corre." },
  { name: "Guerreiro Pedrada", role: "Tanque Pesado", rarity: "Rara", mana: 6, ability: "Impacto Terroso", desc: "Armadura rudimentar, escudo rachado, animação de choque no chão." },
  { name: "Mago de Bruma", role: "Mago de Longo Alcance", rarity: "Épica", mana: 5, ability: "Chuva Arcana", desc: "Capuz flutuante, projéteis brilhantes que deixam partículas." },
  { name: "Curandeiro Mimo", role: "Suporte Cura", rarity: "Rara", mana: 4, ability: "Abraço Vital", desc: "Pequeno clérigo com aroma de flores, animação de cura com luz." },
  { name: "Colosso Lama", role: "Gigante Lento", rarity: "Épica", mana: 8, ability: "Tremor de Barriga", desc: "Corpo de argila, passos pesados e onda de sujeira." },
  { name: "Rifleiro Veloz", role: "Atirador Rápido", rarity: "Comum", mana: 3, ability: "Rajada Precisa", desc: "Capacete visor, animação de double-tap." },
  { name: "Falcão de Asas", role: "Unidade Aérea", rarity: "Rara", mana: 4, ability: "Mergulho Cortante", desc: "Asas estilizadas, rastro de vento, voa acima das tropas." },
  { name: "Sapo Saltador", role: "Criatura Engraçada", rarity: "Comum", mana: 2, ability: "Salto Bumerangue", desc: "Olhos grandes, salta e volta com efeito de bola." },
  { name: "Pyro Sussurrante", role: "Guerreiro Elemental (Fogo)", rarity: "Rara", mana: 4, ability: "Fagulha Ignita", desc: "Capa chamuscada, trilha de faíscas nas animações." },
  { name: "Gelo Sentinela", role: "Guerreiro Elemental (Gelo)", rarity: "Rara", mana: 4, ability: "Congelamento", desc: "Cristais de gelo no corpo, partículas frias ao redor." },
  { name: "Batedor Fantasma", role: "Atacante Stealth", rarity: "Épica", mana: 4, ability: "Sombra Fugaz", desc: "Transparência parcial e passos silenciosos." },
  { name: "Bárbaro Duplo", role: "DPS Corpo-a-Corpo", rarity: "Comum", mana: 3, ability: "Fúria Gêmea", desc: "Dois irmãos com animações de combo." },
  { name: "Torreta Móvel", role: "Defesa", rarity: "Rara", mana: 5, ability: "Modo Estacionário", desc: "Pequena máquina que atira automaticamente após deploy." },
  { name: "Elemental Vento", role: "Suporte Aéreo", rarity: "Lendária", mana: 6, ability: "Corrente Revigorante", desc: "Vortex de partículas que empurra inimigos." },
  { name: "Tesoura Mágica", role: "Controle de Multidão", rarity: "Épica", mana: 4, ability: "Corte Dispersor", desc: "Tesouras flutuantes que atingem múltiplos alvos." },
  { name: "Minerador Risonho", role: "Tático", rarity: "Comum", mana: 3, ability: "Túnel Rápido", desc: "Sai do subsolo com poeira, surge atrás das linhas." },
  { name: "Feiticeira Lunar", role: "Mago Suporte", rarity: "Lendária", mana: 7, ability: "Orbe Lunar", desc: "Orbes que curam aliados e danificam inimigos." },
  { name: "Arqueiro das Trevas", role: "Atirador Pesado", rarity: "Rara", mana: 5, ability: "Flecha Envenenada", desc: "Sombras nas flechas e rastro verde." },
  { name: "Besta Mecânica", role: "Engenharia", rarity: "Épica", mana: 6, ability: "Modo Turret", desc: "Peças expostas, pistões e fumaça falsa para charme." },
  { name: "Guardião de Bronze", role: "Tanque Suporte", rarity: "Lendária", mana: 8, ability: "Aura Protetora", desc: "Armadura polida, partículas douradas e animação majestosa." }
];

const arenas = [
  { name: "Campos de Galinheiro", theme: "Rural colorido", unlockAt: 0 },
  { name: "Bosque Encantado", theme: "Árvores brilhantes e cogumelos", unlockAt: 500 },
  { name: "Forja Vulcânica", theme: "Chamas e pedras fundidas", unlockAt: 1200 },
  { name: "Porto Nebuloso", theme: "Madeira molhada e névoa", unlockAt: 1800 },
  { name: "Cidadela de Bronze", theme: "Torres metálicas", unlockAt: 2400 },
  { name: "Ilha dos Ventos", theme: "Redemoinhos e nuvens", unlockAt: 3000 },
  { name: "Ruínas Geladas", theme: "Cristais de gelo", unlockAt: 3600 },
  { name: "Deserto de Areia Viva", theme: "Dunas que se movem", unlockAt: 4200 },
  { name: "Templo Estelar", theme: "Estrelas e constelações", unlockAt: 5000 },
  { name: "Arena Lendária", theme: "Luxo e efeito épico", unlockAt: 6000 }
];

function buildCharacters(){
  const grid = document.getElementById('chars-grid');
  characters.forEach(c=>{
    const card = document.createElement('div');
    card.className = 'box char';
    card.innerHTML = `
      <div style="display:flex;gap:12px;align-items:center">
        <div style="width:48px;height:48px;background:#fff;padding:6px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:22px">${c.name==='Galinha Gladiadora'?'🐔':'⚔️'}</div>
        <div>
          <div style="font-weight:700">${c.name}</div>
          <div style="font-size:12px;color:#6b7280">${c.role} · ${c.rarity} · Mana ${c.mana}</div>
        </div>
      </div>
      <div style="margin-top:8px;font-size:13px;color:#374151">${c.desc}</div>
      <div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center">
        <div style="font-size:12px;color:#6b7280">Habilidade: ${c.ability}</div>
        <button onclick="alert('${c.name} — ${c.ability}')" style="padding:6px 10px;border-radius:8px;border:0;background:#4f46e5;color:white">Ver</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function buildArenas(){
  const grid = document.getElementById('arenas-grid');
  arenas.forEach(a=>{
    const el = document.createElement('div');
    el.className = 'box';
    el.innerHTML = `<div style="height:80px;display:flex;align-items:center;justify-content:center;font-weight:700">${a.name}</div>
      <div style="color:#6b7280;font-size:13px">${a.theme}</div>
      <div style="font-size:12px;color:#9ca3af">Desbloqueia em ${a.unlockAt} troféus</div>`;
    grid.appendChild(el);
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  buildCharacters();
  buildArenas();
});
