createMap(map);

const exitBlock = document.createElement("div");

exitBlock.id = "exitBlock";

exitBlock.textContent = "ВЫХОД";

const exitTile = document.querySelector('.tile[data-x="0"][data-y="1"]');

if (exitTile) {
    exitTile.style.position = "relative";
    exitTile.appendChild(exitBlock);
}

const exitMenu = document.createElement("div");

exitMenu.id = "exitMenu";

exitMenu.innerHTML = `
    <div class="menuContent">
        <p>Вы вышли с карты</p>
        <button id="returnToMap">Вернуться на карту</button>
    </div>
`;

document.body.appendChild(exitMenu);

let playerX = 1;

let playerY = 1;

let isOutsideMap = false;

const playerCharacter = document.createElement("div");

playerCharacter.id = "player";

game.appendChild(playerCharacter);
