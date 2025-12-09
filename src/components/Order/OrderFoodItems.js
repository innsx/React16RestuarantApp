import {
  Button,
  ButtonGroup,
  IconButton,
  List,
  ListItem,
  ListItemSecondaryAction,
  ListItemText,
  Paper,
  makeStyles,
} from "@material-ui/core";
import React from "react";
import DeleteTwoToneIcon from "@material-ui/icons/DeleteTwoTone";
import { roundTo2DecimalPoint } from "../utils";

//makeStyles arrow function that takes theme object as an argument. The theme object contains various styling configurations
const useStyles = makeStyles((theme) => ({
  paperRoot: {
    margin: "15px 0px",
    "&:hover": {
      cursor: "pointer",
    },
    "&:hover $deleteButton": {
      display: "block",
    },
  },

  buttonGroup: {
    backgroundColor: "#E3E3E3",
    borderRadius: 8,
    "& .MuiButtonBase-root": {
      border: "none",
      minWidth: "25px",
    },
  },

  deleteButton: {
    display: "none",
    "& .MuiButtonBase-root": {
      color: "#E81719",
    },
    hover: {
      backgroundColor: "#6c4cedff",
    },
  },

  totalPerItem: {
    fontWeight: "bolder",
    fontSize: "1.2em",
    margin: "0px 10px",
  },
}));

export default function OrderFoodItems(props) {
  //the passed-in props parameter is BEING DE-structured
  const { values, setValues } = props;

  let orderFoodItemsProps = values.orderDetails;

  // if (values.orderDetails !== null) {
  //   console.log(values.orderDetails);
  // }

  //filtering out the item at that index or with that id
  const removeFoodItemFunc = (index, id) => {
    //uses the spread syntax (...) in JavaScript to create a shallow copy of the properties
    // and values from an existing object named values into a new object named ordersToDelete.
    let ordersToDelete = { ...values };

    ordersToDelete.orderDetails = ordersToDelete.orderDetails.filter(
      (_, i) => i !== index
    );

    if (id !== 0) {
      ordersToDelete.orderdetailsIds += id + ",";
    }
    // It updates the component state or values of one or more fields using a shallow merge with the properties of the ordersToDelete object
    setValues({ ...ordersToDelete });
  };

  //increment and decrement foodItem in pagination
  const updateQuantity = (index, value) => {
    let x = { ...values };
    let foodItem = x.orderDetails[index];

    //check if foodItem is greater than 0 else DO NOT Decrement
    if (foodItem.quantity + value > 0) {
      foodItem.quantity += value;
      setValues({ ...x });
    }
  };

  const classes = useStyles();

  return (
    <List>
      {orderFoodItemsProps.length === 0 ? (
        <ListItem>
          <ListItemText
            primary="Please select your food item:"
            primaryTypographyProps={{
              style: {
                textAlign: "center",
                fontStyle: "italic",
                fontWeight: "bolder",
                fontSize: "25px",
              },
            }}
          ></ListItemText>
        </ListItem>
      ) : (
        orderFoodItemsProps.map((item, index) => (
          <Paper key={index} className={classes.paperRoot}>
            <ListItem>
              <ListItemText
                // The primary prop takes the item.foodItemName string and renders it as the main text
                primary={item.foodItemName}
                primaryTypographyProps={{
                  component: "h1",
                  sytle: {
                    fontWeight: "500",
                    fontSize: "1.2em",
                  },
                }}
                secondary={
                  <>
                    <ButtonGroup size="small" className={classes.buttonGroup}>
                      <Button
                        onClick={(e) => {
                          updateQuantity(index, -1);
                        }}
                      >
                        -
                      </Button>
                      <Button disable>{item.quantity}</Button>
                      <Button
                        onClick={(e) => {
                          updateQuantity(index, 1);
                        }}
                      >
                        +
                      </Button>
                    </ButtonGroup>
                    <span className={classes.totalPerItem}>
                      {" $ " +
                        roundTo2DecimalPoint(
                          item.quantity * item.foodItemPrice
                        )}
                    </span>
                  </>
                }
                secondaryTypgraphyProps={{ component: "div" }}
              ></ListItemText>
              <ListItemSecondaryAction className={classes.deleteButton}>
                <IconButton
                  disableRipple
                  onClick={(e) => removeFoodItemFunc(index, item.orderdetailId)}
                >
                  <DeleteTwoToneIcon />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          </Paper>
        ))
      )}
    </List>
  );
}
