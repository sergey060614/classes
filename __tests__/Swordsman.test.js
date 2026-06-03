import Swordsman from "../src/js/Swordsman";

describe("Конструктор класса Swordsman", () => {
  it("создает объект с правильными параметрами по умолчанию", () => {
    const swordsman = new Swordsman("Артур");

    expect(swordsman.name).toBe("Артур");
    expect(swordsman.type).toBe("Swordsman");
    expect(swordsman.health).toBe(100);
    expect(swordsman.level).toBe(1);
    expect(swordsman.attack).toBe(40);
    expect(swordsman.defence).toBe(10);
  });
});
