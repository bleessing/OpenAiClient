import axios from "axios";



interface ChatMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

interface ChatRequest {
    model: string;
    messages: ChatMessage[];
}

interface ChatResponse {
    choices: {
        message: {
            role: string;
            content: string;
        }
    }[]
}
export const sendChatRequest = async (messages: ChatMessage[]): Promise<string> => {
    try {
        const requestData: ChatRequest = {
            model: 'openai/gpt-4o-mini',
            messages,
        }
        const response = await axios.post<ChatResponse>('https://openrouter.ai/api/v1/chat/completions', requestData, {
            headers: {

                Authorization: `Bearer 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`,
                'Content-Type': 'application/json',
                'HTTP-Referer': 'http://localhost:5173/', // Замените на ваш сайт
                'X-Title': 'openAiChat',


            }

        });
        if (!response.data.choices || response.data.choices.length === 0) {
            throw new Error('Ответ от OpenRouter не содержит сообщений');
        }

        const reply = response.data.choices[0].message.content;
        return reply;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('AxiosError:', error.response?.status, error.response?.data);
        } else {
            console.error('Unexpected error:', error);
        }
        throw new Error('Не удалось получить ответ от OpenRouter');
    }
}