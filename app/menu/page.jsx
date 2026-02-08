import Lang from "@/lib/lang";
import axios from "@/lib/api";
import Menu from "@/components/menupage/Menu";

export default async function MenuPage() {
  const lang = await Lang();

  const heading = (await axios.get(`menu_page_heading?lang=${lang}`)).data[0];
  const categories = (await axios.get(`menu_categories?lang=${lang}`)).data;

  return (
    <div className="MenuPage">
      <Menu heading={heading} categories={categories} />
    </div>
  );
}
