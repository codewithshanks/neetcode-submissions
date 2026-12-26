class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        // f = 3 , h = 1
        //Al=0 Ar=-1 ,
        // 3 , 1 2
        // A1.-Inf  a2.3  b1.1 b2.2 

        let A = nums1, B = nums2;
        if (A.length > B.length) {
            [A, B] = [B, A];
        }

        const full = A.length + B.length, half = Math.floor(full / 2); // 9/2 -> 4 (till 4th index)
        let ALeft = 0, ARight = A.length - 1

        while (true) {
            const AMid = ALeft + Math.floor((ARight - ALeft) / 2)
            const leftCount = AMid + 1
            const rightCount = half - leftCount
            const BMid = rightCount - 1

            const A1 = AMid >= 0 ? A[AMid] : -Infinity, A2 = AMid + 1 <= A.length - 1 ? A[AMid + 1] : Infinity
            const B1 = BMid >= 0 ? B[BMid] : -Infinity, B2 = BMid + 1 <= B.length - 1 ? B[BMid + 1] : Infinity

            if (A1 <= B2 && B1 <= A2) {
                if(full % 2 === 0){
                    return (Math.max(A1, B1) + Math.min(A2, B2))/2
                } else {
                    return Math.min(A2, B2)
                }
            } else if (A1 > B2) {
                // extend B
                ARight = AMid - 1
            } else {
                ALeft = AMid + 1
            }

        }



    }
}
