import { Card, CardContent, CardMedia, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchProducts } from '../service/api'; 

const AllProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts()
      .then(data => setProducts(data))
      .catch(err => console.error("Error loading products:", err));
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-semibold text-center mb-8">All Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link to={`/products/${product.id}`} key={product.id} className="no-underline text-inherit">
            <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardMedia
                component="img"
                height="150"
                image={`http://localhost:8011${product.image}`} 
                alt={product.name}
              />
              <CardContent className="text-center">
                <Typography variant="h6" gutterBottom>
                  {product.name}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {product.brand}
                </Typography>
                <Typography variant="h6" className="my-2 text-blue-700">
                  ₹{product.price}
                </Typography>
                <Button variant="contained" color="primary" fullWidth>
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
