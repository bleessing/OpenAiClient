import styles from '../styles/newChat.module.css';
import {PlusIcon} from "@heroicons/react/24/outline";

import {addDoc, collection} from 'firebase/firestore'


const NewChat = () => {
    // const navigate = useNavigate(); // Для навигации

    const createNewChat = async () => {
        try {
            const doc = await addDoc(collection(db, 'chats'), {
                createdAt: new Date().toISOString(),
            });
            console.log('Новый чат создан с ID:', doc.id);

            // Перенаправление на страницу нового чата
            // navigate(`/chat/${doc.id}`);
        } catch (error) {
            console.error('Ошибка при создании чата:', error);
            alert('Не удалось создать чат. Попробуйте снова.');
        }
    };
    return (
        <div className={styles.chatRow} onClick={createNewChat}>
            <PlusIcon width={18} height={18} fill="white" />
            <p>New Chat</p>
        </div>
    );
};
export default NewChat;