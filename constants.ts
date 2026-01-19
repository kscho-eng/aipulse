
import { AIPlatform } from './types';

export const AI_PLATFORMS: AIPlatform[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    provider: 'OpenAI',
    description: 'The industry-leading conversational AI powered by GPT-4o and o1 models, featuring advanced reasoning and multimodal capabilities.',
    website: 'https://chat.openai.com',
    logo: 'https://picsum.photos/seed/chatgpt/100/100'
  },
  {
    id: 'gemini',
    name: 'Gemini',
    provider: 'Google',
    description: "Google's most capable AI models built from the ground up to be natively multimodal, spanning Ultra, Pro, and Flash variants.",
    website: 'https://gemini.google.com',
    logo: 'https://picsum.photos/seed/google-gemini/100/100'
  },
  {
    id: 'claude',
    name: 'Claude',
    provider: 'Anthropic',
    description: 'A family of AI models known for high reliability, steerability, and exceptional performance in coding and nuanced writing.',
    website: 'https://claude.ai',
    logo: 'https://picsum.photos/seed/claude/100/100'
  },
  {
    id: 'sonnet',
    name: 'Claude Sonnet',
    provider: 'Anthropic',
    description: 'Anthropic’s mid-tier model that offers the best balance between speed and intelligence, particularly in technical tasks.',
    website: 'https://claude.ai',
    logo: 'https://picsum.photos/seed/sonnet/100/100'
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    provider: 'Perplexity AI',
    description: 'An AI-powered search and answer engine that provides real-time citations and comprehensive research across the web.',
    website: 'https://www.perplexity.ai',
    logo: 'https://picsum.photos/seed/perplexity/100/100'
  },
  {
    id: 'google-studio',
    name: 'Google AI Studio',
    provider: 'Google Cloud',
    description: 'A web-based tool for developers to quickly prototype and build applications with the Gemini API.',
    website: 'https://aistudio.google.com',
    logo: 'https://picsum.photos/seed/aistudio/100/100'
  },
  {
    id: 'grok',
    name: 'Grok',
    provider: 'xAI',
    description: 'An AI modeled after the Hitchhiker’s Guide to the Galaxy, designed to answer with wit and access to real-time data from X.',
    website: 'https://grok.x.ai',
    logo: 'https://picsum.photos/seed/grok/100/100'
  },
  {
    id: 'copilot',
    name: 'Copilot',
    provider: 'Microsoft',
    description: "Microsoft's AI companion integrated across Windows, M365, and Edge, powered by OpenAI's latest models.",
    website: 'https://copilot.microsoft.com',
    logo: 'https://picsum.photos/seed/mscopilot/100/100'
  }
];
