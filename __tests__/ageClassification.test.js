const { ageClassification } = require('../main.js');

describe('ageClassification', () => {
    test('повертає null для від’ємних чисел', () => {
        expect(ageClassification(-1)).toBeNull();
    });

    test('0 → null', () => {
        expect(ageClassification(0)).toBeNull();
    });

    test('Дитинство (1 – 24)', () => {
        expect(ageClassification(1)).toBe('Дитинство');
        expect(ageClassification(24)).toBe('Дитинство');
    });

    test('Молодість (24.01 – 44)', () => {
        expect(ageClassification(24.01)).toBe('Молодість');
        expect(ageClassification(44)).toBe('Молодість');
    });

    test('Зрілість (44.01 – 65)', () => {
        expect(ageClassification(44.01)).toBe('Зрілість');
        expect(ageClassification(65)).toBe('Зрілість');
    });

    test('Старість (65.01 – 75)', () => {
        expect(ageClassification(65.1)).toBe('Старість');
        expect(ageClassification(75)).toBe('Старість');
    });

    test('Довголіття (75.01 – 90)', () => {
        expect(ageClassification(75.01)).toBe('Довголіття');
        expect(ageClassification(90)).toBe('Довголіття');
    });

    test('Рекорд (90.01 – 122)', () => {
        expect(ageClassification(90.01)).toBe('Рекорд');
        expect(ageClassification(122)).toBe('Рекорд');
    });

    test('Поза межами (122.01+) → null', () => {
        expect(ageClassification(122.01)).toBeNull();
        expect(ageClassification(150)).toBeNull();
    });
});
