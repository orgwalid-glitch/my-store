import { ShoppingCart } from 'lucide-react'
import Card from './Card'
import Button from './Button'
import { useLanguage } from '../../hooks/useLanguage'
import { formatPrice } from '../../utils/formatPrice'

function ProductCard({ product, onAddToCart }) {
  const { t, lang } = useLanguage()

  const categoryKey = `category.${product.category}`
  const translated = t(categoryKey)
  const categoryLabel = translated === categoryKey ? product.category : translated

  return (
    <Card className="flex flex-col">
      <div className="flex h-40 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>

      <span className="mt-4 text-xs font-medium text-slate-500">
        {categoryLabel}
      </span>
      <h3 className="mt-1 text-lg font-semibold text-slate-900">
        {product.name}
      </h3>

      <div className="mt-auto flex items-center justify-between gap-2 pt-4">
        <span className="text-lg font-bold text-slate-900">
          {formatPrice(product.price, lang)}
        </span>
        <Button size="sm" onClick={() => onAddToCart?.(product)}>
          <ShoppingCart className="h-4 w-4" />
          {t('product.addToCart')}
        </Button>
      </div>
    </Card>
  )
}

export default ProductCard