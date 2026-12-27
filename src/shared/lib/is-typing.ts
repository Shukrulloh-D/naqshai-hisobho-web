// Одиночные клавиши («/», «?», «F») не должны срабатывать, пока человек печатает.
export function isTyping(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
}
