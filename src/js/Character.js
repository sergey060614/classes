const validTypes = [
  "Bowerman",
  "Swordsman",
  "Magician",
  "Daemon",
  "Undead",
  "Zombie"
];

export default class Character {
  constructor(name, type) {
    if (typeof name !== "string" || name.length < 2 || name.length > 10) {
      throw new Error("Имя должно быть строкой от 2 до 10 символов.");
    }

    if (!validTypes.includes(type)) {
      throw new Error(`Тип должен быть одним из: ${validTypes.join(", ")}.`);
    }

    this.name = name;
    this.type = type;

    this.health = 100;
    this.level = 1;

    this._initStats();
  }

  _initStats() {
    switch (this.type) {
      case "Bowerman":
        this.attack = 25;
        this.defence = 25;
        break;
      case "Swordsman":
        this.attack = 40;
        this.defence = 10;
        break;
      case "Magician":
      case "Daemon":
        this.attack = 10;
        this.defence = 40;
        break;
      case "Undead":
      case "Zombie":
        this.attack = 40;
        this.defence = 10;
        break;
      default:
        this.attack = 0;
        this.defence = 0;
    }
  }

  levelUp() {
    if (this.health === 0) {
      throw new Error("Нельзя повысить уровень умершего персонажа.");
    }

    this.level += 1;
    this.health = 100;
    this.attack *= 1.2;
    this.defence *= 1.2;
  }

  damage(points) {
    const injury = points * (1 - this.defence / 100);
    this.health -= injury;

    if (this.health < 0) {
      this.health = 0;
    }
  }
}
