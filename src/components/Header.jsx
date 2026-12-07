import styles from './Header.module.css';

function Header({ title, subtitle = 'Organiser mes recettes de cuisine' }) {
    return (
        <header className={styles.header}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.subtitle}>{subtitle}</p>
        </header>
    );
}

export default Header;
