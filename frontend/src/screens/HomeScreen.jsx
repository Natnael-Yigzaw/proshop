import React from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Typography, Grid } from "@mui/material";
import Meta from "../components/Meta";
import Product from "../components/Product";
import Loader from "../components/Loader";
import Message from "../components/Message";
import Paginate from "../components/Paginate";
import ProductCarousel from "../components/ProductCarousel";
import { useGetProductsQuery } from "../slices/productSlice";

const HomeScreen = () => {
  const { pageNumber, keyword } = useParams();

  const { data, isLoading, error } = useGetProductsQuery({
    keyword,
    pageNumber,
  });

  return (
    <>
      <Meta />
      <Container>
        {!keyword ? (
          <ProductCarousel />
        ) : (
          <Link to="/" className="btn btn-light mb-2">
            Go Back
          </Link>
        )}
        {isLoading ? (
          <Loader />
        ) : error ? (
          <Message variant="danger">
            {error.data?.message || error.error}
          </Message>
        ) : (
          <>
            {!keyword && (
              <Typography variant="h4" sx={{ mb: 2 }}>
                Latest Products
              </Typography>
            )}
            <Grid container spacing={2}>
              {data.products.map((product) => (
                <Grid item key={product._id} xs={12} sm={6} md={4} lg={3}>
                  <Product product={product} />
                </Grid>
              ))}
            </Grid>
            <Paginate
              pages={data.pages}
              page={data.page}
              keyword={keyword ? keyword : ""}
            />
          </>
        )}
      </Container>
    </>
  );
};

export default HomeScreen;
