import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EventDetails } from './event-details';

describe('EventDetails', () => {
  let component: EventDetails;
  let fixture: ComponentFixture<EventDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventDetails],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EventDetails);
    component = fixture.componentInstance;
  });

  it('should display event details when id exists', async () => {
    fixture.componentRef.setInput('id', '1');
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(component).toBeTruthy();
    expect(compiled.querySelector('.details-title')?.textContent).toContain('Atelier TypeScript');
  });

  it('should display not found message when id does not exist', async () => {
    fixture.componentRef.setInput('id', '9999');
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.not-found-event h1')?.textContent).toContain(
      'Événement introuvable'
    );
  });
});
