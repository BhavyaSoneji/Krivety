import { Eyebrow } from '@/components/ui/Eyebrow';
import SplitText from '@/components/ui/SplitText';
import { catalog, rootCategories } from '@/data/catalog';

export function About() {
  return (
    <div className="wrap py-16 md:py-24">
      <Eyebrow>The house</Eyebrow>
      <SplitText
        text="Bath accessories, considered."
        tag="h1"
        className="display mt-5 max-w-3xl text-5xl md:text-7xl"
        splitType="words"
        textAlign="left"
      />
      <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink/60">
        KRIVETY is a bath accessories and hardware brand. This catalogue covers {catalog.products.length} products,
        {catalog.catalog.counts?.variants ?? 0} variants and {rootCategories().length} root categories, with MRP prices shown
        openly. The source data, image renditions and price sheets live in the generated catalogue shipped with this
        project.
      </p>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/60">
        Shree Hari Enterprise · Rajkot 360022, Gujarat, India.
      </p>
    </div>
  );
}
