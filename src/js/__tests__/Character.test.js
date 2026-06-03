import Bowerman from "../src/js/Bowerman";
describe("Класс Character (тестирование через Bowerman)", () => {
  let character;

  beforeEach(() => {
    character = new Bowerman("Robin");
  });

  describe("Метод levelUp", () => {
    it("должен повышать уровень на 1", () => {
      const initialLevel = character.level;
      character.levelUp();
      expect(character.level).toBe(initialLevel + 1);
    });

    it("должен восстанавливать здоровье до 100", () => {
      character.health = 50;
      character.levelUp();
      expect(character.health).toBe(100);
    });

    it("должен увеличивать атаку и защиту на 20%", () => {
      const initialAttack = character.attack;
      const initialDefence = character.defence;
      character.levelUp();
      expect(character.attack).toBeCloseTo(initialAttack * 1.2);
      expect(character.defence).toBeCloseTo(initialDefence * 1.2);
    });

    it("должен выбрасывать ошибку, если персонаж мертв (health === 0)", () => {
      character.health = 0;
      expect(() => {
        character.levelUp();
      }).toThrow(new Error("Нельзя повысить уровень умершего персонажа."));
    });
  });

  describe("Метод damage", () => {
    it("должен уменьшать здоровье с учетом защиты", () => {
      const initialHealth = character.health;
      const damagePoints = 40;
      character.damage(damagePoints);
      expect(character.health).toBe(initialHealth - 30);
    });

    it("не должен позволять здоровью упасть ниже нуля", () => {
      character.damage(1000);
      expect(character.health).toBe(0);
    });
  });
});
