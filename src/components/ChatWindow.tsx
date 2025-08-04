
import remarkGfm from 'remark-gfm'; // Для поддержки GitHub-flavored Markdown

import styles from '../styles/chatWindow.module.css'
import Markdown from "react-markdown";


interface Message {
    role: 'user' | 'assistant';
    content: string;
}

interface ChatWindowProps {
    messages: Message[];
}

const ChatWindow = ({ messages} : ChatWindowProps) => {
    return (
        <div>
            <div className={styles.messageContainer} >
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={
                            msg.role === 'user'
                                ? styles.userMessage
                                : styles.botMessage
                        }

                    >
                        {/* Отображаем содержимое с поддержкой Markdown */}
                        <Markdown
                            remarkPlugins={[remarkGfm]}
                        >{msg.content}</Markdown>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ChatWindow;