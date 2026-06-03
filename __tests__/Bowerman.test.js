import Bowerman from "../src/js/Bowerman";

describe("Конструктор класса Bowerman", () => {
  it("создает объект с правильными параметрами по умолчанию", () => {
    const bowerman = new Bowerman("Legolas");
    expect(bowerman.name).toBe("Legolas");
    expect(bowerman.type).toBe("Bowerman");
    expect(bowerman.health).toBe(100);
    expect(bowerman.level).toBe(1);
    expect(bowerman.attack).toBe(25);
    expect(bowerman.defence).toBe(25);
  });

  it("выбрасывает ошибку при слишком коротком имени (< 2 символов)", () => {
    expect(() => {
      new Bowerman("A");
    }).toThrow(new Error("Имя должно быть строкой от 2 до 10 символов."));
  });

  it("выбрасывает ошибку при слишком длинном имени (> 10 символов)", () => {
    expect(() => {
      new Bowerman("ThisNameIsTooLong");
    }).toThrow(new Error("Имя должно быть строкой от 2 до 10 символов."));
  });

  it("выбрасывает ошибку при нестроковом имени", () => {
    expect(() => {
      new Bowerman(123);
    }).toThrow(new Error("Имя должно быть строкой от 2 до 10 символов."));
  });
});
