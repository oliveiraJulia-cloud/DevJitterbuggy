import styles from './SobreMim.module.css'

const linkedinUrl = 'https://www.linkedin.com/in/ana-julia-dos-santos-oliveira-4840a6251/'

const intro = [
  'blablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablabla',
  'blablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablabla',
]

const education = [
  'blablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablabl',
  'blablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablabla',
  'blablablablablablablablablablablabla',
]

const experience = [
  'blablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablablabla',
  'blablablablablablab'

]

const skills = [
  'tal',
  'tal e tal',
  'e tal',
  'etc',
  'etc e etc',
  'e mais isso',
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