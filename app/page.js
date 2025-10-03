import Header from '@/components/Header';
import ProfileCard from '@/components/ProfileCard';
import SkillsList from '@/components/SkillsList';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main style={{ maxWidth: 900, margin: '0 auto', padding: '40px 20px' }}>
      <Header />
      <ProfileCard />
      <SkillsList />
      <Footer />
    </main>
  );
}
