import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { fetchCategories, fetchProducts } from '../../services/catalogService';
import ProductGrid from '../../components/common/ProductGrid';
import Button from '../../components/ui/Button';
import ErrorState from '../../components/ui/ErrorState';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [newest, setNewest] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { isAuthenticated } = useAuth();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const loadHomeData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [cats, featRes, newRes, topRes] = await Promise.all([
        fetchCategories(),
        fetchProducts({ featured: 'true', limit: 4 }),
        fetchProducts({ sort: 'newest', limit: 4 }),
        fetchProducts({ sort: 'rating', limit: 4 }),
      ]);
      setCategories(cats);
      setFeatured(featRes.products);
      setNewest(newRes.products);
      setBestSellers(topRes.products);
    } catch (err) {
      setError(err.message || 'Unable to load storefront catalog.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHomeData();
  }, [loadHomeData]);

  const handleWishlistToggle = async (product) => {
    if (!isAuthenticated) {
      showToast({ title: 'Sign in to save items to your wishlist', variant: 'info' });
      navigate('/login');
      return;
    }
    try {
      const added = await toggleWishlist(product.id);
      showToast({
        title: added ? `Saved ${product.name}` : `Removed ${product.name} from wishlist`,
        variant: 'success',
      });
    } catch (err) {
      showToast({ title: err.message || 'Could not update wishlist', variant: 'error' });
    }
  };

  const heroProducts = featured.slice(0, 2);

  return (
    <div>
      {/* Editorial Hero */}
      <section className="border-b border-hero-border bg-hero-beige">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-hero-brown-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-hero-brown" aria-hidden="true" />
              Winter Collection 2026
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-hero-brown sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Quiet essentials for home, desk, and daily carry.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-hero-brown-soft sm:text-base">
              Thoughtfully proportioned objects crafted from stoneware, anodized aluminum, and natural textiles—built to age cleanly with everyday use.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/products">
                <Button variant="warm" size="lg">
                  Explore Catalog
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/categories/home-objects">
                <Button variant="warmOutline" size="lg">
                  Home &amp; Objects
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {heroProducts.length > 0 ? (
                heroProducts.map((item) => (
                  <Link
                    key={item.id}
                    to={`/products/${item.id}`}
                    className="aspect-[4/5] overflow-hidden rounded-md border border-hero-border bg-hero-beige-deep transition-colors hover:border-hero-brown-soft"
                  >
                    <img
                      src={item.images?.[0]?.imageUrl || '/images/products/ceramic-vessel.jpg'}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </Link>
                ))
              ) : (
                <>
                  <div className="aspect-[4/5] rounded-md border border-hero-border bg-hero-beige-deep" />
                  <div className="aspect-[4/5] rounded-md border border-hero-border bg-hero-beige-deep" />
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {error && (
        <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <ErrorState description={error} onRetry={loadHomeData} />
        </div>
      )}

      {/* Featured Categories */}
      <section className="border-b border-border bg-surface-light/65">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between border-b border-border pb-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-navy">
                Browse by Category
              </h2>
              <p className="mt-1 text-xs text-ink-secondary">
                Focused collections across living, workspace, and wardrobe.
              </p>
            </div>
            <Link
              to="/products"
              className="text-xs font-medium text-brand underline-offset-4 hover:underline"
            >
              View all products
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/categories/${category.slug}`}
                className="group rounded-md border border-border bg-surface p-5 transition-colors hover:border-brand/50"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-navy transition-colors group-hover:text-brand">
                    {category.name}
                  </h3>
                  <ArrowRight className="h-4 w-4 text-ink-secondary transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-2 text-xs leading-5 text-ink-secondary">{category.description}</p>
                <p className="mt-4 text-[11px] font-medium uppercase tracking-wider text-accent tabular-nums">
                  {category.productCount} products
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Collection */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between border-b border-border pb-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-navy">
              Curated Collection
            </h2>
            <p className="mt-1 text-xs text-ink-secondary">
              Signature pieces selected for balance of material and form.
            </p>
          </div>
          <Link
            to="/products"
            className="text-xs font-medium text-brand underline-offset-4 hover:underline"
          >
            Shop all
          </Link>
        </div>
        <div className="mt-6">
          <ProductGrid
            products={featured}
            loading={loading}
            isWishlisted={isWishlisted}
            onWishlistToggle={handleWishlistToggle}
          />
        </div>
      </section>

      {/* New Arrivals */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between border-b border-border pb-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-navy">New Arrivals</h2>
              <p className="mt-1 text-xs text-ink-secondary">
                Latest releases across our seasonal edit.
              </p>
            </div>
            <Link
              to="/products?sort=newest"
              className="text-xs font-medium text-brand underline-offset-4 hover:underline"
            >
              View newest
            </Link>
          </div>
          <div className="mt-6">
            <ProductGrid
              products={newest}
              loading={loading}
              isWishlisted={isWishlisted}
              onWishlistToggle={handleWishlistToggle}
            />
          </div>
        </div>
      </section>

      {/* Editorial Promo Band */}
      <section className="mx-auto max-w-7xl px-4 pt-14 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-lg border border-navy bg-navy p-8 text-white sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <span className="inline-block rounded bg-highlight px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
              Seasonal Offer
            </span>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-white">
              Save 15% on orders above $150 with code WINTER15
            </h2>
            <p className="mt-1.5 text-sm text-white/75">
              Complimentary shipping on qualifying orders with reliable Cash on Delivery checkout.
            </p>
          </div>
          <Link to="/products" className="shrink-0">
            <Button variant="warmOutline" size="lg">
              Browse Eligible Items
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="mx-auto max-w-7xl px-4 py-10 pb-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between border-b border-border pb-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-navy">Best Sellers</h2>
            <p className="mt-1 text-xs text-ink-secondary">Top rated designs from our catalog.</p>
          </div>
          <Link
            to="/products?sort=rating"
            className="text-xs font-medium text-brand underline-offset-4 hover:underline"
          >
            Top rated
          </Link>
        </div>
        <div className="mt-6">
          <ProductGrid
            products={bestSellers}
            loading={loading}
            isWishlisted={isWishlisted}
            onWishlistToggle={handleWishlistToggle}
          />
        </div>
      </section>
    </div>
  );
}
