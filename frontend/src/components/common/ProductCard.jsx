import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { formatCurrency } from '../../utils/format';

export default function ProductCard({ product, isWishlisted = false, onWishlistToggle }) {
  const hasDiscount =
    product.discountPrice !== null &&
    product.discountPrice !== undefined &&
    product.discountPrice < product.price;
  const outOfStock = product.stockQuantity <= 0;
  const imageSrc =
    product.images?.[0]?.imageUrl || product.image || '/images/products/ceramic-vessel.jpg';
  const categoryName = product.category?.name || product.category || '';

  return (
    <article className="group flex flex-col rounded-lg border border-border bg-surface p-3 transition-colors hover:border-brand/40">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-surface-muted">
        <Link to={`/products/${product.id}`} className="block h-full w-full">
          <img
            src={imageSrc}
            alt={product.images?.[0]?.altText || product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {outOfStock ? (
          <span className="absolute left-3 top-3 rounded border border-border bg-surface/95 px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
            Out of stock
          </span>
        ) : hasDiscount ? (
          <span className="absolute left-3 top-3 rounded bg-highlight px-2 py-0.5 text-[11px] font-semibold text-white">
            Sale
          </span>
        ) : null}

        {onWishlistToggle && (
          <button
            type="button"
            onClick={() => onWishlistToggle(product)}
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${
              isWishlisted
                ? 'border-accent/40 bg-accent-soft text-accent'
                : 'border-border bg-surface/95 text-ink-secondary hover:border-brand/40 hover:text-brand'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${isWishlisted ? 'fill-accent text-accent' : ''}`}
              strokeWidth={1.75}
            />
          </button>
        )}
      </div>

      <div className="mt-3.5 flex flex-1 flex-col justify-between gap-2 px-0.5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-accent">
            {categoryName}
          </p>
          <h3 className="mt-0.5 text-sm font-medium text-ink transition-colors group-hover:text-brand">
            <Link to={`/products/${product.id}`} className="underline-offset-4 hover:underline">
              {product.name}
            </Link>
          </h3>
        </div>

        <div className="mt-1 flex items-center justify-between">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-sm font-semibold text-navy">
              {formatCurrency(hasDiscount ? product.discountPrice : product.price)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-ink-secondary line-through">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          {product.rating > 0 && (
            <div className="flex items-center gap-1 text-xs text-ink-secondary tabular-nums">
              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
              <span>{Number(product.rating).toFixed(1)}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
