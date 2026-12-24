import { profile } from '@/data/profile';
import { WarpLink } from './WarpLink';
import styles from './Hero.module.scss';

// Технологии, которые летают по орбитам вокруг фото
const innerOrbit = ['React', 'Next.js', 'TypeScript'];
const outerOrbit = ['Node.js', 'Vue', 'MongoDB', 'Redux', 'Playwright'];

/** Разбиваем слово на буквы, чтобы каждая «взлетала» со своей задержкой */
function Letters({ text, start = 0, accent = false }: { text: string; start?: number; accent?: boolean }) {
  return (
    <span className={`${styles.word} ${accent ? styles.accent : ''}`} aria-hidden="true">
      {[...text].map((ch, i) => (
        <span key={i} className={styles.letter} style={{ '--i': start + i, '--k': i / Math.max(1, text.length - 1) } as React.CSSProperties}>
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

export function Hero() {

  return (
    <section className={styles.hero} id="top">
      <div className={styles.text}>
        <p className={styles.status}>
          <span className={styles.pulse} aria-hidden="true" />
          Открыта для ваших идей и задач · {profile.city}, {profile.timezone}
        </p>

        <h1 className={styles.title}>
          <span className="visually-hidden">{profile.heroName}</span>
          <Letters text={profile.heroName} accent />
        </h1>

        <p className={styles.role}>
          <span className={styles.roleMark}>{'//'}</span> Сайты и веб-приложения для бизнеса
        </p>
        <p className={styles.tagline}>Создаю интерфейсы, которые хочется трогать, и сервисы, которым можно доверять. Сайты без шаблонов, качественный код, чтобы проект мог расти. Помогу и с отчётами на PostgreSQL. Чита и вся Россия.</p>

        <div className={styles.actions}>
          <WarpLink href="#projects" className={styles.primary} magnetic>
            Смотреть работы
            <span aria-hidden="true">→</span>
          </WarpLink>
          <WarpLink href="#contacts" className={styles.secondary} magnetic>
            Обсудить проект
          </WarpLink>
        </div>
      </div>

      <div className={styles.system} aria-hidden="true">
        <div className={styles.glow} />
        <div className={`${styles.orbit} ${styles.orbitOuter}`}>
          {outerOrbit.map((name, i) => (
            <span
              key={name}
              className={styles.planet}
              style={{ '--a': `${(360 / outerOrbit.length) * i}deg` } as React.CSSProperties}
            >
              <span className={styles.chip}>{name}</span>
            </span>
          ))}
        </div>
        <div className={`${styles.orbit} ${styles.orbitInner}`}>
          {innerOrbit.map((name, i) => (
            <span
              key={name}
              className={styles.planet}
              style={{ '--a': `${(360 / innerOrbit.length) * i + 30}deg` } as React.CSSProperties}
            >
              <span className={styles.chip}>{name}</span>
            </span>
          ))}
        </div>
        {/* фото на первом экране — просим браузер скачать его в первую очередь;
            на телефоне фото маленькое — браузер сам возьмёт лёгкую версию 400×400 вместо 600×600 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.photo}
          src={profile.photo}
          srcSet="/anna-400.webp 400w, /anna.webp 600w"
          sizes="(max-width: 900px) min(184px, 40vw), min(258px, 19vw)"
          alt=""
          width={400}
          height={400}
          fetchPriority="high"
        />
      </div>

      <WarpLink href="#about" className={styles.scrollHint}>
        <span className={styles.mouse} aria-hidden="true" />
        <span>Листайте вниз</span>
      </WarpLink>
    </section>
  );
}
