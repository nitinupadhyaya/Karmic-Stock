import styles from './PuzzleAnimation.module.css';

const PuzzleSVG = () => (
  <svg viewBox="0 0 600 350" width="600" height="350">
  {/* Puzzle pieces */}
  <rect className={styles.puzzle1} x={0} y={0} width={85} height={85} rx={18} fill="#ffbe76"/>
  <rect className={styles.puzzle2} x={0} y={0} width={85} height={85} rx={18} fill="#82589f"/>
  <rect className={styles.puzzle3} x={0} y={0} width={85} height={85} rx={18} fill="#ff793f"/>
  <rect className={styles.puzzle4} x={0} y={0} width={85} height={85} rx={18} fill="#82589f"/>

  {/* Custom person SVG path example */}
  <path
    className={`${styles.person} ${styles.person1}`}
    fill="#c44569"
    d="M12 4c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 7c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm-1 1h2v6h-2v-6z"
    transform="translate(100 140)"
  />
  {/* Repeat similar for other people with their styles and transforms */}
</svg>

);

export default PuzzleSVG;
