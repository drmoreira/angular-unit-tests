import { By } from '@angular/platform-browser';
import { DebugElement, Predicate, Provider } from '@angular/core';

import {
  provideTranslateLoader,
  provideTranslateService,
  TranslateLoader,
  TranslationObject
} from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import * as TranslationsEN from '../../../../public/i18n/en.json';

export const byTestId = (id: string): Predicate<DebugElement> => {
  return By.css(`[data-testid="${id}"]`);
};

export const provideMockTranslateService = (lang = 'en'): Provider[] => {
  return provideTranslateService({
    loader: provideTranslateLoader(StaticTranslationLoader),
    lang
  });
};

const TRANSLATIONS: Record<string, TranslationObject> = {
  en: TranslationsEN,
};

class StaticTranslationLoader implements TranslateLoader {
  public getTranslation(lang: string): Observable<TranslationObject> {
    const translation = TRANSLATIONS[lang];

    if (translation) {
      return of(translation);
    } else {
      return of({});
    }
  }
}
