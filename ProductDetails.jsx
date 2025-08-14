import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  Typography,
  Button,
  TextField,
  Divider,
  CircularProgress,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { fetchProductById } from '../service/api'; // adjust path
import { addToCart } from "../utils/Cart1";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProductById(id)
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Product not found:", err);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
  const quantity = parseInt(document.getElementById("qtyInput").value);
  addToCart(product, quantity);
  navigate("/cart");
  };

  if (loading) {
    return (
      <div className="text-center mt-20">
        <CircularProgress />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center mt-20 text-xl text-gray-600">
        Product not found
      </div>
    );
  }

  return (
    <div className="min-h-screen p-10 bg-gray-100">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Image Section */}
        <Card className="shadow-lg">
          <CardMedia
            component="img"
            image={`http://localhost:8011${product.image}`} // dynamic image
            alt={product.name}
            className="object-cover"
          />
        </Card>

        {/* Details Section */}
        <div className="bg-white p-6 rounded shadow">
          <Typography variant="h4" gutterBottom>
            {product.name}
          </Typography>
          <Typography variant="subtitle1" color="textSecondary" gutterBottom>
            Brand: {product.brand}
          </Typography>
          <Typography>ID: {product.id}</Typography>
          <Divider className="my-4" />
          <Typography variant="h5" className="text-blue-600 mb-4">
            ₹{product.price}
          </Typography>
          <div className="flex items-center space-x-2 mb-6">
            <Typography>Quantity:</Typography>
            <TextField
              id="qtyInput"
              type="number"
              defaultValue={1}
              InputProps={{ inputProps: { min: 1 } }}
              size="small"
              className="w-24"
            />

          </div>
          <Button
            variant="contained"
            color="primary"
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
