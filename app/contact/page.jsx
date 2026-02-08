import Contact from "@/components/contactpage/Contact";
import Lang from "@/lib/lang";
import axios from "@/lib/api";

export default async function ContactPage() {
  const lang = await Lang();
  const data = (await axios.get(`contactpage_lable?lang=${lang}`)).data;

  return <Contact data={data[0]} />;
}
