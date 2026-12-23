import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EVENT_CATEGORIES, EVENTS } from '../../data/events.data';
import { EventItem } from '../../models/event.model';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard, FormsModule],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  protected readonly categories = EVENT_CATEGORIES;
  protected readonly events = signal<EventItem[]>(EVENTS);
  protected readonly selectedCategory = signal<string>('Tous');
  protected readonly searchQuery = signal<string>('');
  protected readonly favoriteIds = signal<number[]>([]);

  protected readonly favoritesCount = computed(() => this.favoriteIds().length);

  protected readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.events().filter((event) => {
      const matchesCategory = category === 'Tous' || event.category === category;
      const matchesQuery =
        query === '' ||
        event.title.toLowerCase().includes(query) ||
        event.place.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  });

  protected get searchTerm(): string {
    return this.searchQuery();
  }

  protected set searchTerm(value: string) {
    this.searchQuery.set(value);
  }

  protected selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  protected isFavorite(eventId: number): boolean {
    return this.favoriteIds().includes(eventId);
  }

  protected toggleFavorite(eventId: number): void {
    this.favoriteIds.update((ids) =>
      ids.includes(eventId)
        ? ids.filter((id) => id !== eventId)
        : [...ids, eventId]
    );
  }

  protected clearFavorites(): void {
    this.favoriteIds.set([]);
  }

  protected resetFilters(): void {
    this.selectedCategory.set('Tous');
    this.searchQuery.set('');
  }
}
