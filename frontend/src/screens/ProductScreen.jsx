import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Form,
  Row,
  Col,
  Image,
  ListGroup,
  Card,
  Button,
  ListGroupItem,
  Tab,
  Tabs,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Rating from "../components/Rating";
import Loader from "../components/Loader";
import Message from "../components/Message";
import Meta from "../components/Meta";
import { toast } from "react-toastify";
import {
  useGetProductDetailsQuery,
  useCreateReviewMutation,
} from "../slices/productSlice";
import { addToCart } from "../slices/cartSlice";

const ProductScreen = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [activeTab, setActiveTab] = useState("description");
  const [errors, setErrors] = useState({});

  const {
    data: product,
    isLoading,
    refetch,
    error,
  } = useGetProductDetailsQuery(productId);

  const [createReview, { isLoading: loadingProductReview }] =
    useCreateReviewMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate("/cart");
  };

  const validateReviewForm = () => {
    const errors = {};

    if (!rating) {
      errors.rating = "Rating is required";
    }

    if (!comment.trim()) {
      errors.comment = "Comment is required";
    }

    setErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!validateReviewForm()) {
      return;
    }

    try {
      await createReview({
        productId,
        rating,
        comment,
      }).unwrap();
      refetch();
      toast.success("Review Submitted");
      setRating(0);
      setComment("");
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <>
      <Link to="/" className="btn btn-light my-3">
        Go Back
      </Link>
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error.data?.message || error.error}</Message>
      ) : (
        <>
          <Meta title={product.name} />
          <Row>
            <Col md={5}>
              <Image src={product.image} alt={product.name} fluid />
            </Col>
            <Col md={4}>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <h3>{product.name}</h3>
                </ListGroup.Item>
                <ListGroupItem>
                  <Rating
                    value={`${product.rating}`}
                    text={`${product.numReviews} reviews`}
                  />
                </ListGroupItem>
                <ListGroupItem>Price: ${product.price}</ListGroupItem>
                <ListGroupItem>
                  <Row>
                    <Col>Brand: {product.brand}</Col>
                  </Row>
                </ListGroupItem>
                <ListGroup.Item>
                  <Row>
                    <Col>Category: {product.category}</Col>
                  </Row>
                </ListGroup.Item>
              </ListGroup>
            </Col>
            <Col md={3}>
              <Card>
                <ListGroup variant="flush">
                  <ListGroup.Item>
                    <Row>
                      <Col>
                        Price: <strong>${product.price}</strong>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <Row>
                      <Col>
                        Status:{" "}
                        <strong>
                          {product.countInStock > 0
                            ? "In stock"
                            : "out of stock"}
                        </strong>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                  {product.countInStock > 0 && (
                    <ListGroup.Item>
                      <Row>
                        <Col>Quantity:</Col>
                        <Col>
                          <Form.Control
                            as="select"
                            value={qty}
                            onChange={(e) => setQty(e.target.value)}
                          >
                            {[...Array(product.countInStock).keys()].map(
                              (x) => (
                                <option key={x + 1} value={x + 1}>
                                  {x + 1}
                                </option>
                              )
                            )}
                          </Form.Control>
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  )}

                  <ListGroupItem className="d-grid">
                    <Button
                      type="button"
                      disabled={product.countInStock === 0}
                      onClick={addToCartHandler}
                      style={{ backgroundColor: "#D84315", border: "none" }}
                    >
                      Add To Cart
                    </Button>
                  </ListGroupItem>
                </ListGroup>
              </Card>
            </Col>
          </Row>
          <Tabs
            activeKey={activeTab}
            onSelect={(k) => setActiveTab(k)}
            id="product-tabs"
            className="mt-3"
          >
            <Tab eventKey="description" title="Description">
              <Row>
                <Col md={6}>
                  <ListGroup.Item>
                    <Row className="mt-3">
                      <Col>
                        <h4>Specification</h4>
                        <p>Brand: {product.brand}</p>
                        <p>Description: {product.description}</p>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                </Col>
              </Row>
            </Tab>
            <Tab eventKey="reviews" title="Reviews">
              <Row className="review">
                <Col md={6}>
                  {product.reviews.length === 0 && (
                    <Message>No Reviews Yet</Message>
                  )}
                  <ListGroup variant="flush">
                    {product.reviews.map((review) => (
                      <ListGroup.Item key={review._id}>
                        <strong>{review.name}</strong>
                        <Rating value={review.rating} />
                        <p>{review.createdAt.substring(0, 10)} </p>
                        <p>{review.comment}</p>
                      </ListGroup.Item>
                    ))}
                    <ListGroup.Item>
                      <h4>Write a Review for this product</h4>
                      {loadingProductReview && <Loader />}
                      {userInfo ? (
                        <Form onSubmit={submitHandler}>
                          <Form.Group controlId="rating" className="my-2">
                            <Form.Label>Rating</Form.Label>
                            <Form.Control
                              as="select"
                              value={rating}
                              onChange={(e) =>
                                setRating(Number(e.target.value))
                              }
                              isInvalid={errors.rating}
                            >
                              <option value="">Select...</option>
                              <option value="1">1 - Poor</option>
                              <option value="2">2 - Fair</option>
                              <option value="3">3 - Good</option>
                              <option value="4">4 - Very good</option>
                              <option value="5">5 - Excellent</option>
                            </Form.Control>
                            <Form.Control.Feedback type="invalid">
                              {errors.rating}
                            </Form.Control.Feedback>
                          </Form.Group>
                          <Form.Group controlId="comment">
                            <Form.Label>Comment</Form.Label>
                            <Form.Control
                              as="textarea"
                              placeholder="write a review here..."
                              rows="3"
                              value={comment}
                              onChange={(e) => setComment(e.target.value)}
                              isInvalid={errors.comment}
                            ></Form.Control>
                            <Form.Control.Feedback type="invalid">
                              {errors.comment}
                            </Form.Control.Feedback>
                          </Form.Group>
                          <Button
                            type="submit"
                            variant="primary"
                            disabled={loadingProductReview}
                            style={{
                              backgroundColor: "#D84315",
                              border: "none",
                            }}
                          >
                            Submit
                          </Button>
                        </Form>
                      ) : (
                        <Message>
                          Please <Link to="/login">Sign In</Link> to write a
                          review{" "}
                        </Message>
                      )}
                    </ListGroup.Item>
                  </ListGroup>
                </Col>
              </Row>
            </Tab>
          </Tabs>
        </>
      )}
    </>
  );
};

export default ProductScreen;
