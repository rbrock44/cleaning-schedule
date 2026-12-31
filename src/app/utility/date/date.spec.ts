import {
    formatDate,
    formatMonthAndYear,
    formatTime,
    generateDays,
    generateTimeSlots,
    getClosestMonday,
    getDayWithSuffix,
    getWeekday,
    parseDayWithSuffix
} from './date';

describe('getClosestMonday', () => {
    beforeEach(() => vi.useFakeTimers());

    [
        { today: '2024-08-12', name: 'Monday', monday: '2024-08-12' },
        { today: '2024-08-14', name: 'Wednesday', monday: '2024-08-12' },
        { today: '2024-08-17', name: 'Saturday', monday: '2024-08-12' },
        { today: '2024-08-18', name: 'Sunday', monday: '2024-08-12' },
        { today: '2024-09-01', name: 'a Sunday that starts a month', monday: '2024-08-26' }
    ].forEach(({ today, name, monday }) => {
        it(`goes back to the Monday of the week on ${name}`, () => {
            vi.setSystemTime(new Date(`${today}T15:00:00Z`));

            expect(formatDate(getClosestMonday())).toBe(monday);
        });
    });
});

describe('generateDays', () => {
    it('lists Monday to Friday', () => {
        expect(generateDays(new Date('2024-08-12T12:00:00Z')))
            .toEqual(['2024-08-12', '2024-08-13', '2024-08-14', '2024-08-15', '2024-08-16']);
    });

    it('carries on into the next month and year', () => {
        expect(generateDays(new Date('2024-12-30T12:00:00Z')))
            .toEqual(['2024-12-30', '2024-12-31', '2025-01-01', '2025-01-02', '2025-01-03']);
    });

    it('leaves the start date alone', () => {
        const start = new Date('2024-08-12T12:00:00Z');
        generateDays(start);

        expect(start.toISOString()).toBe('2024-08-12T12:00:00.000Z');
    });
});

describe('generateTimeSlots', () => {
    it('covers 7:30 to 17:00 in half hours', () => {
        const slots = generateTimeSlots();

        expect(slots.length).toBe(20);
        expect(slots[0]).toEqual({ value: '7:30', display: '7:30' });
        expect(slots[slots.length - 1]).toEqual({ value: '17:00', display: '5:00' });
    });
});

describe('formatTime', () => {
    it('shows noon and midnight as 12 on a twelve-hour clock', () => {
        expect(formatTime(new Date(2024, 7, 12, 12, 5), false)).toBe('12:05');
        expect(formatTime(new Date(2024, 7, 12, 0, 5), false)).toBe('12:05');
        expect(formatTime(new Date(2024, 7, 12, 0, 5))).toBe('0:05');
    });
});

describe('day and month names', () => {
    it('names weekdays, and nothing past Friday', () => {
        expect(getWeekday(0)).toBe('Monday');
        expect(getWeekday(4)).toBe('Friday');
        expect(getWeekday(5)).toBe('Invalid index');
        expect(getWeekday(-1)).toBe('Invalid index');
    });

    it('spells out the month', () => {
        expect(formatMonthAndYear('2024-08')).toBe('August 2024');
        expect(formatMonthAndYear('2025-01-31')).toBe('January 2025');
    });

    it('gives each day the right ending', () => {
        expect([1, 2, 3, 4, 11, 12, 13, 21, 22, 23, 30, 31].map(getDayWithSuffix))
            .toEqual(['1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '21st', '22nd', '23rd', '30th', '31st']);
        expect(parseDayWithSuffix('2024-08-02')).toBe('2nd');
    });

    it('turns down days that do not exist', () => {
        expect(() => getDayWithSuffix(0)).toThrow('Invalid day');
        expect(() => getDayWithSuffix(32)).toThrow('Invalid day');
    });
});
