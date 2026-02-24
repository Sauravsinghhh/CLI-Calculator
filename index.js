const readline = require('readline');
const Calculator = require('./calculator');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const calc = new Calculator();

console.log('--- CLI Stack-Based Calculator ---');
console.log('Type your mathematical expression and press Enter.');
console.log('Supports: +, -, *, /, ^ and parentheses ( )');
console.log('Type "exit" to quit.');

const ask = () => {
    rl.question('Calc > ', (input) => {
        if (input.toLowerCase() === 'exit') {
            rl.close();
            return;
        }

        if (input.trim() === '') {
            ask();
            return;
        }

        const result = calc.calculate(input);
        console.log(`Result: ${result}`);
        ask();
    });
};

ask();

rl.on('close', () => {
    console.log('Goodbye!');
    process.exit(0);
});
