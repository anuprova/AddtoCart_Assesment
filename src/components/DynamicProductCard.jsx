// import {
//   Card,
//   CardContent,
//   CardMedia,
//   Typography,
//   Box,
//   Rating,
//   IconButton,
// } from "@mui/material";

// import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
// import StarIcon from "@mui/icons-material/Star";
// import image from "../assets/cardImage/Headphonr.jpeg";

// const DynamicProductCard = ({ card, handleRating }) => {
//   return (
//     <Card
//       sx={{
//         maxWidth: 370,
//         background: "linear-gradient(143deg, #172024 80%, #253238 100%)",
//         borderRadius: "24px",
//         boxShadow: "0 8px 32px 0 #11181d50, 0 2px 6px 0 #17202420",
//         position: "relative",
//         overflow: "visible",
//         transition: "box-shadow 0.3s",
//         "&:hover": {
//           boxShadow: "0 12px 36px 0 #1e2730a0",
//         },
//       }}
//     >
//       {/* Aspect Ratio Box */}
//       <Box sx={{ position: "relative", width: "100%", pt: "58%" }}>
//         <CardMedia
//           component="img"
//           src={image}
//           alt={card.name}
//           sx={{
//             position: "absolute",
//             top: 0,
//             left: 0,
//             width: "100%",
//             height: "100%",
//             objectFit: "cover",
//             borderTopLeftRadius: "24px",
//             borderTopRightRadius: "24px",
//             boxShadow: "0 2px 12px #1a222680",
//             zIndex: 2,
//           }}
//         />
//         <IconButton
//           aria-label="add to favorites"
//           sx={{
//             position: "absolute",
//             top: 18,
//             right: 18,
//             background: "rgba(24,32,34,0.92)",
//             borderRadius: "50%",
//             p: "10px",
//             zIndex: 3,
//             boxShadow: "0 1px 8px #12181b48",
//             "&:hover": {
//               backgroundColor: "#29414a",
//               transform: "scale(1.1)",
//             },
//           }}
//         >
//           {/* Optional: Add a favorite icon here */}
//         </IconButton>
//       </Box>

//       <CardContent sx={{ px: 3, pt: 2, pb: 3 }}>
//         <Rating
//           name={`star-rating-${card.id}`}
//           value={card.rating}
//           precision={0.5}
//           onChange={(event, newValue) => handleRating(card.id, newValue)}
//           emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
//           sx={{
//             color: "#FFE370",
//             mb: 1,
//           }}
//         />

//         <Typography
//           gutterBottom
//           variant="h5"
//           component="div"
//           sx={{
//             fontFamily: "'Montserrat', sans-serif",
//             fontWeight: 700,
//             color: "#FFD083",
//             letterSpacing: 0.6,
//             mb: 0.5,
//           }}
//         >
//           {card.id}
//         </Typography>

//         <Typography variant="subtitle1" sx={{ color: "#FFD083", fontWeight: 500, mb: 1 }}>
//           {card.name}
//         </Typography>

//         <Typography variant="body2" sx={{ color: "#A4B0BE", minHeight: 24, mb: 0.5 }}>
//           {card.category}
//         </Typography>

//         <Typography variant="body2" sx={{ color: "#7B889A", minHeight: 24 }}>
//           {card.price}
//         </Typography>

//         <Box
//           sx={{
//             mt: 2,
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//           }}
//         >
//           <Typography
//             variant="h6"
//             sx={{
//               fontWeight: 700,
//               color: "#6BFFA6",
//               textShadow: "1px 2px 8px #1e1e1e88",
//             }}
//           >
//             Rs.{card.price}
//           </Typography>
//           <IconButton
//             aria-label="add to basket"
//             sx={{
//               color: "#FFD083",
//               background: "rgba(255, 240, 200, 0.07)",
//               border: "2px solid #FFD083",
//               borderRadius: "14px",
//               transition: "background 0.2s, border 0.2s",
//               "&:hover": {
//                 backgroundColor: "#ffffff20",
//                 border: "2px solid #6BFFA6",
//               },
//             }}
//             // onClick={() => { AddtoCart(card); }}
//           >
//             <ShoppingBasketIcon />
//           </IconButton>
//         </Box>
//       </CardContent>
//     </Card>
//   );
// };

// export default DynamicProductCard;



import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Rating,
  IconButton,
} from "@mui/material";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import StarIcon from "@mui/icons-material/Star";
import image from "../assets/cardImage/Headphonr.jpeg";
import { useContext } from "react";
import CartContext from "../hooks/cart/CartContext";

const DynamicProductCard = ({ card, handleRating }) => {

    const { addtoCart } = useContext(CartContext);
  return (
    <Card
      sx={{
        maxWidth: 345,
        backgroundColor: "#fff",
        borderRadius: 3,
        boxShadow: "0 3px 10px rgb(0 0 0 / 0.1)",
        transition: "transform 0.35s ease",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 8px 24px rgb(0 0 0 / 0.15)",
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          pt: "66.66%", // 3:2 aspect ratio
          overflow: "hidden",
          borderRadius: "12px 12px 0 0",
        }}
      >
        <CardMedia
          component="img"
          image={image}
          alt={card.name}
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>

      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <Rating
          name={`star-rating-${card.id}`}
          value={card.rating}
          precision={0.5}
          onChange={(event, newValue) => handleRating && handleRating(card.id, newValue)}
          emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
          sx={{ color: "#ffb400", mb: 1 }}
        />

        <Typography variant="h6" fontWeight={600} gutterBottom>
          {card.name}
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={1}>
          {card.category}
        </Typography>

        <Typography variant="h6" fontWeight="bold" color="primary" mt="auto">
          Rs.{card.price}
        </Typography>

        <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
          <IconButton
            aria-label="add to basket"
            sx={{
              bgcolor: "primary.main",
              color: "white",
              "&:hover": {
                bgcolor: "primary.dark",
              },
            }}
             onClick={() => addtoCart(card)} // keep commented as before
          >
            <ShoppingBasketIcon />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

export default DynamicProductCard;