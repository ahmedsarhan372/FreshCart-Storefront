import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Heart,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
  Truck,
} from "lucide-react";
import {
  useProducts,
  useProduct,
  useCategories,
  useCategory,
  useCategoryProducts,
  useBrands,
  useBrand,
  useBrandProducts,
} from "../hooks/useCatalog";
import { useCart, useOrders, useWishlist } from "../hooks/useCommerce";
import { useAuth } from "../hooks/useAuth";
import { createCashOrder, createCheckoutSession, clearCart } from "../api/commerce.api";
import { errorMessage } from "../api/client";
import { keys } from "../api/queryKeys";
import ProductCard from "../components/ui/ProductCard";
import { EmptyState, ErrorState, LoadingGrid } from "../components/ui/Feedback";
interface CheckoutFields {
  details: string;
  city: string;
  phone: string;
}
function Heading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}
function Crumb({ items }: { items: string[] }) {
  return (
    <div className="breadcrumbs">
      <Link to="/">Home</Link>
      {items.map((x, i) => (
        <span key={i}>
          <ChevronRight size={13} />
          {i === items.length - 1 ? x : <span>{x}</span>}
        </span>
      ))}
    </div>
  );
}
export function HomePage() {
  const p = useProducts("?limit=8&sort=-ratingsAverage"),
    c = useCategories(),
    b = useBrands();
  return (
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            YOUR EVERYDAY, UPGRADED
          </div>
          <h1>
            Good things.
            <br />
            <em>Great prices.</em>
          </h1>
          <p>
            Thoughtfully picked favorites for your home, your routine, and all the little moments in
            between.
          </p>
          <Link to="/products" className="button button-green">
            Explore the collection ↗
          </Link>
          <div className="hero-proof">
            <div className="avatar-stack">
              <span>👩🏽</span>
              <span>👨🏻</span>
              <span>👩🏼</span>
              <b>+</b>
            </div>
            <div>
              <strong>Loved by 20,000+ shoppers</strong>
              <small>and counting every day</small>
            </div>
            <span className="proof-stars">★★★★★</span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85"
            alt="Fresh produce and thoughtfully chosen goods"
          />
          <span className="hero-sticker">
            FRESH
            <br />
            <b>GOOD STUFF</b> ✳
          </span>
          <div className="hero-floating">
            <span>✳</span>
            <div>
              <b>Everyday finds,</b>
              <br />a little more delightful
            </div>
          </div>
          <span className="hero-index">01 — 03</span>
        </div>
      </section>
      <div className="wrap perks">
        <div>
          <Truck />
          <span>
            <b>Free delivery</b>
            <small>On orders over EGP 1,000</small>
          </span>
        </div>
        <div>
          <PackageCheck />
          <span>
            <b>Easy returns</b>
            <small>30 days, no fuss</small>
          </span>
        </div>
        <div>
          <ShieldCheck />
          <span>
            <b>Pay your way</b>
            <small>Cash or card, your choice</small>
          </span>
        </div>
        <div>
          <Check />
          <span>
            <b>Good stuff only</b>
            <small>Picked with care, always</small>
          </span>
        </div>
      </div>
      <section className="wrap section">
        <Heading
          eyebrow="A LITTLE BIT OF EVERYTHING"
          title={
            <>
              Shop by <em>category.</em>
            </>
          }
        >
          <Link className="text-link" to="/categories">
            Browse all categories →
          </Link>
        </Heading>
        {c.isPending ? (
          <div className="category-grid">
            {Array.from({ length: 6 }, (_, i) => (
              <div className="skeleton category-skeleton" key={i} />
            ))}
          </div>
        ) : c.isError ? (
          <ErrorState message={errorMessage(c.error)} />
        ) : (
          <div className="category-grid">
            {c.data?.slice(0, 6).map((x, i: number) => (
              <Link
                className={`category-tile tone-${i % 6}`}
                key={x._id}
                to={`/categories/${x._id}`}
              >
                <div>
                  <span>✿</span>
                  <h3>{x.name}</h3>
                  <small>Explore collection →</small>
                </div>
                <img src={x.image} alt={x.name} />
              </Link>
            ))}
          </div>
        )}
      </section>
      <section className="deal-strip">
        <div className="deal-copy">
          <span className="eyebrow">THE LITTLE TREAT EVENT</span>
          <h2>
            Some good things
            <br />
            are <em>30% off.</em>
          </h2>
          <p>A little moment to treat yourself. Limited time, no overthinking.</p>
          <Link className="button button-light" to="/products">
            Find your favorite →
          </Link>
        </div>
        <div className="deal-art">
          <img
            src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80"
            alt="A special collection"
          />
          <span>
            A LITTLE
            <br />
            <b>EXTRA</b>
            <br />
            FOR YOU ✳
          </span>
        </div>
      </section>
      <section className="wrap section">
        <Heading
          eyebrow="THE GOOD STUFF, RIGHT HERE"
          title={
            <>
              A few <em>favorites.</em>
            </>
          }
        >
          <Link className="text-link" to="/products">
            Shop all products →
          </Link>
        </Heading>
        {p.isPending ? (
          <LoadingGrid />
        ) : p.isError ? (
          <ErrorState message={errorMessage(p.error)} />
        ) : (
          <div className="product-grid">
            {p.data?.slice(0, 8).map((x) => (
              <ProductCard key={x._id} product={x} />
            ))}
          </div>
        )}
      </section>
      <section className="wrap brands-section">
        <Heading
          eyebrow="GOOD COMPANY"
          title={
            <>
              Brands we <em>believe in.</em>
            </>
          }
        >
          <Link className="text-link" to="/brands">
            Meet them all →
          </Link>
        </Heading>
        <div className="brand-list">
          {b.data?.slice(0, 10).map((x) => (
            <Link to={`/brands/${x._id}`} key={x._id} className="brand-chip">
              {x.image && <img src={x.image} alt="" />}
              {x.name} ↗
            </Link>
          ))}
        </div>
      </section>
      <section className="newsletter wrap">
        <div>
          <span className="eyebrow">A GOOD EMAIL, ONCE IN A WHILE</span>
          <h2>
            Let the good stuff
            <br />
            come to <em>you.</em>
          </h2>
          <p>New finds, little surprises, and a warm hello from us.</p>
        </div>
        <Link to="/register" className="button button-dark">
          Save me a spot →
        </Link>
        <span className="newsletter-flower">✿</span>
      </section>
    </main>
  );
}
export function ProductsPage() {
  const location = useLocation(),
    navigate = useNavigate(),
    query = useProducts(location.search || "?limit=24");
  return (
    <main className="wrap page-content">
      <Crumb items={["Shop", "Products"]} />
      <Heading
        eyebrow="THE GOOD STUFF, RIGHT HERE"
        title={
          <>
            Shop <em>all products.</em>
          </>
        }
      />
      <div className="catalog-toolbar">
        <span>{query.data?.length || 0} thoughtful finds</span>
        <select
          value={new URLSearchParams(location.search).get("sort") || ""}
          onChange={(e) => navigate({ pathname: "/products", search: `?sort=${e.target.value}` })}
        >
          <option value="">Sort: Featured</option>
          <option value="price">Price: low to high</option>
          <option value="-price">Price: high to low</option>
          <option value="-ratingsAverage">Top rated</option>
        </select>
      </div>
      {query.isPending ? (
        <LoadingGrid />
      ) : query.isError ? (
        <ErrorState message={errorMessage(query.error)} />
      ) : (
        <div className="product-grid">
          {query.data?.map((x) => (
            <ProductCard key={x._id} product={x} />
          ))}
        </div>
      )}
    </main>
  );
}
export function ProductDetailsPage() {
  const { id = "" } = useParams(),
    q = useProduct(id),
    cart = useCart(),
    wish = useWishlist(),
    { user } = useAuth(),
    navigate = useNavigate(),
    liked = wish.data?.some((x) => x._id === id);
  if (q.isPending)
    return (
      <main className="wrap page-content">
        <LoadingGrid />
      </main>
    );
  if (q.isError)
    return (
      <main className="wrap page-content">
        <ErrorState message={errorMessage(q.error)} />
      </main>
    );
  const p = q.data,
    add = () => (user ? cart.add.mutate(id) : navigate("/login")),
    toggle = () =>
      user ? (liked ? wish.remove.mutate(id) : wish.add.mutate(id)) : navigate("/login");
  return (
    <main className="wrap page-content">
      <Crumb items={["Shop", "Products", p.title]} />
      <div className="detail-layout">
        <div className="detail-image">
          <img src={p.imageCover} alt={p.title} />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{p.category?.name || "A FRESHCART PICK"}</span>
          <h1>{p.title}</h1>
          <div className="rating">
            <Star size={15} fill="currentColor" /> {p.ratingsAverage || 4.8}
            <span>({p.ratingsQuantity || 0} reviews)</span>
          </div>
          <p>{p.description}</p>
          <strong className="detail-price">
            EGP {(p.priceAfterDiscount || p.price).toLocaleString()}
          </strong>
          <p className="stock">
            <Check size={16} /> In stock and ready for you
          </p>
          <div className="detail-buttons">
            <button className="button button-green" onClick={add}>
              <ShoppingBag size={17} /> Add to cart
            </button>
            <button className="button button-outline" onClick={toggle}>
              <Heart size={16} /> {liked ? "Saved" : "Save"}
            </button>
          </div>
          <div className="detail-trust">
            <Truck /> Free delivery over EGP 1,000 <span>·</span> <ShieldCheck /> Secure checkout
          </div>
        </div>
      </div>
    </main>
  );
}
export function CategoriesPage() {
  const { id } = useParams(),
    list = useCategories(),
    detail = useCategory(id || ""),
    filtered = useCategoryProducts(id || "");
  if (id)
    return (
      <main className="wrap page-content">
        <Crumb items={["Explore", "Categories", detail.data?.name || "Category"]} />
        <Heading
          eyebrow="CATEGORY FAVORITES"
          title={
            <>
              {detail.data?.name || "Category"} <em>finds.</em>
            </>
          }
        />
        {filtered.isPending ? (
          <LoadingGrid />
        ) : filtered.isError ? (
          <ErrorState message={errorMessage(filtered.error)} />
        ) : (
          <div className="product-grid">
            {filtered.data?.map((x) => (
              <ProductCard key={x._id} product={x} />
            ))}
          </div>
        )}
      </main>
    );
  return (
    <main className="wrap page-content">
      <Crumb items={["Explore", "Categories"]} />
      <Heading
        eyebrow="FIND YOUR KIND OF GOOD"
        title={
          <>
            Shop by <em>category.</em>
          </>
        }
      />
      {list.isPending ? (
        <LoadingGrid />
      ) : list.isError ? (
        <ErrorState message={errorMessage(list.error)} />
      ) : (
        <div className="category-grid category-list">
          {list.data?.map((x, i: number) => (
            <Link className={`category-tile tone-${i % 6}`} key={x._id} to={`/categories/${x._id}`}>
              <div>
                <span>✳</span>
                <h3>{x.name}</h3>
                <small>Explore collection →</small>
              </div>
              <img src={x.image} alt={x.name} />
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
export function BrandsPage() {
  const { id } = useParams(),
    list = useBrands(),
    detail = useBrand(id || ""),
    filtered = useBrandProducts(id || "");
  if (id)
    return (
      <main className="wrap page-content">
        <Crumb items={["Explore", "Brands", detail.data?.name || "Brand"]} />
        <Heading
          eyebrow="BRAND FAVORITES"
          title={
            <>
              {detail.data?.name || "Brand"} <em>finds.</em>
            </>
          }
        />
        {filtered.isPending ? (
          <LoadingGrid />
        ) : filtered.isError ? (
          <ErrorState message={errorMessage(filtered.error)} />
        ) : (
          <div className="product-grid">
            {filtered.data?.map((x) => (
              <ProductCard key={x._id} product={x} />
            ))}
          </div>
        )}
      </main>
    );
  return (
    <main className="wrap page-content">
      <Crumb items={["Explore", "Brands"]} />
      <Heading
        eyebrow="GOOD COMPANY"
        title={
          <>
            Brands we <em>believe in.</em>
          </>
        }
      />
      {list.isPending ? (
        <LoadingGrid />
      ) : list.isError ? (
        <ErrorState message={errorMessage(list.error)} />
      ) : (
        <div className="brand-grid">
          {list.data?.map((x) => (
            <Link className="brand-card" key={x._id} to={`/brands/${x._id}`}>
              <img src={x.image} alt={x.name} />
              <h3>{x.name}</h3>
              <span>Shop the collection →</span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
export function WishlistPage() {
  const wish = useWishlist();
  return (
    <main className="wrap page-content">
      <Crumb items={["Your FreshCart", "Wishlist"]} />
      <Heading
        eyebrow="SAVED FOR A GOOD DAY"
        title={
          <>
            Your <em>favorites.</em>
          </>
        }
      />
      {wish.isPending ? (
        <LoadingGrid />
      ) : wish.isError ? (
        <ErrorState message={errorMessage(wish.error)} />
      ) : wish.data?.length ? (
        <div className="product-grid">
          {wish.data.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Your wishlist is ready for a little good."
          description="Save a few favorites and find them here."
        />
      )}
    </main>
  );
}
export function CartPage() {
  const cart = useCart(),
    nav = useNavigate(),
    data = cart.data,
    items = data?.products || [],
    total = data?.totalCartPrice || 0;
  return (
    <main className="wrap page-content">
      <Crumb items={["Your FreshCart", "Cart"]} />
      <Heading
        eyebrow="YOUR LITTLE COLLECTION"
        title={
          <>
            Your <em>cart.</em>
          </>
        }
      >
        <Link className="text-link" to="/products">
          Keep shopping →
        </Link>
      </Heading>
      {cart.isPending ? (
        <LoadingGrid />
      ) : cart.isError ? (
        <ErrorState message={errorMessage(cart.error)} />
      ) : !items.length ? (
        <EmptyState
          title="Your cart is waiting for a little good."
          description="Explore the collection and find something you love."
        />
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((x) => (
              <article className="cart-item" key={x.product._id}>
                <Link to={`/products/${x.product._id}`} className="cart-thumb">
                  <img src={x.product.imageCover} alt="" />
                </Link>
                <div className="cart-item-info">
                  <Link to={`/products/${x.product._id}`}>{x.product.title}</Link>
                  <small>{x.product.category?.name || "FreshCart favorite"}</small>
                  <div className="qty">
                    <button
                      onClick={() => cart.update.mutate({ id: x.product._id, count: x.count - 1 })}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{x.count}</span>
                    <button
                      onClick={() => cart.update.mutate({ id: x.product._id, count: x.count + 1 })}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <strong>EGP {(x.price * x.count).toLocaleString()}</strong>
                <button
                  className="remove"
                  onClick={() => cart.remove.mutate(x.product._id)}
                  aria-label="Remove item"
                >
                  <Trash2 size={17} />
                </button>
              </article>
            ))}
          </div>
          <aside className="summary">
            <span className="eyebrow">A LITTLE CHECKOUT</span>
            <h3>Order summary</h3>
            <div>
              <span>Subtotal</span>
              <b>EGP {total.toLocaleString()}</b>
            </div>
            <div>
              <span>Delivery</span>
              <b>{total >= 1000 ? "Free" : "EGP 45"}</b>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <b>EGP {(total + (total >= 1000 ? 0 : 45)).toLocaleString()}</b>
            </div>
            <button className="button button-green full" onClick={() => nav("/checkout")}>
              Continue to checkout →
            </button>
            <small>Taxes included · Secure checkout</small>
            <div className="secure-note">
              <ShieldCheck size={16} /> Your details stay safe
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
export function CheckoutPage() {
  const cart = useCart(),
    nav = useNavigate(),
    qc = useQueryClient(),
    [method, setMethod] = useState("cash"),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm<CheckoutFields>();
  const submit = handleSubmit(async (v) => {
    setError("");
    if (!cart.data?._id) {
      setError("Your cart is empty.");
      return;
    }
    setBusy(true);
    try {
      const address = { details: v.details, phone: v.phone, city: v.city };
      if (method === "online") {
        const { data } = await createCheckoutSession(cart.data._id, address, location.origin);
        window.location.assign(data.session?.url || data.url);
      } else {
        await createCashOrder(cart.data._id, address);
        await clearCart().catch(() => undefined);
        await qc.invalidateQueries({ queryKey: keys.cart });
        nav("/orders");
      }
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  });
  return (
    <main className="wrap page-content">
      <Crumb items={["Your FreshCart", "Checkout"]} />
      <Heading
        eyebrow="ALMOST THERE"
        title={
          <>
            Let's get this <em>to you.</em>
          </>
        }
      />
      {!cart.data?.products?.length ? (
        <EmptyState title="Your cart is empty." description="Add a product before checking out." />
      ) : (
        <form className="checkout-layout" onSubmit={submit}>
          <div className="checkout-form">
            <h3>
              <MapPin /> Delivery details
            </h3>
            {(
              [
                ["details", "Delivery address", "Street, building, apartment"],
                ["city", "City", "Cairo"],
                ["phone", "Phone number", "01xxxxxxxxx"],
              ] as const
            ).map(([name, label, placeholder]) => (
              <label className="field" key={name}>
                <span>{label}</span>
                <input
                  placeholder={placeholder}
                  required
                  {...register(name, { required: `${label} is required` })}
                />
                {errors[name] && (
                  <small className="field-error">{String(errors[name].message)}</small>
                )}
              </label>
            ))}
            <h3 className="pay-title">
              <ShieldCheck /> How would you like to pay?
            </h3>
            <label className={`payment-option ${method === "cash" ? "chosen" : ""}`}>
              <input type="radio" checked={method === "cash"} onChange={() => setMethod("cash")} />
              <span>
                <b>Cash on delivery</b>
                <small>Pay when your order arrives</small>
              </span>
              <span className="pay-symbol">EGP</span>
            </label>
            <label className={`payment-option ${method === "online" ? "chosen" : ""}`}>
              <input
                type="radio"
                checked={method === "online"}
                onChange={() => setMethod("online")}
              />
              <span>
                <b>Card or online payment</b>
                <small>Secure payment powered by Stripe</small>
              </span>
              <span className="pay-symbol">▣</span>
            </label>
            {error && <div className="error-box">{error}</div>}
            <button className="button button-green submit" disabled={busy}>
              {busy ? "Placing your order…" : "Place my order →"}
            </button>
          </div>
          <aside className="summary">
            <span className="eyebrow">YOUR ORDER</span>
            <h3>Order summary</h3>
            {cart.data.products.map((x) => (
              <div key={x.product._id}>
                <span>
                  {x.product.title} × {x.count}
                </span>
                <b>EGP {(x.price * x.count).toLocaleString()}</b>
              </div>
            ))}
            <div className="summary-total">
              <span>Total</span>
              <b>EGP {cart.data.totalCartPrice.toLocaleString()}</b>
            </div>
            <small>Shipping calculated at checkout</small>
          </aside>
        </form>
      )}
    </main>
  );
}
export function OrdersPage() {
  const q = useOrders(),
    list = q.data || [];
  return (
    <main className="wrap page-content">
      <Crumb items={["Your FreshCart", "Orders"]} />
      <Heading
        eyebrow="GOOD THINGS ON THEIR WAY"
        title={
          <>
            Your <em>orders.</em>
          </>
        }
      />
      {q.isPending ? (
        <LoadingGrid />
      ) : q.isError ? (
        <ErrorState message={errorMessage(q.error)} />
      ) : !list.length ? (
        <EmptyState
          title="No orders to show yet."
          description="Your next good find is just around the corner."
        />
      ) : (
        <div className="orders-list">
          {list.map((o) => (
            <article className="order-card" key={o._id}>
              <div className="order-head">
                <div>
                  <span className="eyebrow">ORDER PLACED</span>
                  <b>{new Date(o.createdAt).toLocaleDateString()}</b>
                </div>
                <div>
                  <span className="eyebrow">TOTAL</span>
                  <b>EGP {o.totalOrderPrice?.toLocaleString()}</b>
                </div>
                <span className={`order-status ${o.isDelivered ? "delivered" : "pending"}`}>
                  {o.isDelivered ? "Delivered" : "On its way"}
                </span>
              </div>
              <div className="order-products">
                {o.cartItems?.map((x) => (
                  <img key={x._id} src={x.product.imageCover} alt="" />
                ))}
                <span>
                  {o.paymentMethodType === "cash" ? "Cash on delivery" : "Online payment"}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
export function AccountPage() {
  const { user } = useAuth();
  return (
    <main className="wrap page-content">
      <Crumb items={["Your FreshCart", "Account"]} />
      <Heading
        eyebrow="YOUR LITTLE CORNER"
        title={
          <>
            Hello, <em>{user?.name?.split(" ")[0] || "friend"}.</em>
          </>
        }
      />
      <div className="account-grid">
        <Link to="/orders">
          <PackageCheck />
          Your orders <ArrowRight />
        </Link>
        <Link to="/change-password">
          <ShieldCheck />
          Change password <ArrowRight />
        </Link>
        <Link to="/wishlist">
          <Heart />
          Saved favorites <ArrowRight />
        </Link>
      </div>
    </main>
  );
}
