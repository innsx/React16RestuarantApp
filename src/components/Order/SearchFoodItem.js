import React, { useState, useEffect } from "react";
import { CreateAPIEndpoint, ENDPOINTS } from "../../api";
import {
  List,
  ListItem,
  ListItemText,
  Paper,
  InputBase,
  IconButton,
  makeStyles,
  ListItemSecondaryAction,
} from "@material-ui/core";

import SearchTwoToneIcon from "@material-ui/icons/SearchTwoTone";
// import PageviewTwoToneIcon from "@material-ui/icons/PageviewTwoTone";
import PlusOneTwoToneIcon from "@material-ui/icons/PlusOneTwoTone";
import ArrowForwardIosTwoToneIcon from "@material-ui/icons/ArrowForwardIosTwoTone";

const useStyeles = makeStyles((theme) => ({
  searchPaper: {
    padding: "2px 4px",
    display: "flex",
    alignItems: "center",
  },

  searchInput: {
    marginLeft: theme.spacing(1.5),
    flex: 1,
  },

  listRoot: {
    marginTop: theme.spacing(1),
    maxHeight: 450,
    overflow: "auto",
    "& li: hover": {
      cursor: "pointer",
      backgroundcolor: "#E3E3E3",
    },
    "& li:hover .MuiButtonBase-root": {
      display: "block",
      color: "#000",
    },
    "& .MuiButtonBase-root": {
      display: "none",
    },
    "& .MuiButtonBase-root: hover": {
      backgroundcolor: "transparent",
    },
  },
}));

export default function SearchFoodItem(props) {
  const [foodItems, setFoodItems] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [searchList, setSearchList] = useState([]);

  const classes = useStyeles();

  const { values, setValues } = props;

  let orderedFoodItems = values.orderDetails;

  const addFoodItem = (foodItem) => {
    // declaring & initializing orderDetailsObj
    let orderDetailsObj = {
      orderMasterId: values.orderMasterId,
      orderDetails: 0,
      foodItemId: foodItem.foodItemId,
      quantity: 1,
      customerId: values.customerId,
      foodItemPrice: foodItem.price,
      foodItemName: foodItem.foodItemName,
    };

    setValues({
      ...values,
      orderDetails: [...values.orderDetails, orderDetailsObj],
    });
  };

  useEffect(() => {
    CreateAPIEndpoint(ENDPOINTS.FOODITEMS)
      .fetchAll()
      .then((result) => {
        setFoodItems(result.data);
        setSearchList(result.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  useEffect(() => {
    let foodItemsArray = [...foodItems];

    foodItemsArray = foodItemsArray.filter((y) => {
      return (
        y.foodItemName.toLowerCase().includes(searchKey.toLocaleLowerCase()) &&
        orderedFoodItems.every((item) => item.foodItemId !== y.foodItemId)
      );
    });

    setSearchList(foodItemsArray);
  }, [searchKey, orderedFoodItems, foodItems]);

  return (
    <>
      <Paper className={classes.searchPaper}>
        <InputBase
          placeholder="Search Food Items"
          className={classes.searchInput}
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
        >
          <IconButton>
            <SearchTwoToneIcon />
          </IconButton>
        </InputBase>
      </Paper>

      <List className={classes.listRoot}>
        {searchList.map((item, index) => (
          <ListItem key={index} onClick={(e) => addFoodItem(item)}>
            <ListItemText
              primary={item.foodItemName}
              secondary={"$" + item.foodItemPrice}
            ></ListItemText>
            <ListItemSecondaryAction>
              <IconButton onClick={(e) => addFoodItem(item)}>
                <PlusOneTwoToneIcon />
                <ArrowForwardIosTwoToneIcon />
              </IconButton>
            </ListItemSecondaryAction>
          </ListItem>
        ))}
      </List>
    </>
  );
}
