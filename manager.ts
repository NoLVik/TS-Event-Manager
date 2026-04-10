import { 
  AppEvent, 
  CreateAppEventDTO, 
  UpdateAppEventDTO, 
  GroupedEventsMap 
} from './models';

export function findById<T extends { readonly id: string }>(items: T[], id: string): T | undefined {
  return items.find(item => item.id === id);
}

export class EventManager {
  private events: AppEvent[] = [];

  getAllEvents(): ReadonlyArray<AppEvent> {
    return this.events;
  }

  addEvent(data: CreateAppEventDTO): AppEvent {
    if (!data.title || !data.type) {
      throw new Error('Помилка: Назва (title) та тип (type) є обов\'язковими!');
    }

    const newEvent = {
      ...data,
      id: Math.random().toString(36).substring(2, 11),
      createdAt: new Date(),
    } as AppEvent;

    this.events.push(newEvent);
    return newEvent;
  }

  updateEvent(id: string, updates: UpdateAppEventDTO): AppEvent {
    const eventIndex = this.events.findIndex(e => e.id === id);
    
    if (eventIndex === -1) {
      throw new Error(`Помилка: Подію з ID ${id} не знайдено для оновлення!`);
    }

    this.events[eventIndex] = { ...this.events[eventIndex], ...updates } as AppEvent;
    return this.events[eventIndex]!;
  }

  deleteEvent(id: string): void {
    const eventIndex = this.events.findIndex(e => e.id === id);
    
    if (eventIndex === -1) {
      throw new Error(`Помилка: Подію з ID ${id} не знайдено для видалення!`);
    }

    this.events.splice(eventIndex, 1);
  }

  getEventsByType<T extends AppEvent['type']>(type: T): Extract<AppEvent, { type: T }>[] {
    return this.events.filter((e): e is Extract<AppEvent, { type: T }> => e.type === type);
  }

  filterEvents(predicate: (event: AppEvent) => boolean): AppEvent[] {
    return this.events.filter(predicate);
  }

  getGroupedEvents(): GroupedEventsMap {
    const grouped: GroupedEventsMap = {
      meeting: [],
      task: [],
      reminder: []
    };

    for (const event of this.events) {
      if (event.type === 'meeting') grouped.meeting.push(event as any);
      if (event.type === 'task') grouped.task.push(event as any);
      if (event.type === 'reminder') grouped.reminder.push(event as any);
    }

    return grouped;
  }
}