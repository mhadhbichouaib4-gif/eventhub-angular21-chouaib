import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../../data/events.data';

@Component({
  selector: 'app-event-details',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  readonly id = input<string>();

  protected readonly event = computed(() => {
    const numericId = Number(this.id());
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return undefined;
    }
    return EVENTS.find((item) => item.id === numericId);
  });
}
