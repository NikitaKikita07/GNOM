const TILE_SIZE = 50;

const game = document.createElement("div");

game.id = "game";

document.body.appendChild(game);

const style = document.createElement("style");

style.textContent = `
* { box-sizing: border-box; }
body {
  margin: 0; min-height: 100vh; display: flex; flex-direction: row;
  justify-content: center; align-items: center; gap: 20px;
  background: #111; font-family: Arial, sans-serif; color: #fff;
}
.player-hud {
  background: #222; border: 2px solid #444; border-radius: 8px;
  padding: 15px; width: 240px; display: flex; flex-direction: column; gap: 12px;
}
.stat-heading { font-size: 12px; font-weight: bold; color: #aaa; margin-bottom: 4px; display: flex; align-items: center; gap: 5px; }
.stat-bar { background: #333; height: 10px; border-radius: 5px; overflow: hidden; border: 1px solid #444; }
.stat-fill { height: 100%; transition: width 0.2s; }
.health-fill { background: #e74c3c; }
.energy-fill { background: #f1c40f; }
.stat-numbers { font-size: 11px; color: #ccc; text-align: right; margin-top: 2px; }
.stat-details { display: flex; flex-direction: column; gap: 6px; border-top: 1px solid #333; padding-top: 8px; }
.detail-row { display: flex; align-items: center; justify-content: space-between; font-size: 13px; }
.detail-label { flex-grow: 1; margin-left: 6px; color: #bbb; }
.detail-value { font-weight: bold; color: #fff; }
#game {
  position: relative; display: grid; width: max-content; border: 3px solid #222;
}
.tile {
  width: 50px; height: 50px; background-size: cover; background-position: center;
  image-rendering: pixelated; border: 1px solid rgba(0,0,0,.15);
}
.grass { background: repeating-linear-gradient(45deg,#3f8f3f 0,#3f8f3f 5px,#4ea84e 5px,#4ea84e 10px); }
.stone { background: #777; }
.water { background: #1678a8; }
.wall { background: #333; }
#player {
  position: absolute; width: 36px; height: 36px; background: #ff3333;
  border: 3px solid #8b0000; border-radius: 6px; z-index: 10;
  transform: translate(7px,7px); transition: left .12s linear, top .12s linear;
  box-shadow: 0 0 10px rgba(255,0,0,.7);
}
`;

document.head.appendChild(style);

const tileTypes = {
  G: { className: "grass", walkable: true },
  S: { className: "stone", walkable: true },
  W: { className: "water", walkable: false },
  "#": { className: "wall", walkable: false }
};

const map = [
  '##############',
  '#GGGGGGGGGGGG#',
  '#GGSSSSGGGGGGG',
  '#GGSSSSGGWWGG#',
  '#GGGGGGGGWWGG#',
  '#GGG####GGGGG#',
  '#GGG#SS#GGGGG#',
  '#GGG####GGGGG#',
  '#GGGGGGGGGGGG#',
  '##############'
];

const map2 = [
  '##############',
  'GGGGGGGGGGGGG#',
  '#GGSSSSGGGGGG#',
  '#GGSSSSGGWWGG#',
  '#####G########',
  '#GGGGGGGGGGGG#',
  '#GGGGSSGGGGGG#',
  '#GGG####GGGGG#',
  '#GGGGGGGGGGGGG',
  '##############'
];

const map3 =[
  '###########G##',
  'GGWWWGGGGGGGG#',
  'GGSSSGGGGGGSS#',
  'GGWWWGGGGGGSS#',
  'WWWWWGGGGGGGG#',
  'WWWWWWWWWWWWWW',
];

const map4 = [
  '##############',
  '#GGGGGGGGGGGG#',
  '#GGGGGGGGGGGGG',
  '#GGSSSSGGGGGG#',
  '#GGSSSSGGGGGG#',
  '#GGGGGGGGGGGG#',
  '#GGWWGGGGWWGG#',
  '#GGWWGGGGWWGGG',
  '#GGGGGGGGGGGG#',
  '#########G####'
];

let currentMap = map;

let playerX = 1;

let playerY = 1;

const playerCharacter = document.createElement("div");

playerCharacter.id = "player";
