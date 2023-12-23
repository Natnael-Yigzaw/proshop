import React from "react";
import { Nav } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";
import { FaCheckCircle } from "react-icons/fa";
import "../assets/styles/checkoutsteps.css";

const steps = [
  { label: "Sign In", route: "/login" },
  { label: "Shipping", route: "/shipping" },
  { label: "Payment", route: "/payment" },
  { label: "Place Order", route: "/placeorder" },
];

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
  const isStepCompleted = (stepIndex) => {
    switch (stepIndex) {
      case 0:
        return step1;
      case 1:
        return step2;
      case 2:
        return step3;
      case 3:
        return step4;
      default:
        return false;
    }
  };

  return (
    <Nav className="checkout-steps justify-content-center mb-2">
      {steps.map((step, index) => (
        <React.Fragment key={step.label}>
          {index > 0 && <div className="connector-line"></div>}
          <div
            className={`step-circle ${
              isStepCompleted(index) ? "completed" : ""
            }`}
          >
            {isStepCompleted(index) ? <FaCheckCircle /> : index + 1}
          </div>
          <Nav.Item>
            {index < steps.length - 1 ? (
              <LinkContainer to={step.route}>
                <Nav.Link
                  className={`step-label ${
                    isStepCompleted(index) ? "completed" : ""
                  }`}
                >
                  {step.label}
                </Nav.Link>
              </LinkContainer>
            ) : (
              <Nav.Link
                disabled
                className={`step-label ${
                  isStepCompleted(index) ? "completed" : ""
                }`}
              >
                {step.label}
              </Nav.Link>
            )}
          </Nav.Item>
        </React.Fragment>
      ))}
    </Nav>
  );
};

export default CheckoutSteps;
