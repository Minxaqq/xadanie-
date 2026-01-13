function findMinMax() {
    const numbers = []; // tylko liczby

    for (const arg of arguments) {
        if (typeof arg === 'number' && !isNaN(arg)) {
            numbers.push(arg); // dodajemy liczby
        }
    }

    console.log(`Liczba przetworzonych argumentów: ${numbers.length}`);

    if (numbers.length === 0) {
        return null; // brak liczb
    }

    let min = numbers[0];
    let max = numbers[0];

    for (const num of numbers) {
        if (num < min) min = num; // najmniejsza
        if (num > max) max = num; // największa
    }

    return {
        min: min,
        max: max,
        count: numbers.length
    };
}

// Przykłady
console.log(findMinMax(5, 12, 3, 25, 8));
console.log(findMinMax(100, 'tekst', 50, null, 200, undefined, 75));
console.log(findMinMax('a', 'b', 'c'));
