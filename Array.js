let arr =[1,5,6,3,8,9,2,4,7];
let target = 5;
// Thuật toán là tìm kiếm tuyến tính có độ phức tạp O(n) do phải duyệt qua tất cả phần tử của mảng trong trường hợp xấu nhất.
function findTarget(arr, target){
    for(let i=0; i<arr.length; i++){
        if(arr[i] === target){
            return i;
        }
    }
    return -1;
}
console.log(findTarget(arr, target));