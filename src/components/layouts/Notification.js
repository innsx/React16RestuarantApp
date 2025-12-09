import { makeStyles, Snackbar } from "@material-ui/core";
import { Alert } from "@material-ui/lab";
import React from "react";

const useStyles = makeStyles((theme) => ({
  root: {
    top: theme.spacing(9),
    "& .MuiAlert-root": {
      backgroundColor: "#f3b33d",
      color: "#000",
    },
    "& .MuiAlert-icon": {
      color: "#000",
    },
  },
}));

export default function Notification(props) {
  const { notify, setNotify } = props;

  const classes = useStyles();

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setNotify({ ...notify, isOpen: false });
  };

  return (
    // using snackbar component to show notification
    <Snackbar
      autoHideDuration={3000}
      className={classes.root}
      open={notify.isOpen}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      onClose={handleClose}
    >
      <Alert onClose={handleClose}>{notify.message}</Alert>
    </Snackbar>
  );
}
