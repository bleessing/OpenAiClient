
import Home from "./Home.tsx";
import SideBar from "./SideBar.tsx";

import styles from '../styles/layout.module.css'
const Layout = () => {
    return (
        <div className={styles.mainContainer}>
          <SideBar/>
            <Home/>

        </div>
    );
};

export default Layout;