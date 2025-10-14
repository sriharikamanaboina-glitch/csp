import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-complaint-data.ts';
import '@/ai/flows/translate-complaint-description.ts';