import { Link, useNavigate } from "react-router";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useCart, useWishlist } from "../../hooks/useCommerce";
import { useAuth } from "../../hooks/useAuth";
import type { Product } from "../../types/store";
export default function ProductCard({ product }: { product: Product }) {
  const cart = useCart(),
    wish = useWishlist(),
    { user } = useAuth(),
    navigate = useNavigate(),
    liked = wish.data?.some((p) => p._id === product._id),
    requireLogin = () => navigate("/login");
  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/products/${product._id}`}>
          <img src={product.imageCover} alt={product.title} />
        </Link>
        <button
          className={`heart ${liked ? "hearted" : ""}`}
          onClick={() =>
            user
              ? liked
                ? wish.remove.mutate(product._id)
                : wish.add.mutate(product._id)
              : requireLogin()
          }
          aria-label="Save to wishlist"
        >
          <Heart size={18} fill={liked ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category?.name || "Fresh pick"}</span>
        <Link to={`/products/${product._id}`} className="product-title">
          {product.title}
        </Link>
        <div className="rating">
          <Star size={13} fill="currentColor" />
          {product.ratingsAverage || 4.7}
          <span>({product.ratingsQuantity || 0})</span>
        </div>
        <div className="product-buy">
          <strong>EGP {(product.priceAfterDiscount || product.price).toLocaleString()}</strong>
          <button
            disabled={cart.add.isPending}
            onClick={() => (user ? cart.add.mutate(product._id) : requireLogin())}
            aria-label="Add to cart"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
