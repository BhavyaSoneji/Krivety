import { Link, useParams } from 'react-router';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { BlurFade } from '@/components/ui/BlurFade';
import SplitText from '@/components/ui/SplitText';
import { Tooltip } from '@/components/ui/Tooltip';
import {
  formatPrice,
  getProductBySlug,
  imageUrl,
  primaryImage,
  priceRange,
  variantLabel,
} from '@/data/catalog';

export function Product() {
  const { slug = '' } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="wrap py-24">
        <h1 className="display text-4xl">Product not found.</h1>
        <Link to="/collections" className="mt-6 inline-block text-sm text-blue underline">Back to collections</Link>
      </div>
    );
  }

  const range = priceRange(product);

  return (
    <div className="wrap py-12 md:py-20">
      <nav className="eyebrow-text flex flex-wrap gap-2">
        <Link to="/collections" className="hover:text-blue">Collections</Link>
        <span>/</span>
        <Link to={`/collections/${product.category_id}`} className="hover:text-blue">{product.category_path}</Link>
      </nav>

      <div className="mt-10 grid gap-12 md:grid-cols-2">
        <BlurFade inView duration={0.7}>
          <div className="bg-tile">
            <img
              src={imageUrl(product.primary_image ?? primaryImage(product, 'large'))}
              alt={product.name}
              className="mx-auto aspect-square w-full object-contain p-10"
            />
          </div>
        </BlurFade>

        <div>
          <Eyebrow>{product.sku}</Eyebrow>
          <SplitText
            text={product.name}
            tag="h1"
            className="display mt-4 text-5xl md:text-6xl"
            splitType="words"
            textAlign="left"
          />
          <p className="eyebrow-text mt-4">{product.product_type}</p>

          {range && (
            <Tooltip content="MRP as printed in the source catalogue.">
              <p className="mt-8 text-lg tabular-nums">
                {range.min === range.max ? formatPrice(range.min) : `${formatPrice(range.min)} – ${formatPrice(range.max)}`}
              </p>
            </Tooltip>
          )}

          {product.options?.length > 0 && (
            <div className="mt-10 space-y-6">
              {product.options.map((option) => (
                <div key={option.name}>
                  <p className="eyebrow-text">{option.name}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {option.values.map((value) => (
                      <Tooltip key={value} content={`${option.name}: ${value} — name from the generated catalogue.`}>
                        <span className="cursor-help border border-ink/15 px-3 py-1.5 text-xs">{value}</span>
                      </Tooltip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {product.variants?.length > 0 && (
            <div className="mt-10">
              <p className="eyebrow-text">Variants · {product.variants.length}</p>
              <ul className="mt-3 divide-y divide-ink/10 text-sm">
                {product.variants.slice(0, 8).map((variant) => (
                  <li key={variant.sku} className="flex justify-between gap-4 py-2">
                    <span>{variantLabel(variant) || variant.sku}</span>
                    <span className="tabular-nums">{formatPrice(variant.price?.mrp ?? null)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
