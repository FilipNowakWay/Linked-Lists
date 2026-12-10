class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

class LinkedList {
  constructor(first = null) {
    this.first = first;
  }

  append(value) {
    let newNode = new Node(value);
    if (this.first === null) this.first = newNode;
    else {
      let current = this.first;
      while (current.nextNode !== null) {
        current = current.nextNode;
      }

      if (current.nextNode === null) current.nextNode = newNode;
    }
  }

  prepend(value) {
    let newNode = new Node(value);
    if (this.first !== null) {
      let currentFirst = this.first;
      newNode.nextNode = currentFirst;
      this.first = newNode;
    } else {
      this.append(value);
    }
  }

  size() {
    let total = 0;

    if (this.first !== null) {
      let current = this.first;
      while (current !== null) {
        total++;
        current = current.nextNode;
      }
    }

    return total;
  }

  // For testing Not part of the tasks in exercise
  listAll() {
    if (this.first === null) return "Empty list";
    else {
      let current = this.first;
      while (current !== null) {
        console.log(current.value);
        current = current.nextNode;
      }
    }
  }
}

const list = new LinkedList();

list.append("Filip");
list.append("Adam");
list.append("Ela");
console.log(list.size());
list.append("Ola ma kota");
list.prepend("Jestem Pierwszy!");
console.log(list.size());

list.listAll();
