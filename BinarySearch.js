//Thuật toán Binary Search có độ phức tạp O(log n) do mỗi lần tìm kiếm sẽ  bỏ một nửa số phần tử còn lại của mảng. 
// Tuy nhiên, để sử dụng thuật toán này, mảng phải được sắp xếp trước đó.
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let target = 5;
console.log(binarySearch(arr, target));