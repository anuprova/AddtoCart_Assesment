import React, { useContext, useEffect } from "react";
import ProductContext from "../hooks/product/ProductContext";
import DynamicLoading from "../components/DynamicLoading";
import DynamicProductCard from "../components/DynamicProductCard";
import { Box, Container, Grid, Typography } from "@mui/material";

const Productlist = () => {
  const { products, getProducts, loading } = useContext(ProductContext);

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) return <DynamicLoading />;
  return (
    <>
     <Box sx={{ backgroundColor: "#d2d6d7ff", minHeight: "100vh", py: 6 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              textAlign: "center",
              mb: 4,
              color: "#333",
            }}
          >
            🛍️ Our Products
          </Typography>

          {products.length > 0 ? (
            <Grid container spacing={4}>
              {products.map((value, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <DynamicProductCard card={value} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box
              sx={{
                textAlign: "center",
                py: 10,
                color: "text.secondary",
                backgroundColor: "white",
                borderRadius: 3,
                boxShadow: 2,
              }}
            >
              <Typography variant="h6">Your cart is empty 🛒</Typography>
            </Box>
          )}
        </Container>
      </Box>
      {/* {products.map(( card) => {
        return (
          <div key={card.id}>
            <DynamicProductCard card={card} />
          </div>
        );
      })} */}
    </>
  );
};

export default Productlist;



