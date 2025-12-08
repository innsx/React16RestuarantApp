import React from "react";
import OrderForm from "./OrderForm";
import UseForm from "../hooks/UseForm";
import { Grid } from "@material-ui/core";
import SearchFoodItem from "./SearchFoodItem";
import OrderFoodItems from "./OrderFoodItems";

const generatedOrderNumber = () =>
  Math.floor(100000 + Math.random() * 90000).toString();

const getFreshModelObject = () => ({
  orderMasterId: 0,
  orderNumber: generatedOrderNumber(),
  customerId: 0,
  paymentMethod: "none",
  grandTotal: 0,
  deletedOrderItemIds: "",
  orderDetails: [],
});

export default function Order() {
  // DE-Structuring variables and functions from the object getFreshModelObject returned by the useForm hook
  // So then can be used within Order component
  const {
    values,
    setValues,
    errors,
    // setErrors,
    handleInputChange,
    // resetFormControls,
  } = UseForm(getFreshModelObject);

  const addFoodItem = (foodItem) => {
    // declaring & initializing orderDetailsObj
    let orderDetailsObj = {
      orderMasterId: values.orderMasterId,
      orderDetails: 0,
      foodItemId: foodItem.foodItemId,
      quantity: 1,
      customerId: values.customerId,
      foodItemPrice: foodItem.foodItemPrice,
      foodItemName: foodItem.foodItemName,
    };

    setValues({
      ...values,
      orderDetails: [...values.orderDetails, orderDetailsObj],
    });
  };

  //filtering out the item at that index or with that id
  const removeFoodItemFunc = (index, id) => {
    //uses the spread syntax (...) in JavaScript to create a shallow copy of the properties
    // and values from an existing object named values into a new object named ordersToDelete.
    let ordersToDelete = { ...values };

    ordersToDelete.orderDetails = ordersToDelete.orderDetails.filter(
      (_, i) => i !== index
    );

    // It updates the component state or values of one or more fields using a shallow merge with the properties of the ordersToDelete object
    setValues({ ...ordersToDelete });
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <OrderForm {...{ values, errors, handleInputChange }} />
      </Grid>
      <Grid item xs={6}>
        <SearchFoodItem
          {...{
            addFoodItem,
            orderedFoodItems: values.orderDetails,
            removeFoodItemFunc,
          }}
        ></SearchFoodItem>
      </Grid>
      <Grid item xs={6}>
        <OrderFoodItems
          // JavaScript syntax used within JSX to pass props to OrderFoodItems component
          // This line passes the actual data orderFoodItemsProps: values.orderDetails of the food order
          // & removeFoodItemFunc function that allows the OrderFoodItems component to communicate back to its parent component when a user wants to remove a specific item.
          {...{ orderFoodItemsProps: values.orderDetails, removeFoodItemFunc }}
        ></OrderFoodItems>
      </Grid>
    </Grid>
  );
}
