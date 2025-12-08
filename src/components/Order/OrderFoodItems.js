import {
  IconButton,
  List,
  ListItem,
  ListItemSecondaryAction,
  ListItemText,
  Paper,
} from "@material-ui/core";
import React from "react";
import DeleteTwoToneIcon from "@material-ui/icons/DeleteTwoTone";

export default function OrderFoodItems(props) {
  //the passed-in props parameter is BEING DE-structured
  const { orderFoodItemsProps, removeFoodItemProps } = props;

  return (
    <List>
      {orderFoodItemsProps.map((item, index) => (
        <Paper key={index}>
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
            ></ListItemText>
            <ListItemSecondaryAction>
              <IconButton
                disableRipple
                onClick={(e) => removeFoodItemProps(index, item.orderdetailsId)}
              >
                <DeleteTwoToneIcon />
              </IconButton>
            </ListItemSecondaryAction>
          </ListItem>
        </Paper>
      ))}
    </List>
  );
}
