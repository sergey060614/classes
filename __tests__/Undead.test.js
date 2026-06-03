import Undead from "../src/js/Undead";

describe("Конструктор класса Undead", () => {
  it("создает объект с правильными параметрами по умолчанию", () => {
    const undead = new Undead("Скелет");

    expect(undead.name).toBe("Скелет");
    expect(undead.type).toBe("Undead");
    expect(undead.health).toBe(100);
    expect(undead.level).toBe(1);
    expect(undead.attack).toBe(40);
    expect(undead.defence).toBe(10);
  });
});
