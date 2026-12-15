import { Pipe, PipeTransform } from '@angular/core';
import { L, Lang } from '../content/types';
import { formatDuration, formatMonth, translate } from './i18n';
import { UI, UiKey } from './ui-strings';

/*
 * Pipes PUROS de traducción. Reciben el idioma como argumento (`lang()`), así Angular
 * memoriza el resultado y solo vuelve a calcular cuando cambia el valor o el idioma.
 * Un pipe impuro que leyera el idioma por dentro se ejecutaría en cada detección de cambios.
 *
 *   {{ profile.bio | t: lang() }}
 *   {{ 'heroCv' | ui: lang() }}
 *   {{ job.start | month: lang() }}
 */

/** Texto bilingüe del contenido. */
@Pipe({ name: 't' })
export class TranslatePipe implements PipeTransform {
  transform(value: L | string | undefined, lang: Lang): string {
    return translate(value, lang);
  }
}

/** Texto fijo de la interfaz por clave. */
@Pipe({ name: 'ui' })
export class UiPipe implements PipeTransform {
  transform(key: UiKey, lang: Lang): string {
    return UI[key][lang];
  }
}

/** Mes y año localizados ("mar 2025"). */
@Pipe({ name: 'month' })
export class MonthPipe implements PipeTransform {
  transform(ym: string, lang: Lang): string {
    return formatMonth(ym, lang);
  }
}

/** Duración entre dos fechas AAAA-MM ("1 año 7 meses"). */
@Pipe({ name: 'duration' })
export class DurationPipe implements PipeTransform {
  transform(start: string, end: string | null, lang: Lang): string {
    return formatDuration(start, end, lang);
  }
}

export const I18N_PIPES = [TranslatePipe, UiPipe, MonthPipe, DurationPipe] as const;
