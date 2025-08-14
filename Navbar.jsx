import { AppBar, Toolbar, Button, TextField, IconButton } from '@mui/material';
import { NavLink } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'; 
import ChatbotModal from './ChatbotModel';


const Navbar = () => {
  return (
    <>
      <AppBar
  position="static"
  sx={{ backgroundColor: '#7e22ce', boxShadow: 2 }} // Tailwind's purple-600
>
        <Toolbar className="flex flex-wrap justify-between items-center px-4 py-2">
          {/* Left Section - Logo + Links */}
          <div className="flex items-center space-x-6">
            <NavLink to="/" className="no-underline">
              <img src="/logomajor2.png" alt="Logo" className="h-10 w-auto" />
            </NavLink>
            <NavLink to="/" className="text-white hover:underline">
              Home
            </NavLink>
            <NavLink to="/product" className="text-white hover:underline">
              All Products
            </NavLink>
            <NavLink to="/about" className="text-white hover:underline">
              About
            </NavLink>
            <NavLink to="/contact" className="text-white hover:underline">
              Contact
            </NavLink>
          </div>

          {/* Middle Section - Search and Cart */}
          <div className="flex items-center bg-gray-100 rounded px-2 space-x-2">
            <TextField
              placeholder="Search..."
              variant="standard"
              InputProps={{
                disableUnderline: true,
                className: 'text-sm',
              }}
              className="w-40"
            />
            <IconButton size="small">
              <SearchIcon />
            </IconButton>
          </div>

          {/* Cart Icon */}
          <div>
            <NavLink to="/cart">
              <IconButton>
                <ShoppingCartIcon className="text-white" />
              </IconButton>
            </NavLink>
          </div>

          {/* Right Section - Auth Buttons */}
          <div className="space-x-2">
            <Button
              component={NavLink}
              to="/login"
              variant="contained"
              sx={{ backgroundColor: '#6b21a8', color: 'white', '&:hover': { backgroundColor: '#581c87' } }}
            >
              Login
            </Button>
            <Button
              component={NavLink}
              to="/register"
              variant="contained"
              sx={{ backgroundColor: '#6b21a8', color: 'white', '&:hover': { backgroundColor: '#581c87' } }}
            
            >
              Register
            </Button>
          </div>
        </Toolbar>
      </AppBar>

      {/* 🧠 AI Chatbot Floating Icon */}
      <ChatbotModal />
    </>
  );
};

export default Navbar;
