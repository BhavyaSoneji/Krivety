import { Link, useParams } from 'react-router';
import { Eyebrow } from '@/components/ui/Eyebrow';
import SplitText from '@/components/ui/SplitText';
import { ProductCard } from '@/components/ui/ProductCard';
import { getCategory, productsInBranch } from '@/data/catalog';

export function Series() {
  const { categoryId = '' } = useParams();
  const category = getCategory(categoryId);
  const products = category ? productsInBranch(category.id) : [];

  if (!category) {
    return (
      <div className="wrap py-24">
        <h1 className="display text-4xl">Series not found.</h1>
        <Link to="/collections" className="mt-6 inline-block text-sm text-blue underline">Back to collections</Link>
      </div>
    );
  }

  return (
    <div className="wrap py-16 md:py-24">
      <Eyebrow>Collection</Eyebrow>
      <SplitText
        text={category.name}
        tag="h1"
        className="display mt-5 text-5xl md:text-7xl"
        splitType="words"
        textAlign="left"
      />
      <p className="eyebrow-text mt-4">{products.length} pieces</p>

      {category.set_offer && (
        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-4 border-t border-blue/30 pt-5">
          <div>
            <span className="eyebrow-text text-blue">Bath Sets</span>
            <p className="mt-2 font-display text-2xl">{category.set_offer.name}</p>
          </div>
          <p className="text-sm">{category.set_offer.currency} {category.set_offer.price}</p>
        </div>
      )}

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
