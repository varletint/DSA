class Node {
  constructor(data, left = null, right = null) {
    this.data = data;
    this.left = left;
    this.right = right
  }
}

class BST {
  constructor() {
    this.root = null
  }
  
  // Add data to the list 
  add(data) {
    const node = this.root;
    if (node === null) {
      this.root = new Node(data);
      return;
    } else {
      const searchTree = function (data) {
        if (data < node.data) {
          if (node.left === null) {
            node.left = new Node(data);
            console.log(node)
            return;
          } else if (node.left !== null) {
            return searchTree(node.left)
          }
        } else if (data > node.data) {
          if (node.right === null) {
            node.right = new Node(data);
            console.log(node)
            return;
          } else if (node.right !== null) {
            return searchTree(node.right);
          }
        } else {
          return null;
        }
      };
      return searchTree(node)
    }
            console.log(node)
  }
  
  dfv() {
    //let node = this.root;
    let stack = [ this.root ]
    let result = []
    while(stack.length > 0) {
      let current = stack.pop()
      result.push(current.data)
      
      if (current.left) stack.push(current.left)
      if (current.right) stack.push(current.right)
    }
    console.log(result)
    for (let i = 0; i < result.length; i++) {
    console.log(result[i])
    }
  }
  
}

let ll = new BST();
ll.add(50)
ll.add(10)
ll.add(19)
ll.add(15)

ll.dfv()

//var z = ll.add(20)
//ll.add(7)
//console.log(z)

