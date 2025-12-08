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
    "&: hover": {
      backgroundColor: "#7b5104ff",
    },
  },
}));

export default function OrderForm(props) {
  const { values, handleInputChange } = props;

  const classes = useStyles();

  const [customerList, setCustomerList] = useState([]);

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

  return (
    <Form>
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
          <Select
            label="Customers"
            name="customerId"
            value={values.customerId}
            options={customerList}
            onChange={handleInputChange}
          ></Select>
        </Grid>
        <Grid item xs={6}>
          <Select
            label="Payment Methods"
            name="paymentMethod"
            value={values.paymentMethod}
            options={paymentMethodsArray}
            onChange={handleInputChange}
          ></Select>
          <Input
            disabled
            label="Grand Total"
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
              type="submit"
            ></MuiButton>
          </ButtonGroup>

          <Button size="large" startIcon={<ReOrderIcon />}>
            Orders
          </Button>
        </Grid>
      </Grid>
    </Form>
  );
}
