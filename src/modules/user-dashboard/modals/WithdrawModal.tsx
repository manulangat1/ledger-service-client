// import { Button, Modal, styled, TextField } from "@mui/material";
// import React, { useState } from "react";

// function getModalStyle() {
//   const top = 49;
//   const left = 44;

//   return {
//     top: `${top}%`,
//     left: `${left}%`,
//     transform: `translate(-${top}%, -${left}%)`,
//     outline: "none",
//   };
// }

// const PaperSection = styled("section")(({ theme }) => ({
//   position: "absolute",
//   width: "25%",
//   maxHeight: "75vh",
//   overflow: "auto",
//   backgroundColor: theme.palette.background.paper,
//   borderRadius: "5px",
//   boxShadow: theme.shadows[5],
//   padding: theme.spacing(2, 4, 3),

//   [theme.breakpoints.down("md")]: {
//     width: "90%",
//     marginLeft: "-5%",
//   },
// }));

// function WithdrawModal({ open, handleClick, onClose, id }: any) {
//   const [amount, setAmount] = useState("");
//   const [modalStyle] = useState(getModalStyle);
//   return (
//     <Modal
//       open={open}
//       onClose={() => onClose()}
//       aria-labelledby="modal-modal-title"
//       aria-describedby="modal-modal-description"
//     >
//       <PaperSection style={modalStyle}>
//         <form onSubmit={(e) => handleClick(id, amount, e)}>
//           <div className="form-group">
//             <TextField
//               className="form-groups"
//               label="Amount"
//               variant="outlined"
//               fullWidth
//               type="number"
//               onChange={(e) => setAmount(e.target.value)}
//             />
//           </div>
//           <Button type="submit" variant="contained">
//             Withdraw
//           </Button>
//         </form>
//       </PaperSection>
//     </Modal>
//   );
// }

// export default WithdrawModal;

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

interface WithdrawModalProps {
  open: boolean;
  handleClick: (
    id: number,
    amount: string,
    e: React.FormEvent<HTMLFormElement>
  ) => void;
  onClose: () => void;
  id: number;
}

function WithdrawModal({ open, handleClick, onClose, id }: WithdrawModalProps) {
  const [amount, setAmount] = useState("");

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="withdraw-modal-title"
      aria-describedby="withdraw-modal-description"
    >
      <PaperSection>
        <Typography
          id="withdraw-modal-title"
          variant="h6"
          fontWeight={600}
          textAlign="center"
        >
          Withdraw Funds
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
            Withdraw
          </Button>
        </form>
      </PaperSection>
    </Modal>
  );
}

export default WithdrawModal;
