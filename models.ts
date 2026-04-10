export interface BaseEvent {
  readonly id: string;
  readonly createdAt: Date;
  title: string;
}

export interface MeetingEvent extends BaseEvent {
  type: 'meeting';
  location: string;
  attendees: string[];
}

export interface TaskEvent extends BaseEvent {
  type: 'task';
  deadline: Date;
  isCompleted: boolean;
}

export interface ReminderEvent extends BaseEvent {
  type: 'reminder';
  remindAt: Date;
}

export type AppEvent = MeetingEvent | TaskEvent | ReminderEvent;

export type CreateEventDTO<T extends AppEvent> = Omit<T, 'id' | 'createdAt'>;

export type CreateAppEventDTO = 
  | CreateEventDTO<MeetingEvent> 
  | CreateEventDTO<TaskEvent> 
  | CreateEventDTO<ReminderEvent>;

export type UpdateAppEventDTO = 
  | Partial<Omit<MeetingEvent, 'id' | 'createdAt' | 'type'>>
  | Partial<Omit<TaskEvent, 'id' | 'createdAt' | 'type'>>
  | Partial<Omit<ReminderEvent, 'id' | 'createdAt' | 'type'>>;

export type GroupedEventsMap = {

  [K in AppEvent['type']]: Extract<AppEvent, { type: K }>[];
};

export type EventPayloadByType<T extends AppEvent['type']> = 
  T extends 'meeting' ? Omit<MeetingEvent, 'id' | 'createdAt' | 'type'> :
  T extends 'task' ? Omit<TaskEvent, 'id' | 'createdAt' | 'type'> :
  T extends 'reminder' ? Omit<ReminderEvent, 'id' | 'createdAt' | 'type'> : never;

export function isMeetingEvent(event: AppEvent): event is MeetingEvent {
  return event.type === 'meeting';
}

export function isTaskEvent(event: AppEvent): event is TaskEvent {
  return event.type === 'task';
}

export function isReminderEvent(event: AppEvent): event is ReminderEvent {
  return event.type === 'reminder';
}