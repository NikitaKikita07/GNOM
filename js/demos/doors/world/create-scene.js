const TILE_SIZE = 50;

const MAX_ENERGY = 10;

const game = document.createElement("div");

game.id = "game";

const energyBox = document.createElement("div");

energyBox.id = "energyBox";

energyBox.innerHTML = '⚡ Энергия: <span id="energy">10</span>/<span id="maxenergy">100</span>';

document.body.appendChild(energyBox);

document.body.appendChild(game);

const style = document.createElement("style");

style.textContent = `
*{box-sizing:border-box}
body{
  margin:0;min-height:100vh;display:flex;flex-direction:column;
  justify-content:center;align-items:center;gap:10px;
  background:#111;font-family:Arial,sans-serif;color:white;
}
#energyBox{
  width:max-content;color:white;font-size:20px;font-weight:bold;
  text-align:center;background:#222;padding:8px 15px;
  border-radius:8px;border:2px solid #444;
}
#energy{color:#00ff66}
#game{
  position:relative;display:grid;width:max-content;
  border:3px solid #222;overflow:visible;
}
.tile{
  width:50px;height:50px;background-size:cover;
  background-position:center;image-rendering:pixelated;
  border:1px solid rgba(0,0,0,.15);
}
.grass{
  background:repeating-linear-gradient(45deg,#3f8f3f 0,#3f8f3f 5px,#4ea84e 5px,#4ea84e 10px);
}
.stone{background:#777}
.water{background:#1678a8}
.wall{background:#333}
#player{
  position:absolute;width:36px;height:36px;background:#ff3333;
  border:3px solid #8b0000;border-radius:6px;z-index:10;
  transform:translate(7px,7px);
  transition:left .12s linear,top .12s linear;
  box-shadow:0 0 10px rgba(255,0,0,.7);
  pointer-events:none;
}

#exitBlock {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  background: #d6a52b;
  border: 4px solid #704516;
  box-shadow: inset 0 0 0 3px #f5d66b;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #111;
  font-size: 11px;
  font-weight: bold;
  text-align: center;
  image-rendering: pixelated;
  z-index: 5;
}

#exitMenu{
  position:fixed;inset:0;z-index:1000;
  background:rgba(0,0,0,.8);display:none;
  align-items:center;justify-content:center;
}
#exitMenu .menuContent{
  background:#222;color:white;border:4px solid #d6a52b;
  padding:30px;text-align:center;font-size:22px;
  box-shadow:0 0 20px #000;border-radius:8px;
}
#exitMenu button{
  margin-top:20px;padding:12px 22px;background:#d6a52b;
  border:2px solid #704516;color:#111;font-weight:bold;
  font-size:16px;cursor:pointer;
}
`;

document.head.appendChild(style);

const tileTypes = {
    G: {name:"grass", className:"grass", walkable:true},
    S: {name:"stone", className:"stone", walkable:true},
    W: {name:"water", className:"water", walkable:false},
    "#": {name:"wall", className:"wall", walkable:false},
    E: { name: "exit", className: "exit", walkable: true }
};

const map = [
    "##############",
    "EGGGGGGGGGGGG#",
    "#GGSSSSGGGGGG#",
    "#GGSSSSGGWWGG#",
    "#GGGGGGGGWWGG#",
    "#GGG####GGGGG#",
    "#GGG#SS#GGGGG#",
    "#GGG####GGGGG#",
    "#GGGGGGGGGGGG#",
    "##############"
];
