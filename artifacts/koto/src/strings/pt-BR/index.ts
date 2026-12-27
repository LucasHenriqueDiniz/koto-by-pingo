import { app } from './app';
import { common } from './common';
import { exams } from './exams';
import { jlpt } from './jlpt';
import { kana } from './kana';
import { kanji } from './kanji';
import { landing } from './landing';
import { notebook } from './notebook';
import { path } from './path';
import { practice } from './practice';
import { vocabulary } from './vocabulary';

/** The source catalogue: its shape is the type every other locale must match. */
export const ptBR = { app, common, exams, jlpt, kana, kanji, landing, notebook, path, practice, vocabulary };
