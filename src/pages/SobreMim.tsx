import styles from './SobreMim.module.css'

const linkedinUrl = 'https://www.linkedin.com/in/ana-julia-dos-santos-oliveira-4840a6251/'

const intro = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
]

const education = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
]

const experience = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
]

const skills = [
  'Lorem ipsum',
  'Dolor sit amet',
  'Consectetur',
  'Adipiscing elit',
  'Sed do eiusmod',
  'Tempor incididunt',
]

function SobreMim() {
  return (
    <main className={styles.content}>
      <h1 className={styles.title}>Sobre mim</h1>
      <div className={styles.rule} />

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Apresentação</h2>
        {intro.map((text) => (
          <p key={text} className={styles.text}>
            {text}
          </p>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Formação</h2>
        {education.map((text) => (
          <p key={text} className={styles.text}>
            {text}
          </p>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Experiência</h2>
        {experience.map((text) => (
          <p key={text} className={styles.text}>
            {text}
          </p>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Habilidades e tecnologias</h2>
        <ul className={styles.list}>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Links</h2>
        <a
          className={styles.link}
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </section>
    </main>
  )
}

export default SobreMim