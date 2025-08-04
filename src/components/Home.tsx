import styles from '../styles/home.module.css'
import {BoltIcon, ExclamationTriangleIcon, SunIcon} from "@heroicons/react/24/outline";
import ChatInput from "./ChatInput.tsx";
import {useState} from "react";
import ChatWindow from "./ChatWindow.tsx";

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

const Home = () => {
    const [messages, setMessages] = useState<Message[]>([]);

    const handleMessageSent = (reply: string, prompt: string)=> {

       setMessages((prevMessages)=> [
           ...prevMessages,
           {role: 'user', content: prompt},
           {role: 'assistant', content: reply}
       ])
    }
    return (
        <div className={styles.container}>
            {messages.length > 0 ? (
                <>
                    <ChatWindow messages={messages} />
                </>
            ) : (
                <>
                    <h1 className={styles.Logo}>ChatGPT</h1>
                    <div>
                        <div className={styles.sections}>
                            {/*закончить*/}

                            <div className={styles.example_section}>
                                <SunIcon className={styles.example_icon}/>
                                <h2 className={styles.example_title}>Примеры</h2>

                                <div className={styles.example_list}>

                                    <p className={styles.example_item}>Lore, ipsum </p>
                                    <p className={styles.example_item}>Lore, ipsum </p>
                                    <p className={styles.example_item}>Lore, ipsum </p>
                                </div>
                            </div>
                            <div className={styles.example_section}>
                                <ExclamationTriangleIcon className={styles.example_icon}/>
                                <h2 className={styles.example_title}>Объем</h2>

                                <div className={styles.example_list}>

                                    <p className={styles.example_item}>Lore, ipsum </p>
                                    <p className={styles.example_item}>Lore, ipsum </p>
                                    <p className={styles.example_item}>Lore, ipsum </p>
                                </div>
                            </div>
                            <div className={styles.example_section}>
                                <BoltIcon className={styles.example_icon}/>
                                <h2 className={styles.example_title}>Ограничения</h2>

                                <div className={styles.example_list}>

                                    <p className={styles.example_item}>Lore, ipsum </p>
                                    <p className={styles.example_item}>Lore, ipsum </p>
                                    <p className={styles.example_item}>Lore, ipsum </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </>
            )}

<div className={styles.inputContainer}>
            <ChatInput onMessageSent={handleMessageSent}  />
</div>
        </div>

    );
};

export default Home;