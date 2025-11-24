const { weekFn } = require('../main.js');

describe('weekFn', () => {
    test('повертає назви днів для 1–7', () => {
        expect(weekFn(1)).toBe('Понеділок');
        expect(weekFn(2)).toBe('Вівторок');
        expect(weekFn(3)).toBe('Середа');
        expect(weekFn(4)).toBe('Четвер');
        expect(weekFn(5)).toBe('П\'ятниця');
        expect(weekFn(6)).toBe('Субота');
        expect(weekFn(7)).toBe('Неділя');
    });

    test('повертає null для неправильних значень', () => {
        expect(weekFn(9)).toBeNull();
        expect(weekFn(1.5)).toBeNull();
        expect(weekFn('2')).toBeNull();
        expect(weekFn(null)).toBeNull();
        expect(weekFn(undefined)).toBeNull();
    });
});
