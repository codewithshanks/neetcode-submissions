/* 
    thoughts as notes:
    alright, so currently it's the threesome question which means that we are given an integer array nums. The values could be positive or negative and the point is that we should find triplets that add up to give the target zero. We cannot reuse the same index twice and we can return in any order but we should not return duplicate triplets meaning that if we select a triplet, the triplet points inside them can be of any order so we cannot change the order and call it another triplet so that is the point that we have to keep in mind. So prior to this I solved this using something like a three nested loop. So what I will do is I will have three loops, I will pick a number and I will pick the next and then next index as i, j, k and when I increment and come back in I will try to skip the current element if it's the same as previous element so that we don't get duplications. So that is one thing I try to do but the pitfall that I saw in that solution is that the array is not sorted by default so the solution would not work. So later I actually came up with the solution using sorting and then I applied that and I got the answer but the problem is that the time complexity is order of n cube which is high since we are also sorting it's order of n cube plus n log n so we can actually reduce that time complexity to n squared since the array is sorted we can make use of that because earlier in a problem called two sum two the array is sorted so what we are doing is we are following a two pointer approach to find the target. We move the left index if the current target is lower and the right index is decremented when the current sum is greater than the target. So we are going to make use of the same logic here and we will come up with the solution here.

 */
class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums = nums.sort((a, b) => a - b);  //sorted in asc order

        const triplets = [];
        const target = 0;
        const n = nums.length;
        let i = 0, j = 0, k = 0;

        while(i < n - 2){
            j = i + 1, k = n - 1;

            while(j < k){
                const sum = nums[i] + nums[j] + nums[k];
                if(sum === target){
                    triplets.push([nums[i], nums[j], nums[k]])
                    j++;
                    k--;

                    while(j < k && nums[j] === nums[j-1]){  j++  }
                    while(j < k && nums[k] === nums[k+1]){  k--  }
                } else if(sum < target){
                    j++
                    while(j < k && nums[j] === nums[j-1]){  j++  }
                } else {
                    k--
                    while(j < k && nums[k] === nums[k+1]){  k--  }
                }
            }

            i++;
            while(i < n - 2 && nums[i] === nums[i-1]){  i++;  }
        }

        return triplets

    }
}
