const Stack = require('./stack');

class Calculator {
    constructor() {
        this.operators = {
            '+': { precedence: 2, associativity: 'Left' },
            '-': { precedence: 2, associativity: 'Left' },
            '*': { precedence: 3, associativity: 'Left' },
            '/': { precedence: 3, associativity: 'Left' },
            '^': { precedence: 4, associativity: 'Right' }
        };
    }

    isOperator(token) {
        return Object.keys(this.operators).includes(token);
    }

    tokenize(expression) {
        // Regex to split by operators and parentheses, while keeping them
        return expression
            .replace(/\s+/g, '') // Remove all whitespace
            .split(/([\+\-\*\/\^\(\)])/)
            .filter(token => token.length > 0);
    }

    infixToPostfix(expression) {
        const outputQueue = [];
        const operatorStack = new Stack();
        const tokens = this.tokenize(expression);

        tokens.forEach(token => {
            if (!isNaN(parseFloat(token))) {
                outputQueue.push(token);
            } else if (this.isOperator(token)) {
                let o1 = token;
                let o2 = operatorStack.peek();

                while (
                    o2 !== null &&
                    this.isOperator(o2) &&
                    ((this.operators[o1].associativity === 'Left' &&
                        this.operators[o1].precedence <= this.operators[o2].precedence) ||
                        (this.operators[o1].associativity === 'Right' &&
                            this.operators[o1].precedence < this.operators[o2].precedence))
                ) {
                    outputQueue.push(operatorStack.pop());
                    o2 = operatorStack.peek();
                }
                operatorStack.push(o1);
            } else if (token === '(') {
                operatorStack.push(token);
            } else if (token === ')') {
                while (operatorStack.peek() !== null && operatorStack.peek() !== '(') {
                    outputQueue.push(operatorStack.pop());
                }
                if (operatorStack.peek() === '(') {
                    operatorStack.pop();
                } else {
                    throw new Error('Mismatched parentheses');
                }
            }
        });

        while (!operatorStack.isEmpty()) {
            if (operatorStack.peek() === '(' || operatorStack.peek() === ')') {
                throw new Error('Mismatched parentheses');
            }
            outputQueue.push(operatorStack.pop());
        }

        return outputQueue;
    }

    evaluatePostfix(postfix) {
        const stack = new Stack();

        postfix.forEach(token => {
            if (!isNaN(parseFloat(token))) {
                stack.push(parseFloat(token));
            } else if (this.isOperator(token)) {
                const val2 = stack.pop();
                const val1 = stack.pop();

                if (val1 === 'Underflow' || val2 === 'Underflow') {
                    throw new Error('Invalid expression');
                }

                switch (token) {
                    case '+': stack.push(val1 + val2); break;
                    case '-': stack.push(val1 - val2); break;
                    case '*': stack.push(val1 * val2); break;
                    case '/':
                        if (val2 === 0) throw new Error('Division by zero');
                        stack.push(val1 / val2);
                        break;
                    case '^': stack.push(Math.pow(val1, val2)); break;
                }
            }
        });

        const result = stack.pop();
        if (!stack.isEmpty()) {
            throw new Error('Invalid expression');
        }
        return result;
    }

    calculate(expression) {
        try {
            const postfix = this.infixToPostfix(expression);
            return this.evaluatePostfix(postfix);
        } catch (error) {
            return `Error: ${error.message}`;
        }
    }
}

module.exports = Calculator;
