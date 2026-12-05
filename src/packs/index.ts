// All language packs (docs/architecture/language-packs.md). The game reads questions and reasons only through here.
import type { Question } from '../content';
import * as laravel from './laravel';
import * as react from './react';
import * as vue from './vue';
import * as laravelInertia from './laravel-inertia';
import * as httpApi from './http-api';
import { withPack } from './classify';

const packs = [laravel, react, vue, laravelInertia, httpApi];
export const packQuestions: Question[] = packs.flatMap(pack => pack.questions).map(withPack);
export const packReasons: Record<string, Record<string, string>> = Object.assign({}, ...packs.map(pack => pack.reasons));
