
class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.memory = 0;
        this.memoryStatusElement = document.getElementById('memory-status');
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.waitingForNewOperand = false;
        this.updateDisplay();
    }

    clearEntry() {
        this.currentOperand = '0';
        this.updateDisplay();
    }

    delete() {
        if (this.currentOperand === '0' || this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.toString().slice(0, -1);
        }
        this.updateDisplay();
    }

    appendNumber(number) {
        if (this.waitingForNewOperand) {
            this.currentOperand = number;
            this.waitingForNewOperand = false;
        } 
        else if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        }
        else if (number === '.' && this.currentOperand.includes('.')) {
            return;
        }
        else {
            this.currentOperand = this.currentOperand.toString() + number;
        }
        
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '−':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert("Cannot divide by zero!");
                    this.clear();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        computation = Math.round(computation * 100000000) / 100000000;
        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.waitingForNewOperand = true;
        this.updateDisplay();
    }

    toggleSign() {
        if (this.currentOperand === '0' || this.currentOperand === '') return;
        
        if (this.currentOperand.startsWith('-')) {
            this.currentOperand = this.currentOperand.substring(1);
        } else {
            this.currentOperand = '-' + this.currentOperand;
        }
        
        this.updateDisplay();
    }

    calculatePercentage() {
        if (this.currentOperand === '0' || this.currentOperand === '') return;
        
        const current = parseFloat(this.currentOperand);
        this.currentOperand = (current / 100).toString();
        this.updateDisplay();
    }

    calculateSquareRoot() {
        if (this.currentOperand === '0' || this.currentOperand === '') return;
        
        const current = parseFloat(this.currentOperand);
        if (current < 0) {
            alert("Cannot calculate square root of negative number!");
            return;
        }
        
        this.currentOperand = Math.sqrt(current).toString();
        this.waitingForNewOperand = true;
        this.updateDisplay();
    }

    calculateSquare() {
        if (this.currentOperand === '0' || this.currentOperand === '') return;
        
        const current = parseFloat(this.currentOperand);
        this.currentOperand = (current * current).toString();
        this.waitingForNewOperand = true;
        this.updateDisplay();
    }

    calculateInverse() {
        if (this.currentOperand === '0' || this.currentOperand === '') return;
        
        const current = parseFloat(this.currentOperand);
        if (current === 0) {
            alert("Cannot calculate inverse of zero!");
            return;
        }
        
        this.currentOperand = (1 / current).toString();
        this.waitingForNewOperand = true;
        this.updateDisplay();
    }
    // Degree to Radian
toRadians(degrees) {
    return degrees * (Math.PI / 180);
}

calculateSin() {
    const current = parseFloat(this.currentOperand);
    if (isNaN(current)) return;

    this.currentOperand = Math.sin(this.toRadians(current)).toString();
    this.waitingForNewOperand = true;
    this.updateDisplay();
}

calculateCos() {
    const current = parseFloat(this.currentOperand);
    if (isNaN(current)) return;

    this.currentOperand = Math.cos(this.toRadians(current)).toString();
    this.waitingForNewOperand = true;
    this.updateDisplay();
}

calculateTan() {
    const current = parseFloat(this.currentOperand);
    if (isNaN(current)) return;

    this.currentOperand = Math.tan(this.toRadians(current)).toString();
    this.waitingForNewOperand = true;
    this.updateDisplay();
}

    
    updateMemoryStatus() {
        if (this.memory !== 0) {
            this.memoryStatusElement.style.visibility = 'visible';      
        } else {
            this.memoryStatusElement.style.visibility = 'hidden';
        }   
    }   
    memorySubtract() {
        const current = parseFloat(this.currentOperand);    
        if (!isNaN(current)) {
            this.memory -= current;
            this.updateMemoryStatus();
        }
    }   

    // Memory functions
    memoryClear() {
        this.memory = 0;
        this.updateMemoryStatus();
    }

    memoryRecall() {
        this.currentOperand = this.memory.toString();
        this.updateDisplay();
    }

    memoryAdd() {
        const current = parseFloat(this.currentOperand);
        if (!isNaN(current)) {
            this.memory += current;
            this.updateMemoryStatus();
        }
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        // Update current operand display
        this.currentOperandElement.innerText = this.getDisplayNumber(this.currentOperand);
        
        // Update previous operand display with operation if applicable
        if (this.operation != null) {
            this.previousOperandElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }
}

// DOM Elements
const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');

// Initialize calculator
const calculator = new Calculator(previousOperandElement, currentOperandElement);

// Number buttons
document.querySelectorAll('.btn.number').forEach(button => {
    button.addEventListener('click', () => {
        // Handle special buttons
        if (button.id === 'plus-minus') {
            calculator.toggleSign();
        } else if (button.id === 'decimal') {
            calculator.appendNumber('.');
        } else {
            calculator.appendNumber(button.textContent);
        }
    });
});

// Operation buttons
document.querySelectorAll('.btn.operation').forEach(button => {
    button.addEventListener('click', () => {
        if (button.id === 'add') {
            calculator.chooseOperation('+');
        } else if (button.id === 'subtract') {
            calculator.chooseOperation('−');
        } else if (button.id === 'multiply') {
            calculator.chooseOperation('×');
        } else if (button.id === 'divide') {
            calculator.chooseOperation('÷');
        } else if (button.id === 'backspace') {
            calculator.delete();
        }
    });
});

// Function buttons
document.querySelectorAll('.btn.function').forEach(button => {
    button.addEventListener('click', () => {

        switch (button.id) {
            case 'square-root':
                calculator.calculateSquareRoot();
                break;

            case 'square':
                calculator.calculateSquare();
                break;

            case 'inverse':
                calculator.calculateInverse();
                break;

            case 'percentage':
                calculator.calculatePercentage();
                break;

            case 'memory-clear':
                calculator.memoryClear();
                break;

            case 'memory-recall':
                calculator.memoryRecall();
                break;

            case 'memory-add':
                calculator.memoryAdd();
                break;

            case 'memory-subtract':
                calculator.memorySubtract();
                break;

            case 'sin':
                calculator.calculateSin();
                break;

            case 'cos':
                calculator.calculateCos();
                break;

            case 'tan':
                calculator.calculateTan();
                break;
        }

    });
});
// =======================
// AC / CE BUTTONS
// =======================

// AC (Clear All)
document.getElementById('clear-all').addEventListener('click', () => {
    calculator.clear();
});

// CE (Clear Entry)
document.getElementById('clear-entry').addEventListener('click', () => {
    calculator.clearEntry();
});
// EQUALS BUTTON
document.getElementById('equals').addEventListener('click', () => {
    calculator.compute();
});
