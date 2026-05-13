/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
//Sử dụng thuật toán Binary Search để tìm kiếm vị trí chèn của target trong mảng đã được sắp xếp nums.
//Độ phức tạp của thuật toán này là O(log n).
//Say khi duyệt qua mảng, nếu không tìm thấy target, thì left sẽ chỉ đến vị trí mà target nên được chèn vào.
var searchInsert = function(nums, target) {
    var left = 0;
    var right = nums.length -1;
    while (left<=right){
        mid = Math.floor((left+right)/2);
        if (target === nums[mid]){
            return mid;
        }
        else if (target<nums[mid]) {
            right = mid - 1; 
        }
        else {
            left = mid + 1;
        }
    }
    return left;

};