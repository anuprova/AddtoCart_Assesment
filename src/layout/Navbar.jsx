import * as React from "react";
import { useNavigate } from "react-router-dom"; // 
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuIcon from "@mui/icons-material/Menu";
import AdbIcon from "@mui/icons-material/Adb";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";

const pages = ["Products", "Cart"];

function Navbar() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const navigate = useNavigate(); // Navigation hook

  const toggleDrawer = (open) => {
    setDrawerOpen(open);
  };

  //  Drawer routes
  const drawerRoutes = [
    { name: "Product", path: "product" },
    // { name: "Productlistwithtable", path: "productlisttable" },
    // { name: "Productlist", path: "productlist" },
    { name: "Cartlist", path: "cart" },
    // { name: "ProductCard", path: "productcard" },
  ];

  return (
    <>
      <AppBar position="static">
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            {/* Drawer Open Button */}
            <Box sx={{ flexGrow: 0, ml: 1 }}>
              <IconButton
                size="large"
                color="inherit"
                onClick={() => toggleDrawer(true)}
                aria-label="open drawer"
              >
                <MenuIcon />
              </IconButton>
            </Box>

            {/* Logo */}
            <AdbIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} />
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="/"
              sx={{
                mr: 2,
                display: { xs: "none", md: "flex" },
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              LOGO
            </Typography>

            {/* Desktop Menu */}
            <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
              {pages.map((page) => (
                <Button
                  key={page}
                  sx={{ my: 2, color: "white", display: "block" }}
                  onClick={() => navigate(`/${page.toLowerCase()}`)} // ✅ Navigation for desktop
                >
                  {page}
                </Button>
              ))}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer for mobile */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => toggleDrawer(false)}
      >
        <Box sx={{ width: 250 }} role="presentation">
          <List>
            {drawerRoutes.map((item) => (
              <ListItem key={item.name} disablePadding>
                <ListItemButton
                  onClick={() => {
                    navigate(item.path); // ✅ Navigate to route
                    toggleDrawer(false); 
                  }}
                >
                  <ListItemText primary={item.name} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}

export default Navbar;
