import HomeSlider from "@/components/homepage/HomeSlider";
import OurSpecials from "@/components/homepage/OurSpecials";
import AboutUs from "@/components/homepage/AboutUs";
import Lang from "@/lib/lang";
import axios from "@/lib/api";

export default async function HomePage() {
  const lang = await Lang();

  const slider = (await axios.get(`homepage_slider?lang=${lang}`)).data;
  const specialsHeading = (await axios.get(`homepage_our_specials_heading?lang=${lang}`)).data;
  const specials = (await axios.get(`homepage_our_specials?lang=${lang}`)).data;
  const about = (await axios.get(`homepage_about_us?lang=${lang}`)).data;

  return (
    <div>
      <HomeSlider data={slider} />
      <OurSpecials heading={specialsHeading[0]} data={specials} />
      <AboutUs data={about[0]} />
    </div>
  );
}
