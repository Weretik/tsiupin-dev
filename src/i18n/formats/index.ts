import type { Lang } from '../pages';
import type { FormatsContent } from './types';
import { formatsUk } from './uk';
import { formatsEn } from './en';
import { formatsRu } from './ru';

/** Texts of the prices page in every language. */
export const formatsFor: Record<Lang, FormatsContent> = { uk: formatsUk, en: formatsEn, ru: formatsRu };

/** Where each key price chip (FormatsContent.key) leads on the prices page: call card, audit card, «I know the task», hourly card. */
export const keyTargets = ['call', 'audit', 'task', 'hourly'] as const;
