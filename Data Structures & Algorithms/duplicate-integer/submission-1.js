class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const obj = {}

        let containsDuplicate = false

        for(let num of nums) {
            if(obj[num]) {
                containsDuplicate = true
            }

            obj[num] = 1
        }

        return containsDuplicate
    }
}
