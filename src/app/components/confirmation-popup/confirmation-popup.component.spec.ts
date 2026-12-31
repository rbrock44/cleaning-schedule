import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmationPopupComponent } from './confirmation-popup.component';

describe('ConfirmationPopupComponent', () => {
  let component: ConfirmationPopupComponent;
  let fixture: ComponentFixture<ConfirmationPopupComponent>;
  let answers: boolean[];

  const element = (selector: string): HTMLElement | null => fixture.nativeElement.querySelector(selector);
  const open = () => {
    component.openPopup({
      id: 7, date: '2024-08-12', startTime: '09:00', endTime: '10:00', title: 'Kitchen', person: 'Addie'
    });
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmationPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfirmationPopupComponent);
    component = fixture.componentInstance;
    answers = [];
    component.confirmed.subscribe(answer => answers.push(answer));
    fixture.detectChanges();
  });

  it('should stay hidden until it is opened', () => {
    expect(element('.popup-container')).toBeNull();
  });

  it('should say what is about to be deleted', () => {
    open();

    expect(element('.message')?.textContent).toContain('Deleting Kitchen for Addie at 2024-08-12');
  });

  it('should answer yes only from the confirm button', () => {
    open();
    element('.blue')!.click();
    fixture.detectChanges();

    expect(answers).toEqual([true]);
    expect(element('.popup-container')).toBeNull();
  });

  ['.white', '.popup-close', '.popup-container'].forEach(selector => {
    it(`should answer no when ${selector} is clicked`, () => {
      open();
      element(selector)!.click();
      fixture.detectChanges();

      expect(answers).toEqual([false]);
      expect(element('.popup-container')).toBeNull();
    });
  });

  it('should answer no on Escape', () => {
    open();
    element('.popup')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

    expect(answers).toEqual([false]);
  });

  it('should stay open when the dialog itself is clicked', () => {
    open();
    element('.message')!.click();

    expect(answers).toEqual([]);
    expect(component.showPopup()).toBe(true);
  });
});
