import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EventItem } from '../../models/event.model';
import { EventCard } from './event-card';

describe('EventCard', () => {
  let component: EventCard;
  let fixture: ComponentFixture<EventCard>;

  const mockEvent: EventItem = {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2026-11-15',
    place: 'Campus',
    price: 0,
    imageUrl: 'assets/typescript.svg',
    description: 'Découverte de TypeScript',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EventCard);
    fixture.componentRef.setInput('event', mockEvent);
    fixture.componentRef.setInput('isFavorite', false);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and display event title and free badge', () => {
    expect(component).toBeTruthy();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.card-title')?.textContent).toContain('Atelier TypeScript');
    expect(compiled.querySelector('.price-badge')?.textContent).toContain('Gratuit');
    expect(compiled.querySelector('.category-badge')?.textContent).toContain('ATELIER');
  });

  it('should emit event id when favorite button is clicked', () => {
    let emittedId: number | undefined;
    component.favoriteToggle.subscribe((id: number) => {
      emittedId = id;
    });

    const btn = fixture.nativeElement.querySelector('.btn-favorite') as HTMLButtonElement;
    btn.click();
    expect(emittedId).toBe(1);
  });
});
