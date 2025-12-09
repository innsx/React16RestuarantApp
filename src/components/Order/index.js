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
  payMethod: "none",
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
    setErrors,
    handleInputChange,
    resetFormControls,
  } = UseForm(getFreshModelObject);

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <OrderForm
          {...{
            values,
            setValues,
            errors,
            setErrors,
            handleInputChange,
            resetFormControls,
          }}
        />
      </Grid>
      <Grid item xs={6}>
        <SearchFoodItem {...{ values, setValues }}></SearchFoodItem>
      </Grid>
      <Grid item xs={6}>
        <OrderFoodItems
          // JavaScript syntax used within JSX to pass props to OrderFoodItems component
          // This line passes props OrderFoodItems component to communicate back to its parent component when a user wants to remove a specific item.
          {...{ values, setValues }}
        ></OrderFoodItems>
      </Grid>
    </Grid>
  );
}
