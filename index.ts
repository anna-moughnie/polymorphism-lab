import { ISortable } from "./interfaces.js";
import { CharacterGroup } from "./CharacterGroup.js";
import { LinkedListGroup } from "./LinkedList.js";
import { NumberGroup } from "./NumberGroup.js";

class SortUtil {
  collection: ISortable;

  constructor(collection: ISortable) {
    this.collection = collection;
  }

  sort(): void {
    const { length } = this.collection;
    let isSorted = false;
    let lastUnsorted = length - 1;
    while (!isSorted) {
      isSorted = true;
      for (let i = 0; i < lastUnsorted; i++) {
        // HANDLE LIST OF NUMBERS LOGIC HERE
        // I GOT IT TO WORK WITH ARRAY OF NUMBERS
          if (this.collection.compare(i, i + 1)) {
            this.collection.swap(i, i + 1);
            isSorted = false;
          }

      }
      lastUnsorted--;
    }
  }
}

const sortUtil = new SortUtil(new NumberGroup([10, 3, -5, 0]));
sortUtil.sort();
console.log(sortUtil.collection);

const linkedListGroup = new LinkedListGroup();
linkedListGroup.add(520)
linkedListGroup.add(52)
linkedListGroup.add(5)
linkedListGroup.add(-520)

const characterGroup = new CharacterGroup("Xayeb");
const sorter1 = new SortUtil(characterGroup);
sorter1.sort();
console.log(characterGroup.data);

const sorter = new SortUtil(linkedListGroup);
sorter.sort();
linkedListGroup.print();
