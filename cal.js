function simplecalculator(a, b, operator) {
    switch (operator) {
        case '+':
            return a + b;
            break;
        case '-':
            return a - b;
            break;
        case '*':
            return a * b;
            break;
        case '%':
            return a % b;
            break;
        case '/':
            if (b !== 0) {
                return a / b;
            } else {
                return 'division error';
            }

        default:
            return 'invalid operator'
            break;
    }
}
console.log(simplecalculator(10, 5, '%'))
