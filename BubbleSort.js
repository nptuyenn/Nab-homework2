// Bubble Sort có độ phức tạp O(n^2) do phải thực hiện hai vòng lặp lồng nhau để sắp xếp tất cả phần tử của mảng.
function BubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }   
    }
    return arr;
}
let arr = [64, 34, 25, 12, 22, 11, 90];
console.log(BubbleSort(arr));