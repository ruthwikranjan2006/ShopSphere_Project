import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/format';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';
import LoadingSpinner from '../../components/ui/LoadingState';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';

export default function WishlistPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { wishlist, loading, removeItem, moveToCart } = useWishlist();
  const { showToast } = useToast();

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          icon={Heart}
          title="Sign in to view your wishlist"
          description="Save your favorite products and move them directly to your cart anytime."
          actionLabel="Sign In"
          onAction={() => navigate('/login')}
        />
      </div>
    );
  }

  const handleMoveToCart = async (entry) => {
    try {
      await moveToCart(entry.productId);
      showToast({ title: `Moved ${entry.product.name} to cart`, variant: 'success' });
    } catch (err) {
      showToast({ title: err.message || 'Unable to move item to cart', variant: 'error' });
    }
  };

  const handleRemove = async (entry) => {
    try {
      await removeItem(entry.productId);
      showToast({ title: 'Removed from wishlist', variant: 'info' });
    } catch (err) {
      showToast({ title: err.message || 'Unable to remove item', variant: 'error' });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-navy">Wishlist</h1>
        <p className="mt-1.5 text-sm text-ink-secondary tabular-nums">
          {wishlist.items.length} saved {wishlist.items.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading wishlist..." />
      ) : wishlist.items.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={Heart}
            title="Your wishlist is empty"
            description="Save pieces while browsing to revisit or move them to your cart later."
            actionLabel="Explore Catalog"
            onAction={() => navigate('/products')}
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.items.map((entry) => {
            const p = entry.product;
            const inStock = p.stockQuantity > 0 && p.status === 'PUBLISHED';
            const unitPrice = p.discountPrice ?? p.price;
            return (
              <div
                key={entry.id}
                className="flex flex-col justify-between rounded-lg border border-border bg-surface p-4 transition-colors hover:border-brand/40"
              >
                <div>
                  <Link
                    to={`/products/${p.id}`}
                    className="block aspect-[4/5] overflow-hidden rounded-md border border-border bg-surface-muted"
                  >
                    <img
                      src={p.imageUrl || '/images/products/ceramic-vessel.jpg'}
                      alt={p.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="mt-4 flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-accent">
                        {p.category?.name}
                      </p>
                      <Link
                        to={`/products/${p.id}`}
                        className="mt-0.5 block text-sm font-semibold text-navy hover:text-brand hover:underline"
                      >
                        {p.name}
                      </Link>
                    </div>
                    <span className="text-sm font-semibold text-navy tabular-nums">
                      {formatCurrency(unitPrice)}
                    </span>
                  </div>
                  <div className="mt-2">
                    <Badge plain tone={inStock ? 'success' : 'danger'}>
                      {inStock ? 'In stock' : 'Unavailable'}
                    </Badge>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                  <Button
                    fullWidth
                    size="sm"
                    disabled={!inStock}
                    onClick={() => handleMoveToCart(entry)}
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Move to Cart
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    aria-label={`Remove ${p.name} from wishlist`}
                    onClick={() => handleRemove(entry)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
