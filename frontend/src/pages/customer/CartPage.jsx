import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/format';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import LoadingSpinner from '../../components/ui/LoadingState';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

export default function CartPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { cart, loading, updateQuantity, removeItem } = useCart();
  const { showToast } = useToast();

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          icon={ShoppingBag}
          title="Sign in to view your cart"
          description="Your shopping cart is saved securely to your ShopSphere account."
          actionLabel="Sign In"
          onAction={() => navigate('/login')}
        />
      </div>
    );
  }

  const handleQty = async (entry, delta) => {
    const nextQty = entry.quantity + delta;
    if (nextQty < 1) return;
    try {
      await updateQuantity(entry.productId, nextQty);
    } catch (err) {
      showToast({ title: err.message || 'Unable to update quantity', variant: 'error' });
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeItem(productId);
      showToast({ title: 'Item removed from cart', variant: 'info' });
    } catch (err) {
      showToast({ title: err.message || 'Unable to remove item', variant: 'error' });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-navy">Shopping Cart</h1>
        <p className="mt-1.5 text-sm text-ink-secondary tabular-nums">
          {cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'} in your bag
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading cart..." />
      ) : cart.items.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={ShoppingBag}
            title="Your cart is empty"
            description="Browse the catalog to add considered objects and essentials."
            actionLabel="Browse Products"
            onAction={() => navigate('/products')}
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="divide-y divide-border border-b border-border lg:col-span-8">
            {cart.items.map((entry) => (
              <div key={entry.id} className="flex gap-5 py-6 first:pt-0">
                <Link
                  to={`/products/${entry.productId}`}
                  className="h-28 w-22 shrink-0 overflow-hidden rounded-md border border-border bg-surface-muted"
                >
                  <img
                    src={entry.product.imageUrl || '/images/products/ceramic-vessel.jpg'}
                    alt={entry.product.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        to={`/products/${entry.productId}`}
                        className="block text-sm font-semibold text-navy hover:text-brand hover:underline"
                      >
                        {entry.product.name}
                      </Link>
                      <p className="mt-0.5 font-mono text-xs text-ink-secondary">
                        {entry.product.sku} &bull; {formatCurrency(entry.unitPrice)} each
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-navy tabular-nums">
                      {formatCurrency(entry.lineTotal)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-md border border-border bg-surface">
                      <button
                        type="button"
                        onClick={() => handleQty(entry, -1)}
                        disabled={entry.quantity <= 1}
                        aria-label="Decrease quantity"
                        className="flex h-8 w-8 items-center justify-center text-ink-secondary hover:bg-surface-light hover:text-navy disabled:opacity-40"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-medium text-ink tabular-nums">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQty(entry, 1)}
                        disabled={entry.quantity >= entry.product.stockQuantity}
                        aria-label="Increase quantity"
                        className="flex h-8 w-8 items-center justify-center text-ink-secondary hover:bg-surface-light hover:text-navy disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemove(entry.productId)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-danger"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-lg border border-border bg-surface-light/60 p-6">
              <h2 className="text-base font-semibold text-navy">Order Summary</h2>

              <dl className="mt-5 space-y-3 border-b border-border pb-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-secondary">Subtotal</dt>
                  <dd className="font-medium text-ink tabular-nums">
                    {formatCurrency(cart.subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-secondary">Shipping</dt>
                  <dd className="font-medium text-accent tabular-nums">
                    {cart.shippingCost === 0 ? 'Free' : formatCurrency(cart.shippingCost)}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-navy">Total</span>
                <span className="text-lg font-semibold text-navy tabular-nums">
                  {formatCurrency(cart.total)}
                </span>
              </div>

              <p className="mt-2 text-xs text-ink-secondary">
                Free shipping on orders of $150 or more. Apply coupons at checkout.
              </p>

              <Link to="/checkout" className="mt-6 block">
                <Button fullWidth size="lg">
                  Proceed to Checkout
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
