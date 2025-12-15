// The categories you requested
const CATEGORIES = [
    "Shirts", "Skirts", "Frocks", "P.T. T-shirts", 
    "P.T. shorts", "P.T. track pants", "Belts", 
    "Ties", "Logos", "Socks"
  ];
  
  // Helper to generate mock data
  const generateProducts = () => {
    const products = [];
    let idCounter = 1;
  
    CATEGORIES.forEach((category) => {
      // Randomly decide how many items (between 3 and 8) for this category
      const count = Math.floor(Math.random() * (8 - 3 + 1)) + 3;
  
      for (let i = 1; i <= count; i++) {
        products.push({
          id: idCounter++,
          name: `${category} Option ${i}`,
          category: category,
          description: `High-quality durable ${category.toLowerCase()} suitable for daily school wear. Size ${i + 4}.`,
          price: `$${(Math.random() * 20 + 10).toFixed(2)}`,
          // Using a placeholder service for visuals
          image: `https://placehold.co/300x350/e2e8f0/1e293b?text=${encodeURIComponent(category)}+${i}` 
        });
      }
    });
    return products;
  };
  
  export const productData = generateProducts();
  export const categoryList = ["All Products", ...CATEGORIES];