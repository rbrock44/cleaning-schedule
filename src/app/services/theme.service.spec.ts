import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

const STORAGE_KEY = 'cleaning-schedule-theme';

describe('ThemeService', () => {
    const root = document.documentElement;

    function reset() {
        localStorage.clear();
        root.removeAttribute('data-theme');
    }
    beforeEach(reset);
    afterEach(reset);

    it('is dark unless the page was already set to light', () => {
        expect(TestBed.inject(ThemeService).theme()).toBe('dark');
    });

    it('starts from the theme the page loaded with', () => {
        root.setAttribute('data-theme', 'light');

        expect(TestBed.inject(ThemeService).theme()).toBe('light');
    });

    it('switches the page and remembers the choice', () => {
        const service = TestBed.inject(ThemeService);

        service.toggle();
        expect(service.theme()).toBe('light');
        expect(root.getAttribute('data-theme')).toBe('light');
        expect(localStorage.getItem(STORAGE_KEY)).toBe('light');

        service.toggle();
        expect(root.getAttribute('data-theme')).toBe('dark');
        expect(localStorage.getItem(STORAGE_KEY)).toBe('dark');
    });
});
