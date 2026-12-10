import { LinkedList } from "./link.js";

const list = new LinkedList();
const list2 = new LinkedList();

list.append("Filip");
list.append("Adam");
list.append("Ela");
console.log(list.size());
list.append("Ola ma kota");
list.prepend("Jestem Pierwszy!");
console.log(list.size());

list2.append("Filip");

console.log("-----");
console.log("Head: ", list.head());
console.log("-----");
console.log("Tail: ", list.tail());
console.log("-----");
console.log("At: ", list.at(2));
console.log("-----");
console.log("Pop: ", list.pop());
console.log("-----");
console.log("Contains: ", list.contains("Ola ma kota"));
console.log("Contains: ", list.contains("Jestem Pierwszy!"));
console.log("-----");
console.log("FindIndex: ", list.findIndex("Ola ma kota"));
console.log(list.toString());
console.log("Pop: ", list2.pop());
console.log(list2.toString());
