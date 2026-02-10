import { By } from '@angular/platform-browser';
import { DebugElement, Predicate } from '@angular/core';

export const byTestId = (id: string): Predicate<DebugElement> => {
  return By.css(`[data-testid="${id}"]`);
};
