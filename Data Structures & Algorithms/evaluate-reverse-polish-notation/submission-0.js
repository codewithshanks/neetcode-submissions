class Solution {
    evalRPN(tokens) {
        const stack = []

        const evaluate = function (num1, num2, operator) {
            // console.log({num1, num2, operator})
            if (operator === '+') {
                return num1 + num2
            } else if (operator === "-") {
                return num1 - num2
            } else if (operator === "*") {
                return num1 * num2
            } else {
                return Math.trunc(num1 / num2)
            }


        }

        for (const token of tokens) {
            if ("+-*/".includes(token)) {
                //do operation and push to stack
                const num2 = stack.pop()
                const num1 = stack.pop()
                const answer = evaluate(parseInt(num1), parseInt(num2), token)
                // console.log({answer})
                stack.push(answer)
            } else {
                stack.push(token)
            }
        }

        return stack[stack.length - 1]
    }
}


