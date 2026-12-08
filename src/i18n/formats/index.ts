import type { Lang } from '../pages';
import type { FormatsContent } from './types';
import { formatsUk } from './uk';
import { formatsEn } from './en';
import { formatsRu } from './ru';

/** Texts of the hidden /formats page in every language. */
export const formatsFor: Record<Lang, FormatsContent> = { uk: formatsUk, en: formatsEn, ru: formatsRu };
