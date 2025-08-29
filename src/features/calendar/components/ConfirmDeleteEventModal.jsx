import { Typography } from '@mui/material';
import CustomModal from '../../../components/CustomModal/CustomModal';

const ConfirmDeleteEventModal = (props) => {
  return (
    <CustomModal {...props} title="Delete Event">
      <Typography variant="h6">
        Are you sure you want to delete this event?
      </Typography>
    </CustomModal>
  );
};

export default ConfirmDeleteEventModal;
