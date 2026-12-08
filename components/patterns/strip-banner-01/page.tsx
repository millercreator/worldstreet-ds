import { CART, CODE, DELIVERY, NOTICE, PROMOS } from "@/components/patterns/strip-banner-01/strip-banner-01-data";
import { CartStrip, CodeStrip, DeliveryStrip, NoticeStrip, PromoStrip } from "@/components/patterns/strip-banner-01/strip-banners";

export default function Page() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-stack-md p-card">
      <NoticeStrip {...NOTICE} />
      {PROMOS.map((promo) => (
        <PromoStrip key={promo.title} {...promo} />
      ))}
      <CodeStrip {...CODE} />
      <DeliveryStrip {...DELIVERY} />
      <CartStrip {...CART} />
    </main>
  );
}
