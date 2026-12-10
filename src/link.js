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

  head() {
    if (this.first !== null) {
      return this.first.value;
    } else {
      return;
    }
  }

  tail() {
    if (this.first !== null) {
      let current = this.first;
      while (current !== null && current.nextNode !== null) {
        current = current.nextNode;
      }
      return current.value;
    } else {
      return;
    }
  }

  at(index) {
    if (this.first !== null) {
      let count = 0;
      let current = this.first;

      while (current !== null) {
        if (count !== index) {
          count++;
          current = current.nextNode;
        } else {
          return current.value;
        }
      }
    } else {
      return;
    }
  }

  pop() {
    if (this.first !== null && this.first.nextNode !== null) {
      let newFirst = this.first.nextNode;
      this.first = newFirst;
      return this;
    } else {
      return;
    }
  }

  contains(value) {
    if (this.first !== null) {
      let current = this.first;
      while (current !== null) {
        if (current.value === value) return true;
        current = current.nextNode;
      }
      return false;
    } else {
      return;
    }
  }

  findIndex(value) {
    if (this.first !== null) {
      let count = 0;
      let current = this.first;
      while (current !== null) {
        if (current.value === value) {
          return count;
        } else {
          count++;
          current = current.nextNode;
        }
      }
    } else {
      return -1;
    }
  }

  toString() {
    if (this.first === null) return "Empty list";
    else {
      let current = this.first;
      let string = "//=> ";
      while (current !== null) {
        string = string + `(${current.value}) => `;
        current = current.nextNode;
      }
      return string + "null";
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
