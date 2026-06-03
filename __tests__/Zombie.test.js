import Zombie from "../src/js/Zombie";

describe("Конструктор класса Zombie", () => {
  it("создает объект с правильными параметрами по умолчанию", () => {
    const zombie = new Zombie("Ходячий");

    expect(zombie.name).toBe("Ходячий");
    expect(zombie.type).toBe("Zombie");
    expect(zombie.health).toBe(100);
    expect(zombie.level).toBe(1);
    expect(zombie.attack).toBe(40);
    expect(zombie.defence).toBe(10);
  });
});
