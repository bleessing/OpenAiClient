    import {type FormEvent, useState} from "react";
    import styles from '../styles/chatInput.module.css'
    import {PaperAirplaneIcon, } from "@heroicons/react/24/solid";
    import {sendChatRequest} from "../../lib/chatgpt.ts";


    const ChatInput = ({ onMessageSent }: { onMessageSent?: (message: string) => void }) => {
        const [prompt, setPrompt] = useState<string>('')

        const sendMessage = async (e: FormEvent<HTMLFormElement>)=> {
            e.preventDefault()
            if(!prompt.trim()) return

            const input = prompt.trim();
            console.log(input);
            setPrompt('')
            try {

                const reply = await sendChatRequest([{ role: 'user', content: input }])
                if (onMessageSent){
                    onMessageSent(reply, input)
                }
            }catch(error){
                console.error('Ошибка при отправке запроса,', error)
                alert('ошибка кароч')
            }

        }
        return (
            <div>
                <form className={styles.form} onSubmit={sendMessage}>

                    <input placeholder="typing...."  className={styles.input}
                    value={prompt}
                    type={'text'}
                    onChange={e => setPrompt(e.target.value)}/>
                    <button type="submit" disabled={!prompt} className={styles.button}>
                        <PaperAirplaneIcon width={25} height={25} fill={!prompt ? 'black' : ' white'}  />
                    </button>
                </form>

            </div>
        );
    };

    export default ChatInput;