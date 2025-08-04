
import styles from '../styles/sidebar.module.css'

import NewChat from "./NewChat.tsx";
const SideBar = () => {
    return (
        <div className={styles.sidebar}>
            <NewChat/>
        </div>
    );
};

export default SideBar;