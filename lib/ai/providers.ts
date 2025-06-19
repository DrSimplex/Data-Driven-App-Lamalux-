import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from 'ai';
import { xai } from '@ai-sdk/xai';
import { openai } from '@ai-sdk/openai';
import { isTestEnvironment } from '../constants';
import {
  artifactModel,
  chatModel,
  reasoningModel,
  titleModel,
} from './models.test';

export const myProvider = isTestEnvironment
  ? customProvider({
      languageModels: {
        'chat-model': chatModel,
        'chat-model-reasoning': reasoningModel,
        'title-model': titleModel,
        'artifact-model': artifactModel,
      },
    })
  : customProvider({
      languageModels: {
        'openai': openai.responses('gpt-4o-mini'),
        'chat-model': openai('gpt-4.1-mini'),
        'title-model': openai('gpt-4.1-mini'),
        'artifact-model': openai('gpt-4.1-mini'),
      },
      imageModels: {
        'small-model': xai.image('grok-2-image'),
      },
    });
