
class Solution {
    subarrayRanges(arr) {
        const n = arr.length;

        let sumMax = 0;
        let sumMin = 0;

        // Previous Greater Element
        let prevGreater = new Array(n).fill(-1);
        let stack = [];

        for (let i = 0; i < n; i++) {
           
            while (stack.length && arr[stack[stack.length - 1]] <= arr[i] ) {
                stack.pop();
            }

            prevGreater[i] = stack.length ? stack[stack.length - 1] : -1;

            stack.push(i);
        }

        // Next Greater or Equal Element
        let nextGreater = new Array(n).fill(n);
        stack = [];

        for (let i = n - 1; i >= 0; i--) {
            
            while (stack.length && arr[stack[stack.length - 1]] < arr[i]) {
                stack.pop();
            }

            nextGreater[i] = stack.length ? stack[stack.length - 1] : n;

            stack.push(i);
        }

        // Previous Smaller Element
        let prevSmaller = new Array(n).fill(-1);
        stack = [];

        for (let i = 0; i < n; i++) {
            while (stack.length && arr[stack[stack.length - 1]] >= arr[i] ) {
                stack.pop();
            }

            prevSmaller[i] = stack.length ? stack[stack.length - 1] : -1;

            stack.push(i);
        }

        // Next Smaller or Equal Element
        let nextSmaller = new Array(n).fill(n);
        stack = [];

        for (let i = n - 1; i >= 0; i--) {
            
            while (stack.length && arr[stack[stack.length - 1]] > arr[i] ) {
                stack.pop();
            }

            nextSmaller[i] = stack.length ? stack[stack.length - 1] : n;

            stack.push(i);
        }

        // Calculate maximum and minimum contributions
        for (let i = 0; i < n; i++) {
            let leftMax = i - prevGreater[i];
            let rightMax = nextGreater[i] - i;

            let leftMin = i - prevSmaller[i];
            let rightMin = nextSmaller[i] - i;

            sumMax += arr[i] * leftMax * rightMax;
            sumMin += arr[i] * leftMin * rightMin;
        }

        return sumMax - sumMin;
    }
}
