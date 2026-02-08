import Lang from '@/lib/lang';
import axios from '@/lib/api';
import AboutHero from '@/components/aboutpage/AboutHero';
import AboutTeamSwiper from '@/components/aboutpage/AboutTeamSwiper';
import AboutDetail from '@/components/aboutpage/AboutDetail';
import AboutInfo from '@/components/aboutpage/AboutInfo';

export default async function About() {
  const lang = await Lang();

  const hero = (await axios.get(`about_hero?lang=${lang}`)).data[0];
  const team = (await axios.get(`about_team?lang=${lang}`)).data;
  const resDetail = (await axios.get(`about_parallax_section?lang=${lang}`)).data[0];
  const info = (await axios.get(`about_info_section?lang=${lang}`)).data[0];

  return (
    <div className="About">
      <AboutHero hero={hero} />
      <AboutTeamSwiper team={team} />
      <AboutDetail data={resDetail} />
      <AboutInfo data={info} />
    </div>
  );
}
