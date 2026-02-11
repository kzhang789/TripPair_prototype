import { TimeOfDay } from '../types/models';

export const toIsoDate = (date: Date): string => date.toISOString().slice(0, 10);

export const daysFromNow = (offset: number): string => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  return toIsoDate(date);
};

export const nowIso = (): string => new Date().toISOString();

export const combineDateTime = (date: string, time: string): Date => {
  const safeTime = time.length === 5 ? `${time}:00` : time;
  return new Date(`${date}T${safeTime}`);
};

export const formatReadableDate = (date: string): string => {
  const value = new Date(`${date}T00:00:00`);
  return value.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  });
};

export const formatReadableDateTime = (date: string, time: string): string =>
  `${formatReadableDate(date)} at ${time}`;

export const isVisitPast = (date: string, time: string): boolean =>
  combineDateTime(date, time).getTime() < Date.now();

export const compareDateTimesAsc = (
  first: { date: string; time: string },
  second: { date: string; time: string }
): number => combineDateTime(first.date, first.time).getTime() - combineDateTime(second.date, second.time).getTime();

export const getTimeOfDayFromTime = (time: string): TimeOfDay => {
  const hour = Number.parseInt(time.slice(0, 2), 10);

  if (hour < 12) {
    return 'Morning';
  }
  if (hour < 17) {
    return 'Afternoon';
  }
  if (hour < 21) {
    return 'Evening';
  }
  return 'Night';
};
