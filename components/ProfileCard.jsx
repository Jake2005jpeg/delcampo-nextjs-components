import styles from './ProfileCard.module.css';

export default function ProfileCard() {
  return (
    <div className={styles.card}>
      <img
        src="https://picsum.photos/200"
        alt="Profile"
        className={styles.avatar}
      />
      <h3>Jake Del Campo</h3>
      <p>Age: 19</p>
      <p>A BSIT Student from HCDC</p>
    </div>
  );
}
