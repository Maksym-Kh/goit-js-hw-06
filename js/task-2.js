class Storage {
  // приватна властивість
  #items = [];
// constructor приймає початковий масив і записує його у властивість
  constructor(item) {
    this.#items = item;
  }
  // повертаєм значення масиву
  getItems() {
    return this.#items;
  }
// додаєм в масив
  addItem(newItem) {
    this.#items.push(newItem);
  }
// видаляєм з масиву
  removeItem(itemToRemove) {
    // перебір фільтром чи є itemToRemove в масиві якщо на поточній ітерації нема то додається непідходящий ел в новий масив(з такою самою назвою) якщо є то ігнорується і продовжує далі роботу 
    this.#items = this.#items.filter(item => item !== itemToRemove);
  }
}
// const storage = new Storage(["Nanitoids", "Prolonger", "Antigravitator"]);
// console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator"]
// storage.addItem("Droid");
// console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator", "Droid"]
// storage.removeItem("Prolonger");
// console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]
// storage.removeItem("Scaner");
// console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]