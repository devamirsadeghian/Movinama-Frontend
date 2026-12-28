import styles from "./loader.module.css";

interface LoaderProps {
    text?: string;
    fullScreen?: boolean;
}

export default function Loader({
    text = "در حال بارگذاری...",
    fullScreen = false,
}: LoaderProps) {
    return (
        <div
            className={`flex flex-col items-center justify-center gap-4 ${
                fullScreen ? "min-h-screen" : "min-h-[300px]"
            } w-5/6 mx-auto bg-[#090909]`}
        >

            <div className={styles.overlay}>
                <div className={styles.loader}>
                    <div className={styles.orbit}></div>
                    <div className={styles.orbitTwo}></div>
                    <div className={styles.ring}></div>
                    <div className={styles.core}>
                        <div className={styles.coreLight}></div>
                    </div>
                </div>

                <h2 className={styles.title}>INITIALIZING</h2>

                <div className={styles.progress}>
                    <span />
                    <span />
                    <span />
                    <span />
                </div>

                <p className={styles.subtitle}>{text}</p>
            </div>


        </div>
    );
}