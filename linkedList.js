/**
 * Error thrown when an index is out of bounds for the list.
 */
class OutOfBoundsError extends Error {
  constructor(message) {
    super(message);
    this.name = "OutOfBoundsError";
  }
}

/**
 * Error thrown when attempting to perform an operation on an empty list that requires elements.
 */
class EmptyListError extends Error {
  constructor(message) {
    super(message);
    this.name = "EmptyListError";
  }
}

class Node {
  constructor(value, prev = null, next = null) {
    this.value = value;
    this.prev = prev;
    this.next = next;
  }
}

class ProductionLinkedList {
  // Private fields to ensure encapsulation - data cannot be mangled from the outside
  #head = null;
  #tail = null;
  #length = 0;

  // Read-only public accessor for length
  get length() {
    return this.#length;
  }

  get headValue() {
    return this.#head ? this.#head.value : null;
  }

  get tailValue() {
    return this.#tail ? this.#tail.value : null;
  }

  // Built-in Iterator Protocol: Allows `for (let val of list)` and `[...list]` natively
  *[Symbol.iterator]() {
    let current = this.#head;
    while (current) {
      yield current.value;
      current = current.next;
    }
  }

  // Add to the end of the list
  append(value) {
    const newNode = new Node(value);
    if (!this.#head) {
      this.#head = newNode;
      this.#tail = newNode;
    } else {
      newNode.prev = this.#tail;
      this.#tail.next = newNode;
      this.#tail = newNode;
    }
    this.#length++;
    return this; // Return 'this' to allow chaining, e.g. list.append(1).append(2)
  }

  // Add to the beginning of the list
  prepend(value) {
    const newNode = new Node(value);
    if (!this.#head) {
      this.#head = newNode;
      this.#tail = newNode;
    } else {
      newNode.next = this.#head;
      this.#head.prev = newNode;
      this.#head = newNode;
    }
    this.#length++;
    return this;
  }

  // Remove and return the head of the list
  deleteHead() {
    if (!this.#head) {
      throw new EmptyListError("Cannot delete head from an empty list.");
    }

    const removedValue = this.#head.value;

    if (this.#head === this.#tail) {
      this.#head = null;
      this.#tail = null;
    } else {
      this.#head = this.#head.next;
      this.#head.prev = null;
    }

    this.#length--;
    return removedValue;
  }

  // Remove and return the tail of the list
  deleteTail() {
    if (!this.#tail) {
      throw new EmptyListError("Cannot delete tail from an empty list.");
    }

    const removedValue = this.#tail.value;

    if (this.#head === this.#tail) {
      this.#head = null;
      this.#tail = null;
    } else {
      this.#tail = this.#tail.prev;
      this.#tail.next = null;
    }

    this.#length--;
    return removedValue;
  }

  // Locate the node at a specific zero-based index
  #getNodeAtIndex(index) {
    if (index < 0 || index >= this.#length) {
      throw new OutOfBoundsError(
        `Index ${index} is out of bounds for list of length ${this.#length}.`
      );
    }

    // Optimal traversal: check if index is closer to the head or the tail to save loop time
    let current;
    if (index <= this.#length / 2) {
      current = this.#head;
      for (let i = 0; i < index; i++) {
        current = current.next;
      }
    } else {
      current = this.#tail;
      for (let i = this.#length - 1; i > index; i--) {
        current = current.prev;
      }
    }
    return current;
  }

  // Get value at a specific index
  getAt(index) {
    return this.#getNodeAtIndex(index).value;
  }

  // Insert a value at a specific index
  insertAt(index, value) {
    if (index === 0) return this.prepend(value);
    if (index === this.#length) return this.append(value);

    // Attempting to access an invalid index will throw out via #getNodeAtIndex safely
    const currentNode = this.#getNodeAtIndex(index);
    const newNode = new Node(value, currentNode.prev, currentNode);

    currentNode.prev.next = newNode;
    currentNode.prev = newNode;

    this.#length++;
    return this;
  }

  // Remove a node at a specific index
  removeAt(index) {
    if (index === 0) return this.deleteHead();
    if (index === this.#length - 1) return this.deleteTail();

    const currentNode = this.#getNodeAtIndex(index);

    currentNode.prev.next = currentNode.next;
    currentNode.next.prev = currentNode.prev;
    this.#length--;

    // Clean up references to assist JavaScript Garbage Collector
    currentNode.prev = null;
    currentNode.next = null;

    return currentNode.value;
  }

  // Delete the first occurrence of a specific value
  deleteValue(value) {
    if (!this.#head) return false;

    let current = this.#head;
    while (current) {
      if (current.value === value) {
        if (current === this.#head) {
          this.deleteHead();
        } else if (current === this.#tail) {
          this.deleteTail();
        } else {
          current.prev.next = current.next;
          current.next.prev = current.prev;
          this.#length--;

          current.next = null;
          current.prev = null;
        }
        return true;
      }
      current = current.next;
    }
    return false; // Value not found
  }

  // Obtain the first index of a value, or -1 if not found
  indexOf(value) {
    let current = this.#head;
    let index = 0;
    while (current) {
      if (current.value === value) return index;
      current = current.next;
      index++;
    }
    return -1;
  }

  // Clear everything out safely
  clear() {
    this.#head = null;
    this.#tail = null;
    this.#length = 0;
  }
}

// -------------------------------------------------------------------------------- //
//                                TESTING SUITE                                     //
// -------------------------------------------------------------------------------- //

const list = new ProductionLinkedList();

console.log("== 1. Basic Append & Native Iterables ==");
// Notice how `.append()` returns `this`, allowing chaining!
list.append(10).append(20).append(30);

// Look how beautifully this behaves now with natively spreading into an Array because of Symbol.iterator!
console.log("Spread into Array:", [...list]);
console.log("For..of Loop Output:");
for (let val of list) {
  console.log(" - Value:", val);
}

console.log("\n== 2. Encapsulation Protection ==");
console.log(`Length before malicious change: ${list.length}`);
try {
  list.length = 999; // Attempt to manually overwrite length using a getter property
} catch (e) {
  // Silent fail in standard class or strict type error in runtime
}
console.log(`Length after malicious change: ${list.length} (Protected!)`);
// list.head is entirely undefined because the field is `#head`.
console.log(`Malicious direct head access reads as: ${list.head}`);

console.log("\n== 3. Target Position Insert/Remove ==");
list.insertAt(1, 15); // Insert 15 at index 1
console.log("After inserting 15 at index 1:", [...list]);

const removed = list.removeAt(2); // Remove value at index 2 (which is 20)
console.log(`Removed value via removeAt(): ${removed}`);
console.log("After removal at index 2:", [...list]);

console.log("\n== 4. Utilities ==");
console.log(`Index of 30: ${list.indexOf(30)}`);
console.log(`Index of 100: ${list.indexOf(100)}`);

console.log("\n== 5. Custom Error Catching Demonstration ==");
try {
  list.getAt(99);
} catch (err) {
  console.log(`Caught expected error: [${err.name}] ${err.message}`);
}
try {
  const emptyList = new ProductionLinkedList();
  emptyList.deleteHead();
} catch (err) {
  console.log(`Caught expected error: [${err.name}] ${err.message}`);
}
