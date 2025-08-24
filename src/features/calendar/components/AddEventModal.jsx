import { InputBase, TextField } from '@mui/material';
import CustomModal from '../../../components/CustomModal/CustomModal';
import { useEffect, useRef, useState } from 'react';

const AddEventModal = (props) => {
    const [title, setTitle] = useState('');
    const inputRef = useRef(null);

    //TODO: not working
    useEffect(() => {
        if (props.open) {
            inputRef.current?.focus?.();
        }
    }, [props.open]);

    return (
        <CustomModal {...props} title="Add Event" buttonProps={{
            confirm: {
                onClick: () => {
                    setTitle('');
                    props.buttonProps.confirm.onClick(title);
                }
            },
            cancel: {
                onClick: () => {
                    setTitle('');
                    props.buttonProps.cancel.onClick();
                }
            }
        }}>
            <InputBase
                fullWidth
                sx={{
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    padding: "8px",
                    fontSize: "16px",
                }}
                placeholder="Enter the title of the event"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                inputRef={inputRef}
                onSubmit={() => {
                    props.buttonProps.confirm.onClick(title);
                }}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        setTitle('');
                        props.buttonProps.confirm.onClick(title);
                    }
                }}
            />
        </CustomModal>
    )
}

export default AddEventModal;