     // JavaScript Logic
        const currentDisplay = document.querySelector('#display-current');
        const historyDisplay = document.querySelector('#display-history');
        const keys = document.querySelector('.calculator-keys');

        let displayValue = '0';
        let firstValue = null;
        let operator = null;
        let waitingForSecondValue = false;
        
        function updateDisplay() {
            currentDisplay.textContent = displayValue;
            if(firstValue !== null && operator) {
                historyDisplay.textContent = `${firstValue} ${operator}`;
            } else {
                historyDisplay.textContent = '';
            }
        }
        
        updateDisplay();

        keys.addEventListener('click', (e) => {
            const key = e.target;
            const keyValue = key.value;

            if (!key.matches('button')) return;
            
            // Check button type
            if (key.classList.contains('key-operator')) {
                handleOperator(keyValue);
            } else if (key.classList.contains('key-equal')) {
                handleEqual();
            } else if (key.classList.contains('key-special')) {
                 if (keyValue === 'AC') resetCalculator();
                 if (keyValue === 'DEL') deleteLastDigit();
            } else if (keyValue === '.') {
                inputDecimal();
            } else {
                inputNumber(keyValue);
            }
            updateDisplay();
        });
        
        function inputNumber(num) {
            if (waitingForSecondValue) {
                displayValue = num;
                waitingForSecondValue = false;
            } else {
                displayValue = displayValue === '0' ? num : displayValue + num;
            }
        }
        
        function inputDecimal() {
            if (waitingForSecondValue) {
                displayValue = '0.';
                waitingForSecondValue = false;
                return;
            }
            if (!displayValue.includes('.')) {
                displayValue += '.';
            }
        }
        
        function handleOperator(nextOperator) {
            const value = parseFloat(displayValue);
            
            if (operator && waitingForSecondValue) {
                operator = nextOperator;
                return;
            }

            if (firstValue === null) {
                firstValue = value;
            } else if (operator) {
                const result = calculate(firstValue, value, operator);
                displayValue = `${parseFloat(result.toFixed(7))}`;
                firstValue = result;
            }
            
            waitingForSecondValue = true;
            operator = nextOperator;
        }
        
        function calculate(first, second, op) {
            if (op === '+') return first + second;
            if (op === '-') return first - second;
            if (op === '*') return first * second;
            if (op === '/') return first / second;
            if (op === '%') return first % second;
            return second;
        }

        function handleEqual() {
            if (operator === null || waitingForSecondValue) return;
            
            const secondValue = parseFloat(displayValue);
            if (operator === '/' && secondValue === 0) {
                displayValue = "Error";
                firstValue = null;
                operator = null;
                waitingForSecondValue = false;
                return;
            }
            const result = calculate(firstValue, secondValue, operator);
            
            displayValue = `${parseFloat(result.toFixed(7))}`;
            firstValue = null; // Changed to null to allow new calculations
            operator = null;
            waitingForSecondValue = false;
        }

        function resetCalculator() {
            displayValue = '0';
            firstValue = null;
            operator = null;
            waitingForSecondValue = false;
            historyDisplay.textContent = '';
        }
        
        function deleteLastDigit() {
            if (waitingForSecondValue) return;
            if (displayValue.length > 1) {
                displayValue = displayValue.slice(0, -1);
            } else {
                displayValue = '0';
            }
        }
