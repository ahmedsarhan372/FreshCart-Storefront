import { Link, NavLink, Outlet } from "react-router";
import { Heart, Leaf, LogOut, Search, ShoppingBag, UserRound } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useCart, useWishlist } from "../../hooks/useCommerce";
export function Header() {
  const { user, signOut } = useAuth(),
    cart = useCart(),
    wish = useWishlist(),
    [q, setQ] = useState("");
  const count = cart.data?.products?.reduce((n, x) => n + x.count, 0) || 0;
  return (
    <>
      <div className="topbar">
        A little good in every day <span>✳</span>
        <b> Free delivery over EGP 1,000</b>
      </div>
      <header className="header wrap">
        <Link to="/" className="logo">
          <span className="logo-icon">
            <Leaf size={19} />
          </span>
          freshcart<span className="green">.</span>
        </Link>
        <form
          className="searchbar"
          onSubmit={(e) => {
            e.preventDefault();
            location.hash = `#/products?keyword=${encodeURIComponent(q)}`;
          }}
        >
          <Search size={18} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search good things…"
          />
          <button aria-label="Search">
            <Search size={16} />
          </button>
        </form>
        <div className="head-actions">
          <Link to={user ? "/account" : "/login"} className="head-link">
            <UserRound size={19} />
            <span>{user?.name?.split(" ")[0] || "Account"}</span>
          </Link>
          <Link to="/wishlist" className="head-icon" aria-label="Wishlist">
            <Heart size={20} />
            {wish.data && wish.data.length > 0 && <i>{wish.data.length}</i>}
          </Link>
          <Link to="/cart" className="cart-pill">
            <ShoppingBag size={18} />
            <span>Cart</span>
            <b>{count}</b>
          </Link>
          {user && (
            <button className="head-icon" onClick={() => signOut()} title="Sign out">
              <LogOut size={18} />
            </button>
          )}
        </div>
      </header>
      <nav className="nav">
        <div className="wrap nav-inner">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/products">Shop all</NavLink>
          <NavLink to="/categories">Categories</NavLink>
          <NavLink to="/brands">Brands</NavLink>
          <NavLink to="/orders">Your orders</NavLink>
          <NavLink to="/change-password">Account settings</NavLink>
          <span className="nav-note">
            Thoughtful finds, delivered fresh <span>✳</span>
          </span>
        </div>
      </nav>
    </>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-main">
        <div>
          <Link to="/" className="logo">
            <span className="logo-icon">
              <Leaf size={19} />
            </span>
            freshcart<span className="green">.</span>
          </Link>
          <p>
            Good things for your everyday.
            <br />
            Picked with care, delivered with a smile.
          </p>
        </div>
        <div>
          <b>Explore</b>
          <Link to="/products">Shop all</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/brands">Brands</Link>
        </div>
        <div>
          <b>Your FreshCart</b>
          <Link to="/wishlist">Saved items</Link>
          <Link to="/cart">Shopping cart</Link>
          <Link to="/orders">Order history</Link>
        </div>
        <div className="footer-news">
          <b>A note from us, now and then.</b>
          <p>Little surprises and good things first.</p>
          <Link to="/register" className="button button-light">
            Join our list →
          </Link>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 FreshCart. Made with a little extra care. ✳</span>
        <span>Cash or card · Cairo, Egypt</span>
      </div>
    </footer>
  );
}
export default function SiteShell() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
