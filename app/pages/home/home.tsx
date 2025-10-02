import GitHubRepos from "~/components/GithubRepos";
import styles from "./home.module.css"

export function Home() {
  return (
    <>
      <header className={styles.centerHeader}>
        <div className={styles.container}>
          <h1>Oscar Törnqvist's Portfolio</h1>
        </div>
      </header>
      <main>
        <div className={styles.linkContainer}>
          <a href="https://github.com/Mojujo?tab=repositories">Link to my Github</a>
        </div>
        <div className={styles.listContainer}>
          <h2>My Github Repos</h2>
          <GitHubRepos username="Mojujo" />
        </div>
      </main>
    </>
  );
}