const TILE_SIZE = 50;

const tileTypes = {
    G: {
      name: "grass",
      className: "grass",
      walkable: true
    },

    S: {
      name: "stone",
      className: "stone",
      walkable: true
    },

    W: {
      name: "water",
      className: "water",
      walkable: false
    },

    "#": {
      name: "wall",
      className: "wall",
      walkable: false
    }
  };

const objectTypes = {
    C: "chest",
    V: "vazza",
    E: "entity"
  };

const map = [
    "##############",
    "#GGGGGGGGGGGG#",
    "#GGSSSSGGGCGG#",
    "#GGSSSSGGWWGG#",
    "#GGVGGGGGWWGG#",
    "#GGG####GGGGG#",
    "#GGG#SS#GGGGG#",
    "#GGG####GGGGG#",
    "#GGGGGGGGGEGG#",
    "##############"
  ];

const game = document.querySelector("#game");
