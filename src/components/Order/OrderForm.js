import React, { useState, useEffect } from "react";
import Form from "../layouts/Form";
import {
  Grid,
  InputAdornment,
  makeStyles,
  Button as MuiButton,
  ButtonGroup,
} from "@material-ui/core";

import { Input, Select, Button } from "../../components/controls";
import ReplayIcon from "@material-ui/icons/Replay";
import RestaurantMenuIcon from "@material-ui/icons/RestaurantMenu";
import ReOrderIcon from "@material-ui/icons/Reorder";
import { CreateAPIEndpoint, ENDPOINTS } from "../../api";
import { roundTo2DecimalPoint } from "../utils";
import Popup from "../layouts/Popup";
import OrderList from "./OrderList";
import Notification from "../layouts/Notification";

// const customersArray = [
//   { id: 0, title: "Select" },
//   { id: 1, title: "Customer 1" },
//   { id: 2, title: "Customer 2" },
//   { id: 3, title: "Customer 3" },
//   { id: 4, title: "Customer 4" },
// ];

const paymentMethodsArray = [
  { id: "none", title: "Select" },
  { id: "Cash", title: "Cash" },
  { id: "Credit Card", title: "Credit Card" },
  { id: "Check", title: "Check" },
  { id: "BitCoin", title: "BitCoin" },
];

const useStyles = makeStyles((theme) => ({
  adormentText: {
    "& .MuiTypography-root": {
      color: "#4e06d2ff",
      fontWeight: "bolder",
      fontSize: "1.5em",
    },
  },

  submitButtonGroup: {
    backgroundColor: "#f3b33d",
    color: "#000",
    margin: theme.spacing(1),
    "& .MuiButton-label": {
      textTransform: "none",
    },
    "&:hover": {
      backgroundColor: "#aa720bff",
    },
  },

  orderButton: {
    "&:hover": {
      backgroundColor: "#2e2c2cff",
    },
  },
}));

export default function OrderForm(props) {
  const {
    values,
    setValues,
    errors,
    setErrors,
    handleInputChange,
    resetFormControls,
  } = props;

  const classes = useStyles();

  const [customerList, setCustomerList] = useState([]);

  const [orderListVisibility, setOrderListVisibility] = useState(false);

  const [orderId, setOrderId] = useState(0);

  const [notify, setNotify] = useState({ isOpen: false });

  useEffect(() => {
    CreateAPIEndpoint(ENDPOINTS.CUSTOMERS)
      .fetchAll()
      .then((result) => {
        let customerList = result.data.map((item) => ({
          id: item.customerId,
          title: item.customerName,
        }));

        customerList = [{ id: 0, title: "Select" }].concat(customerList);

        setCustomerList(customerList);
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    let grandTotal = values.orderDetails.reduce((tempTotal, item) => {
      return tempTotal + item.quantity * item.foodItemPrice;
    }, 0); //initializes tempTotal to 0

    setValues({ ...values, grandTotal: roundTo2DecimalPoint(grandTotal) });
  }, [JSON.stringify(values.orderDetails)]);

  useEffect(() => {
    if (orderId === 0) {
      resetFormControls();
    } else {
      CreateAPIEndpoint(ENDPOINTS.ORDERS)
        .fetchById(orderId)
        .then((response) => {
          setValues(response.data);

          setErrors({}); //clear erros
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [orderId]);

  const validateOrderForm = () => {
    let temp = {};

    temp.customerId = values.customerId !== 0 ? "" : "Customer is required.";
    temp.payMethod =
      values.payMethod !== "none" ? "" : "A Payment Method is required.";
    temp.orderDetails =
      values.orderDetails.length !== 0 ? "" : "Order Details is required.";

    setErrors({ ...temp });

    return Object.values(temp).every((x) => x === ""); //returns True if OrderForm is VALIDED because there is NO ERRORS else returns False
  };

  const submitOrderFunc = (event) => {
    event.preventDefault();

    if (validateOrderForm()) {
      if (values.orderMasterId === 0) {
        CreateAPIEndpoint(ENDPOINTS.ORDERS)
          .create(values)
          .then((response) => {
            resetFormControls();

            setNotify({ isOpen: true, message: "New Order is created." });
          })
          .catch((err) => {
            console.log(err);
          });
      } else {
        CreateAPIEndpoint(ENDPOINTS.ORDERS)
          .update(values.orderMasterId, values)
          .then((response) => {
            setOrderId(0);

            setNotify({ isOpen: true, message: "Order is updated." });
          })
          .catch((err) => {
            console.log(err);
          });
      }
    }
  };

  const openListOfOrders = () => {
    setOrderListVisibility(true);
  };

  const resetOrderForm = () => {
    resetFormControls();
    setOrderId(0);
  };

  return (
    <>
      <br />
      <Form onSubmit={submitOrderFunc}>
        <Grid container>
          <Grid item xs={6}>
            <Input
              disabled
              label="Order Number"
              name="orderNumber"
              value={values.orderNumber}
              InputProps={{
                startAdornment: (
                  <InputAdornment
                    className={classes.adormentText}
                    position="start"
                  >
                    #
                  </InputAdornment>
                ),
              }}
            />
            <br />
            <br />
            <Select
              label="Customers"
              name="customerId"
              value={values.customerId}
              options={customerList}
              onChange={handleInputChange}
              error={errors.customerId}
            ></Select>
          </Grid>
          <Grid item xs={6}>
            <Select
              label="Payment Methods"
              name="payMethod"
              value={values.payMethod}
              options={paymentMethodsArray}
              onChange={handleInputChange}
              error={errors.payMethod}
            ></Select>
            <br />
            <br />
            <Input
              disabled
              label="Checkout Total"
              name="grandTotal"
              value={values.grandTotal}
              InputProps={{
                startAdornment: (
                  <InputAdornment
                    className={classes.adormentText}
                    position="start"
                  >
                    $
                  </InputAdornment>
                ),
              }}
            />
            <br />
            <ButtonGroup className={classes.submitButtonGroup}>
              <MuiButton
                size="large"
                type="submit"
                startIcon={<RestaurantMenuIcon />}
              >
                Submit
              </MuiButton>
              <MuiButton
                size="small"
                startIcon={<ReplayIcon />}
                onClick={resetOrderForm}
              ></MuiButton>
            </ButtonGroup>

            <Button
              className={classes.orderButton}
              size="large"
              startIcon={<ReOrderIcon />}
              onClick={openListOfOrders}
            >
              My Orders
            </Button>
          </Grid>
        </Grid>
      </Form>
      <Popup
        title="List of Orders"
        openPopup={orderListVisibility}
        setOpenPopup={setOrderListVisibility}
      >
        <OrderList
          {...{ setOrderId, setOrderListVisibility, setNotify }}
        ></OrderList>
      </Popup>
      <Notification {...{ notify, setNotify }}></Notification>
    </>
  );
}
