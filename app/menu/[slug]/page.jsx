import axios from "@/lib/api";
import Lang from "@/lib/lang";
import MenuWithSearch from "@/components/menupage/MenuWithSearch";

export default async function MenuCategoryPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const lang = await Lang();

  const headingRes = await axios.get(`/menu_page_heading?lang=${lang}`);
  const itemsRes = await axios.get(`/menu_items?category=${slug}&lang=${lang}`);

  const heading = headingRes.data[0];
  const allItems = itemsRes.data;

  return (
    <main>
      <MenuWithSearch heading={heading} items={allItems} />
    </main>
  );
}
