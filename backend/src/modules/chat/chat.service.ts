import { db } from '../../config/db';
import { env } from '../../config/env';
import { tables } from '../../config/tables';
import { queryModel } from '../../utils/huggingface';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const buildPrompt = (title: string, description: string, messages: ChatMessage[], latestMessage: string) => {
  const history = messages
    .slice(-6)
    .map((message) => `${message.role === 'user' ? 'Student' : 'Tutor'}: ${message.content}`)
    .join('\n');

  return `You are a helpful LMS tutor chatbot.
Use only the lesson context below to answer.
If the answer is not in the lesson context, say that clearly and suggest what the student should review.
Keep the answer simple, student-friendly, and under 120 words.

Lesson title: ${title}
Lesson context:
${description}

Conversation so far:
${history || 'No previous conversation.'}

Student: ${latestMessage}
Tutor:`;
};

export const askAboutVideo = async (
  videoId: string,
  message: string,
  messages: ChatMessage[] = []
) => {
  const video = await db(tables.videos).where({ id: videoId }).first();
  if (!video) {
    throw { status: 404, message: 'Video not found' };
  }

  if (!video.description) {
    throw { status: 400, message: 'This lesson does not have enough context for chat yet.' };
  }

  if (!env.HUGGINGFACE_API_KEY) {
    throw { status: 400, message: 'HUGGINGFACE_API_KEY is not configured.' };
  }

  const prompt = buildPrompt(video.title, video.description, messages, message);
  const result = await queryModel(env.HUGGINGFACE_CHAT_MODEL, {
    inputs: prompt,
    parameters: {
      max_new_tokens: 180,
      temperature: 0.4,
      return_full_text: false,
    },
    options: {
      wait_for_model: true,
    },
  });

  const reply =
    result?.[0]?.generated_text ||
    result?.generated_text ||
    'I could not generate a response right now. Please try again.';

  return {
    reply: String(reply).trim(),
    video: {
      id: video.id,
      title: video.title,
    },
  };
};
