import styles from '@/styles/AboutPage.module.css';

const AboutPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Michael Milad</h1>
        <div className={styles.subtitle}>Frontend React Developer</div>

         <div className={styles.aboutContent}>
          <section className={styles.section}>
            <p className={styles.paragraph}>
              Hey! I&apos;m a Frontend Developer based in Cairo, Egypt, specializing in Next.js and the React ecosystem.
               I&apos;m passionate about building modern, responsive, and user-friendly web applications,
                as well as enterprise systems like ERP platforms. 
            </p>
            <p className={styles.paragraph}>
             I focus on frontend development with React and Next.js, crafting seamless, interactive, and high-performance user experiences.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Experience</h2>
            <p className={styles.paragraph}>
             I joined <span className={styles.highlight}>Guitara Group</span>, where I worked on the main company website as well as several subsidiary sites.
              I also developed Shopify-based websites for the first time, gaining valuable hands-on experience.
               My primary work involved using React.js to create responsive, interactive, and scalable frontend applications.
            </p>
            <p className={styles.paragraph}>
              Currently, I&apos;m at <span className={styles.highlight}>DATRIX Solutions</span> , working on the company website and on client projects, including web applications and systems like ERP, HRA, and CRM.
               I&apos;ve also worked with Electron for desktop applications and learned to integrate AI tools to enhance the development process.
                Throughout my career, I&apos;ve focused on delivering high-quality frontend solutions and seamless user experiences.

            </p>
          </section>

          {/* <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Writing</h2>
            <p className={styles.paragraph}>
              I&apos;ve had the pleasure of writing for some amazing
              publications like{' '}
              <span className={styles.highlight}>100ms Blog</span>,{' '}
              <span className={styles.highlight}>LogRocket Blog</span>,{' '}
              <span className={styles.highlight}>DEV.to</span> and more as a
              freelance technical author.
            </p>
          </section> */}

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Beyond Code</h2>
            <p className={styles.paragraph}>
              Aside from programming, I enjoy staying active and exploring new hobbies, from gym workouts and horseback riding to gaming and music.
               These activities keep me creative, focused, and balanced.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export async function getStaticProps() {
  return {
    props: { title: 'About' },
  };
}

export default AboutPage;
