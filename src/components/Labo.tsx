import { assetPath } from '@/lib/asset';
import { visibleLabo, type LabItem } from '@/content/work';
import styles from './Labo.module.css';

// Projets personnels & académiques : présentation directe avec captures réelles des démos en ligne
export default function Labo() {
  const data = visibleLabo.filter((item) => item.area === 'data');
  const dataFeatured = data.filter((item) => item.image);
  const dataList = data.filter((item) => !item.image);
  const rest = visibleLabo.filter((item) => item.area !== 'data');
  const featured = rest.filter((item) => item.image);
  const others = rest.filter((item) => !item.image);

  return (
    <div id="projets" className={styles.labo}>
      <div className={styles.head} data-reveal>
        <h3 className={styles.title}>Projets personnels &amp; académiques</h3>
        <p className={styles.note}>D’abord mes projets data &amp; IA, puis des démos web en ligne avec code source public, et des travaux d’architecture et d’infrastructure.</p>
      </div>

      <h4 className={styles.subHeading} data-reveal>Data &amp; IA</h4>
      <div className={styles.projects}>{dataFeatured.map(card)}</div>
      {dataList.length > 0 && (
        <ul className={`${styles.plainList} ${styles.dataList}`} data-reveal>
          {dataList.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong> — {item.line}
              {item.stack && item.stack.length > 0 && (
                <span className={`mono ${styles.projectStack}`}> ({item.stack.join(', ')})</span>
              )}
              {item.code && (
                <>
                  {' '}
                  <a href={item.code} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
                    Code
                  </a>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      <h4 className={styles.subHeading} data-reveal>Web</h4>
      <div className={styles.projects}>
        {featured.map(card)}
      </div>


      {others.length > 0 && (
        <div className={styles.others} data-reveal>
          <h4 className={styles.subHeading}>Autres travaux (architecture &amp; infra)</h4>
          <ul className={styles.plainList}>
            {others.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong> — {item.line}
                {item.stack && item.stack.length > 0 && (
                  <span className={`mono ${styles.projectStack}`}> ({item.stack.join(', ')})</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function card(project: LabItem) {
  return (
    <article key={project.name} className={styles.project} data-reveal>
      <div className={styles.projectHead}>
        <h4 className={styles.projectName}>{project.name}</h4>
        <div className={styles.projectLinks}>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              Démo
            </a>
          )}
          {project.code && (
            <a href={project.code} target="_blank" rel="noopener noreferrer">
              Code
            </a>
          )}
        </div>
      </div>

      <p className={styles.projectDesc}>
        {project.line}
        {project.stack && project.stack.length > 0 && (
          <span className={`mono ${styles.projectStack}`}> ({project.stack.join(', ')})</span>
        )}
      </p>

      {project.image && (
        <a
          href={project.demo ?? project.code}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.shotLink}
          aria-label={`Ouvrir ${project.name} (nouvel onglet)`}
        >
          <img
            src={assetPath(project.image)}
            alt={`Capture d’écran de ${project.name}`}
            width={1280}
            height={800}
            className={styles.shot}
            loading="lazy"
          />
        </a>
      )}
    </article>
  );
}
