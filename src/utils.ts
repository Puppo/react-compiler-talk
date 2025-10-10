
export const getName = () => {
  console.time('getName')
  const name = "React Js Day"
  for (let i = 0; i < 1_000_000; i++) {
    // Simulate a heavy computation
    name.split('').map(c => c.charCodeAt(0)).reduce((a, b) => a + b, 0)
  }
  console.timeEnd('getName')
  return name
}

interface Product {
  id: number
  name: string
  price: number
  category: string
}

const categories = [
  'Electronics',
  'Clothing',
  'Books',
  'Home & Garden',
  'Sports',
  'Toys',
  'Food & Beverage',
  'Beauty',
  'Automotive',
  'Health'
]

const productNames = [
  'Premium', 'Deluxe', 'Standard', 'Basic', 'Pro', 'Elite', 'Ultimate',
  'Classic', 'Modern', 'Vintage', 'Smart', 'Advanced', 'Essential'
]

export const generateProducts = (count: number): Product[] => {
  console.time('generateProducts')
  const products: Product[] = []
  
  for (let i = 0; i < count; i++) {
    const category = categories[i % categories.length]
    const productName = productNames[i % productNames.length]
    
    products.push({
      id: i,
      name: `${productName} ${category} Item ${i}`,
      price: Math.round((Math.random() * 1000 + 10) * 100) / 100,
      category
    })
  }
  
  console.timeEnd('generateProducts')
  return products
}