import type { Lang } from '../pages';
import type { Content } from '../types';
import { uk } from './uk';
import { en } from './en';
import { ru } from './ru';

/** Texts of the home and inner pages in every language. */
export const contentFor: Record<Lang, Content> = { uk, en, ru };
export const contents: Content[] = Object.values(contentFor);
