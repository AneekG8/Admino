import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

const CustomModal = ({
  open,
  onClose,
  title,
  children,
  buttonProps: {
    confirm: { text: confirmText, onClick: confirmOnClick } = {},
    cancel: { text: cancelText, onClick: cancelOnClick } = {},
  } = {},
}) => {
  const theme = useTheme();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDialog-paper': {
          backgroundColor: theme.palette.background.default,
          minWidth: '400px',
          minHeight: '250px',
        },
      }}
    >
      <DialogTitle variant="h3">{title}</DialogTitle>
      <DialogContent>{children}</DialogContent>
      <DialogActions>
        <Button
          type="submit"
          variant="contained"
          sx={{ backgroundColor: theme.palette.greenAccent[500] }}
          onClick={() => {
            confirmOnClick?.();
            onClose?.();
          }}
        >
          {confirmText || 'Confirm'}
        </Button>
        <Button
          variant="contained"
          sx={{ backgroundColor: theme.palette.grey[500] }}
          onClick={() => {
            cancelOnClick?.();
            onClose?.();
          }}
        >
          {cancelText || 'Cancel'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CustomModal;
