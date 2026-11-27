import { visibleLabo } from '@/content/work';
import styles from './Labo.module.css';

// Le labo : projets personnels, présentés comme une liste éditoriale
export default function Labo() {
  return (
    <div className={styles.labo}>
      <div className={styles.head} data-reveal>
        <h3 className={styles.title}>Projets personnels</h3>
        <p className={styles.note}>Réalisés en dehors de l’alternance, pour apprendre une technologie ou tester une idée.</p>
      </div>
      <ul className={styles.list}>
        {visibleLabo.map((item) => (
          <li key={item.name} className={styles.row} data-reveal>
            <span className={styles.name}>{item.name}</span>
            <span className={styles.kind}>{item.kind}</span>
            <span className={styles.line}>
              {item.line}
              {(item.demo || item.code) && (
                <span className={styles.links}>
                  {item.demo && (
                    <a href={item.demo} target="_blank" rel="noopener noreferrer" aria-label={`Démo de ${item.name} (nouvel onglet)`}>
                      Démo
                    </a>
                  )}
                  {item.code && (
                    <a href={item.code} target="_blank" rel="noopener noreferrer" aria-label={`Code de ${item.name} sur GitHub (nouvel onglet)`}>
                      Code
                    </a>
                  )}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
