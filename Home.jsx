import { Card, CardContent, CardMedia, Typography, Button, Avatar } from '@mui/material';
import image1 from '../assets/bassguiter.png';
import image2 from '../assets/tabla.png';
import image3 from '../assets/ukelele.png';
import image4 from '../assets/rudraveena.jpg';
import heroImage from '../assets/heroimage.png';
import brand1 from '../assets/yamaha.png';
import brand2 from '../assets/kala.png';
import brand3 from '../assets/vault.png';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import logo from '../assets/logomajor2.png';

const products = [
  { id: 1, name: "Bass Guiter", image: image1 },
  { id: 2, name: "Tabla", image: image2 },
  { id: 3, name: "Ukelele", image: image3 },
  { id: 4, name: "Rudra Veena", image: image4 },
];

const images = [brand1, brand2, brand3, brand1];

const Home = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-between px-8 py-12 bg-white shadow">
        <img
           src={heroImage}
           alt="Hero"
           className="w-full md:w-1/2 rounded-lg shadow-lg"
        />
        <div className="md:w-1/2 mt-6 md:mt-0 md:pl-10">
          <h1 className="text-4xl font-bold mb-4">Mega Sale is Live!</h1>
          <p className="text-gray-700 mb-6">
            Up to 70% off on Indian classical and Western Musical Instruments. Shop now and save big.
          </p>
          <Button variant="contained" color="primary">Shop Now</Button>
        </div>
      </div>

      {/* Product Section */}
      <div className="px-6 py-10">
        <h2 className="text-2xl font-semibold mb-6 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((item) => (
            <Card key={item.id} className="shadow-md">
              <CardMedia component="img" height="140" image={item.image} alt={item.name} />
              <CardContent className="text-center">
                <Typography variant="h6">{item.name}</Typography>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Image Boxes */}
      <div className="px-6 py-10">
        <h2 className="text-2xl font-semibold mb-6 text-center">Brands</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {images.map((img, idx) => (
            <div key={idx} className="bg-white rounded shadow-md overflow-hidden">
              <img src={img} alt={`Offer ${idx + 1}`} className="w-full h-50 object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="bg-white px-6 py-10">
        <h2 className="text-2xl font-semibold mb-6 text-center">What Our Customers Say</h2>
        <div className="max-w-4xl mx-auto bg-gray-100 rounded-lg p-6 text-center shadow-md">
          <Avatar
            src="https://via.placeholder.com/100"
            className="mx-auto mb-4"
            sx={{ width: 80, height: 80 }}
          />
          <Typography variant="h6" className="mb-2">Aditi Sharma</Typography>
          <Typography className="text-gray-700">
            "Amazing shopping experience! Quality products at great prices. Will definitely shop again!"
          </Typography>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="bg-gray-800 text-white px-6 py-10">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
    
    {/* Logo and Social Icons */}
    <div className="space-y-4">
      <img src={logo} alt="Instru Logo" className="w-32" />
      <div className="flex space-x-4">
        <a href="#" aria-label="Facebook"><FacebookIcon /></a>
        <a href="#" aria-label="Instagram"><InstagramIcon /></a>
        <a href="#" aria-label="LinkedIn"><LinkedInIcon /></a>
      </div>
    </div>

    {/* Navigation Links */}
    <div>
      <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
      <ul className="space-y-2">
        <li><a href="#" className="hover:underline">Home</a></li>
        <li><a href="#" className="hover:underline">Services</a></li>
        <li><a href="#" className="hover:underline">About</a></li>
        <li><a href="#" className="hover:underline">Contact</a></li>
      </ul>
    </div>

    {/* Address */}
    <div>
      <h3 className="text-lg font-semibold mb-2">Address</h3>
      <p>123 Main Street,<br />Kolkata, WB 700001<br />India</p>
    </div>

    {/* Contact Info */}
    <div>
      <h3 className="text-lg font-semibold mb-2">Contact</h3>
      <p>Email: support@shopnow.com</p>
      <p>Phone: +91 9876543210</p>
    </div>
  </div>

  <div className="text-center mt-8 text-sm text-gray-400">
    &copy; {new Date().getFullYear()} ShopNow. All rights reserved.
  </div>
</footer>

    </div>
  );
};

export default Home;
