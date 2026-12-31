export const isValidInput = (input) => {
    const validCommands = "idos";

    for (const char of input) {
        if (!validCommands.includes(char)) {
            return false;
        }
    }

    return true;
};

export const evaluate = (commands) => {
    const output = [];
    let value = 0;
    
    for (const command of commands) {
        if (command === 'i') {
            value++;
        }
        
        if (command === 'd') {
            value--;
        }
        
        if (command === 's') {
            value *= value;
        }
        
        if (command === 'o') {
            output.push(value);
        }
        
        if (value === -1 || value === 256) {
            value = 0;
        }
    }

    return output.join(" ");
};
