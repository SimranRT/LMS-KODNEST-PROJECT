import axios from 'axios';
import { env } from '../config/env';

export const queryModel = async (model: string, payload: any) => {
  if (!env.HUGGINGFACE_API_KEY) {
    throw new Error('HUGGINGFACE_API_KEY is not configured');
  }

  const response = await axios.post(
    `https://api-inference.huggingface.co/models/${model}`,
    payload,
    {
      headers: {
        Authorization: `Bearer ${env.HUGGINGFACE_API_KEY}`,
      },
    }
  );

  return response.data;
};
