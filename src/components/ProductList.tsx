import { memo, useMemo } from 'react'
import './ProductList.css'

interface Product {
  id: number
  name: string
  price: number
  category: string
}

interface ProductListProps {
  products: Product[]
  filter?: string
}

export const ProductList = memo(({ products, filter = '' }: ProductListProps) => {
  const {filteredProducts, total} = useMemo(() => {
    const filterToLower = filter.toLowerCase();
    const filteredProducts = !filter ? products  : products.filter(product =>
      product.name.toLowerCase().includes(filterToLower) ||
      product.category.toLowerCase().includes(filterToLower)
    )
    return {
      filteredProducts,
      total: filteredProducts.reduce((sum, product) => sum + product.price, 0)
    }
  }, [filter, products])

  return (
    <div className="product-list">
      <div className="product-list-header">
        <h2>Product List</h2>
        <div className="product-stats">
          <span className="product-count">
            {filteredProducts.length.toLocaleString()} products
          </span>
          <span className="product-total">
            Total: ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
      </div>
      <div className="product-items">
        {filteredProducts.slice(0, 100).map((product) => (
          <div key={product.id} className="product-item">
            <div className="product-info">
              <span className="product-name">{product.name}</span>
              <span className="product-category">{product.category}</span>
            </div>
            <span className="product-price">
              ${product.price.toFixed(2)}
            </span>
          </div>
        ))}
        {filteredProducts.length > 100 && (
          <div className="product-more">
            ... and {(filteredProducts.length - 100).toLocaleString()} more products
          </div>
        )}
      </div>
    </div>
  )
})