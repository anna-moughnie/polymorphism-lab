import { ISortable } from "./interfaces.js";

export class CharacterGroup implements ISortable {
    data: string;
    constructor(data: string) {
        this.data = data;
    }
    get length() {
        return this.data.length;
    }
    swap(leftPos: number, rightPos: number): void {
        const chars = this.data.split("");

        const temp = chars[leftPos];
        chars[leftPos] = chars[rightPos]!;
        chars[rightPos] = temp!;

        this.data = chars.join("");
    }
    compare(leftPos: number, rightPos: number): boolean {
        if (this.data[leftPos]?.toLowerCase()! > this.data[rightPos]?.toLowerCase()!) {
            return true;
        } else {
            return false;
        }
    }
}