import {
  Button,
  Modal,
  styled,
  TextField,
  Typography,
  Box,
} from "@mui/material";
import React, { useState } from "react";

const PaperSection = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "30%",
  maxWidth: 400,
  maxHeight: "70vh",
  backgroundColor: theme.palette.background.paper,
  borderRadius: "12px",
  boxShadow: theme.shadows[5],
  padding: theme.spacing(4),
  outline: "none",
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(3),

  [theme.breakpoints.down("md")]: {
    width: "90%",
    padding: theme.spacing(3),
  },
}));

interface TopUpProps {
  open: boolean;
  handleClick: (
    id: number,
    amount: string,
    e: React.FormEvent<HTMLFormElement>
  ) => void;
  onClose: () => void;
  id: number;
}

function TopUp({ open, handleClick, onClose, id }: TopUpProps) {
  const [amount, setAmount] = useState("");

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="topup-modal-title"
      aria-describedby="topup-modal-description"
    >
      <PaperSection>
        <Typography
          id="topup-modal-title"
          variant="h6"
          fontWeight={600}
          textAlign="center"
        >
          Top Up Wallet
        </Typography>

        <form
          onSubmit={(e) => handleClick(id, amount, e)}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          <TextField
            label="Amount"
            variant="outlined"
            fullWidth
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{
              py: 1.5,
              fontWeight: 600,
              textTransform: "none",
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "#1565c0",
              },
            }}
          >
            Top Up
          </Button>
        </form>
      </PaperSection>
    </Modal>
  );
}

export default TopUp;
