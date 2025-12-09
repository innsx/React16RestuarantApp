import React, { useEffect, useState } from "react";
import { CreateAPIEndpoint, ENDPOINTS } from "../../api";
import Table from "../layouts/Table";
import { TableHead, TableRow, TableCell, TableBody } from "@material-ui/core";
import DeleteOutlineTwoToneIcon from "@material-ui/icons/DeleteOutlineTwoTone";

export default function OrderList(props) {
  const { setOrderId, setOrderListVisibility, resetFormControls, setNotify } =
    props;

  const [orderList, setOrderList] = useState([]);

  useEffect(() => {
    CreateAPIEndpoint(ENDPOINTS.ORDERS)
      .fetchAll()
      .then((response) => {
        setOrderList(response.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const showForUpdate = (id) => {
    setOrderId(id);

    setOrderListVisibility(false); //close popup dialog
  };

  const deleteOrder = (id) => {
    if (window.confirm("Are you sure you wanted to delete this record?")) {
      CreateAPIEndpoint(ENDPOINTS.ORDERS)
        .delete(id)
        .then((response) => {
          setOrderListVisibility(false);

          setOrderId(0);

          setNotify({
            isOpen: true,
            message: "Order has been deleted successfully.",
          });

          resetFormControls();
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };
  return (
    <>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Order No.</TableCell>
            <TableCell>Customer Name</TableCell>
            <TableCell>Payed With</TableCell>
            <TableCell>Order Total</TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orderList.map((item) => (
            <TableRow key={item.orderMasterId}>
              <TableCell onClick={(e) => showForUpdate(item.orderMasterId)}>
                {item.orderNumber}
              </TableCell>
              <TableCell onClick={(e) => showForUpdate(item.orderMasterId)}>
                {item.customer.customerName}
              </TableCell>
              <TableCell onClick={(e) => showForUpdate(item.orderMasterId)}>
                {item.payMethod}
              </TableCell>
              <TableCell onClick={(e) => showForUpdate(item.orderMasterId)}>
                {" $ " + item.grandTotal}
              </TableCell>
              <TableCell>
                <DeleteOutlineTwoToneIcon
                  color="secondary"
                  onClick={(e) => deleteOrder(item.orderMasterId)}
                ></DeleteOutlineTwoToneIcon>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
