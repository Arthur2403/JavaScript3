console.log("Task 1:");

function printStringStats(str) {
    let letters = 0;
    let digits = 0;
    let others = 0;

    for (const char of str) {
        if (/\p{L}/u.test(char)) {
            letters++;
        } else if (/\p{N}/u.test(char)) {
            digits++;
        } else {
            others++;
        }
    }

    console.log(`Letters: ${letters}, digits: ${digits}, other characters: ${others}`);
}

printStringStats("Hello123! Test45.");

console.log("Task 2:");

function numberToWords(num) {
    const absNum = Math.abs(Math.trunc(num));
    const teens = {
        10: "ten",
        11: "eleven",
        12: "twelve",
        13: "thirteen",
        14: "fourteen",
        15: "fifteen",
        16: "sixteen",
        17: "seventeen",
        18: "eighteen",
        19: "nineteen",
    };
    const tens = {
        2: "twenty",
        3: "thirty",
        4: "forty",
        5: "fifty",
        6: "sixty",
        7: "seventy",
        8: "eighty",
        9: "ninety",
    };
    const units = {
        0: "zero",
        1: "one",
        2: "two",
        3: "three",
        4: "four",
        5: "five",
        6: "six",
        7: "seven",
        8: "eight",
        9: "nine",
    };

    if (absNum < 10) {
        return units[absNum];
    }
    if (absNum >= 10 && absNum < 20) {
        return teens[absNum];
    }

    const tenPart = Math.floor(absNum / 10);
    const unitPart = absNum % 10;

    return unitPart === 0 ? tens[tenPart] : `${tens[tenPart]} ${units[unitPart]}`;
}

console.log(numberToWords(35));
console.log(numberToWords(89));
console.log(numberToWords(12));

console.log("Task 3:");

function transformCaseAndDigits(str) {
    let result = "";

    for (const char of str) {
        if (/\p{N}/u.test(char)) {
            result += "_";
        } else if (/\p{L}/u.test(char)) {
            if (char === char.toUpperCase()) {
                result += char.toLowerCase();
            } else {
                result += char.toUpperCase();
            }
        } else {
            result += char;
        }
    }

    return result;
}

console.log(transformCaseAndDigits("AbC123dEf!"));

console.log("Task 4:");

function toCamelCase(cssProp) {
    return cssProp
        .toLowerCase()
        .replace(/-([a-z0-9])/g, (_, char) => char.toUpperCase());
}

console.log(toCamelCase("font-size"));
console.log(toCamelCase("background-color"));
console.log(toCamelCase("text-align"));

console.log("Task 5:");

function toAcronym(phrase) {
    return phrase
        .trim()
        .split(/[\s-]+/)
        .filter(Boolean)
        .map((word) => word[0].toUpperCase())
        .join("");
}

console.log(toAcronym("cascading style sheets"));
console.log(toAcronym("object oriented programming"));

console.log("Task 6:");

function joinStrings(...strings) {
    return strings.join("");
}

console.log(joinStrings("Hello, ", "world", "! ", "Welcome to JS."));

console.log("Task 7:");

function calculateExpression(expression) {
    const match = expression.trim().match(/^(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)$/);
    if (!match) {
        throw new Error("Invalid expression format.");
    }

    const left = Number(match[1]);
    const operator = match[2];
    const right = Number(match[3]);

    switch (operator) {
        case "+":
            return left + right;
        case "-":
            return left - right;
        case "*":
            return left * right;
        case "/":
            if (right === 0) {
                throw new Error("Division by zero is not allowed.");
            }
            return left / right;
        default:
            throw new Error("Unsupported operator.");
    }
}

console.log(calculateExpression("12 + 8"));
console.log(calculateExpression("20 - 5"));
console.log(calculateExpression("6 * 7"));
console.log(calculateExpression("45 / 9"));

console.log("Task 8:");

function parseUrlInfo(urlString) {
    const parsed = new URL(urlString);
    const protocol = parsed.protocol.replace(":", "");
    const domain = parsed.hostname;
    const path = `${parsed.pathname}${parsed.search}${parsed.hash}`;

    console.log(`protocol: ${protocol}, domain: ${domain}, path: ${path}`);
}

parseUrlInfo("https://itstep.org/ua/about");

console.log("Task 9:");

function splitByDelimiter(str, delimiter) {
    if (delimiter === "") {
        return Array.from(str);
    }

    const result = [];
    let startIndex = 0;
    let foundIndex = str.indexOf(delimiter, startIndex);

    while (foundIndex !== -1) {
        result.push(str.slice(startIndex, foundIndex));
        startIndex = foundIndex + delimiter.length;
        foundIndex = str.indexOf(delimiter, startIndex);
    }

    result.push(str.slice(startIndex));
    return result;
}

console.log(splitByDelimiter("10/08/2020", "/"));

console.log("Task 10:");

function formatTemplate(template, ...args) {
    return template.replace(/%([1-9]\d*)/g, (match, indexStr) => {
        const argIndex = Number(indexStr) - 1;
        return argIndex >= 0 && argIndex < args.length ? String(args[argIndex]) : match;
    });
}

console.log(formatTemplate("Today is %1 %2.%3.%4", "Monday", 10, 8, 2020));