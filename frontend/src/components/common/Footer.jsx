import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-navy bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-white">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span>ShopSphere</span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-5 text-white/75">
              Considered objects, architectural homeware, and everyday essentials designed for lasting utility.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Catalog
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-white/70">
              <li><Link to="/products" className="transition-colors hover:text-white">All Products</Link></li>
              <li><Link to="/categories/home-objects" className="transition-colors hover:text-white">Home &amp; Objects</Link></li>
              <li><Link to="/categories/audio-desk" className="transition-colors hover:text-white">Audio &amp; Desk</Link></li>
              <li><Link to="/categories/apparel" className="transition-colors hover:text-white">Fashion</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Account
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-white/70">
              <li><Link to="/login" className="transition-colors hover:text-white">Sign In</Link></li>
              <li><Link to="/register" className="transition-colors hover:text-white">Create Account</Link></li>
              <li><Link to="/account/orders" className="transition-colors hover:text-white">Order History</Link></li>
              <li><Link to="/account/addresses" className="transition-colors hover:text-white">Saved Addresses</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-white/70">
              <li><Link to="/cart" className="transition-colors hover:text-white">Shopping Cart</Link></li>
              <li><Link to="/wishlist" className="transition-colors hover:text-white">Wishlist</Link></li>
              <li><Link to="/checkout" className="transition-colors hover:text-white">Checkout</Link></li>
              <li><Link to="/admin" className="transition-colors hover:text-white">Admin Console</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} ShopSphere. All rights reserved.</p>
          <p>Cash on Delivery &bull; Transparent Inventory &bull; Minimalist Commerce</p>
        </div>
      </div>
    </footer>
  );
}
