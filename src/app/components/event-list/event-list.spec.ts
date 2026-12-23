import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EventList } from './event-list';

describe('EventList', () => {
  let component: EventList;
  let fixture: ComponentFixture<EventList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventList],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EventList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and render events', () => {
    expect(component).toBeTruthy();
    const cards = fixture.nativeElement.querySelectorAll('app-event-card');
    expect(cards.length).toBeGreaterThanOrEqual(6);
  });

  it('should update favorites count when toggling favorite', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const firstFavBtn = compiled.querySelector('.btn-favorite') as HTMLButtonElement;
    firstFavBtn.click();
    fixture.detectChanges();

    expect(compiled.querySelector('.fav-pill')?.textContent).toContain('1');

    firstFavBtn.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.fav-pill')?.textContent).toContain('0');
  });

  it('should show empty state message when category has no events', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(compiled.querySelectorAll('.filter-btn')) as HTMLButtonElement[];
    const emptyCategoryBtn = buttons.find((btn) => btn.textContent?.trim() === 'Exposition');
    expect(emptyCategoryBtn).toBeTruthy();
    emptyCategoryBtn?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('.empty-title')?.textContent).toContain(
      'Aucun événement disponible'
    );
  });
});
