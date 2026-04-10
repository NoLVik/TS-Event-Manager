import { EventManager, findById } from './manager';
import { isTaskEvent, isMeetingEvent } from './models';

const manager = new EventManager();

console.log('--- ІНІЦІАЛІЗАЦІЯ ТЕСТОВИХ ДАНИХ ---');

const m1 = manager.addEvent({ type: 'meeting', title: 'Синхронізація команди', location: 'Zoom', attendees: ['Олег', 'Анна'] });
manager.addEvent({ type: 'meeting', title: 'Зустріч з клієнтом', location: 'Переговорна 1', attendees: ['Олег', 'Клієнт'] });
manager.addEvent({ type: 'meeting', title: 'Планування спринту', location: 'Google Meet', attendees: ['Всі'] });

manager.addEvent({ type: 'task', title: 'Налаштувати базу даних', deadline: new Date('2026-04-15'), isCompleted: false });
const t2 = manager.addEvent({ type: 'task', title: 'Написати тести', deadline: new Date('2026-04-20'), isCompleted: false });
manager.addEvent({ type: 'task', title: 'Оновити документацію', deadline: new Date('2026-04-22'), isCompleted: true });

manager.addEvent({ type: 'reminder', title: 'Випити води', remindAt: new Date('2026-04-10T15:00:00') });
manager.addEvent({ type: 'reminder', title: 'Розминка', remindAt: new Date('2026-04-10T16:00:00') });
manager.addEvent({ type: 'reminder', title: 'Відправити звіт', remindAt: new Date('2026-04-10T18:00:00') });

console.log('9 подій успішно додано!\n');

console.log('--- 1. СПИСОК УСІХ ПОДІЙ ---');
console.table(manager.getAllEvents().map(e => ({ id: e.id, type: e.type, title: e.title })));

console.log('\n--- 2. ПРИКЛАД ПОДІЙ РІЗНИХ ТИПІВ (Generic getEventsByType) ---');
console.log('Тільки Meeting:');
console.table(manager.getEventsByType('meeting').map(m => ({ title: m.title, location: m.location })));
console.log('Тільки Tasks:');
console.table(manager.getEventsByType('task').map(t => ({ title: t.title, completed: t.isCompleted })));

console.log('\n--- 3. РЕЗУЛЬТАТ ФІЛЬТРАЦІЇ ПОДІЙ ---');
const uncompletedTasks = manager.filterEvents(e => isTaskEvent(e) && !e.isCompleted);
console.log('Невиконані задачі:');
console.table(uncompletedTasks.map(t => ({ title: t.title })));

console.log('\n--- 4. ОНОВЛЕННЯ ТА ВИДАЛЕННЯ ---');
const updatedTask = manager.updateEvent(t2.id, { isCompleted: true });
console.log(`Задачу "${updatedTask.title}" оновлено. Статус завершення: ${isTaskEvent(updatedTask) ? updatedTask.isCompleted : 'Невідомо'}`);

manager.deleteEvent(m1.id);
console.log(`Подію "${m1.title}" успішно видалено.`);
console.log(`Загальна кількість подій тепер: ${manager.getAllEvents().length}`);

console.log('\n--- 5. ОБРОБКА ПОМИЛОК ТА TYPE GUARDS ---');
try {
  manager.deleteEvent('invalid-id-123');
} catch (error: any) {
  console.log('Спіймано очікувану помилку:', error.message);
}

const found = findById(manager.getAllEvents() as any[], t2.id);
if (found && isTaskEvent(found)) {
  console.log(`Знайдено через Generic: ${found.title}, це задача з дедлайном ${found.deadline.toLocaleDateString()}`);
}