export default function SkillsList() {
  const skills = ['JavaScript', 'React', 'Next.js'];
  return (
    <section style={{ textAlign: 'center', marginTop: '20px' }}>
      <h3>Skills</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {skills.map(skill => <li key={skill}>{skill}</li>)}
      </ul>
    </section>
  );
}
