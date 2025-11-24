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

interface TransferModalProps {
  open: boolean;
  handleClick: (
    id: number,
    amount: string,
    username: string,
    e: React.FormEvent<HTMLFormElement>
  ) => void;
  onClose: () => void;
  id: number;
}

function TransferModal({ open, handleClick, onClose, id }: TransferModalProps) {
  const [amount, setAmount] = useState("");
  const [username, setUsername] = useState("");

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="transfer-modal-title"
      aria-describedby="transfer-modal-description"
    >
      <PaperSection>
        <Typography
          id="transfer-modal-title"
          variant="h6"
          fontWeight={600}
          textAlign="center"
        >
          Transfer Funds
        </Typography>

        <form
          onSubmit={(e) => handleClick(id, amount, username, e)}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          <TextField
            label="Username"
            variant="outlined"
            fullWidth
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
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
            Transfer
          </Button>
        </form>
      </PaperSection>
    </Modal>
  );
}

export default TransferModal;
