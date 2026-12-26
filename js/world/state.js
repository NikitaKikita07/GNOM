const TILE_SIZE = 50;

const game = document.createElement("div");

game.id = "game";

document.body.appendChild(game);

const tileTypes = {
  G: { className: "grass", walkable: true },
  S: { className: "stone", walkable: true },
  W: { className: "water", walkable: false },
  "#": { className: "wall", walkable: false }
};

const objectTypes = {
  C: "chest",
  U: "unique-chest",
  V: "vazza",
  E: "entity",
  A: "apple"
};

let mapsData = null;

let currentMapData = null;

let currentMap = [];

let playerX = 1;

let playerY = 1;

let playerFacingX = 0;

let playerFacingY = 1;

const playerCharacter = document.createElement("div");

playerCharacter.id = "player";
