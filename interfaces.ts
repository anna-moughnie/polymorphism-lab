export interface ISortable {
    get length(): number;
    compare(left: number, right: number): boolean
    swap(left: number, right: number): void
}