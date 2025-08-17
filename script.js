class Cat {
  constructor(naam, jaat, age) {
    this.name = naam;
    this.breed = jaat;
    this.age = age;
    this.isSleeping = false;
  }
  bark() {
    if (this.isSleeping) {
      return `${this.name} is sleeping..... shh...shh.`;
    }
    return `${this.name} says meow!!! meow!!!!`;
  }
  introduce() {
    return `Hi i am ${this.name}, a ${this.age} years old ${this.breed} `;
  }
}
const Cat1 = new Cat("Goru",5,"Bangladeshi Biral")
const Cat2 = new Cat("Sagol",6,"Foreigner Biral")

document.writeln(`${Cat1.name} introduces himself like : ${Cat1.introduce()} <br>`)
document.writeln(`${Cat2.name} is sleeping or not? ${Cat2.isSleeping} So,  ${Cat2.bark()}`)  