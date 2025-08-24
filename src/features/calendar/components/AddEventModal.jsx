import CustomModal from '../../../components/CustomModal/CustomModal';
import { useEffect, useRef, useState } from 'react';
import { InputBase } from '@mui/material';

const AddEventModal = (props) => {
    const [title, setTitle] = useState('');
    const inputRef = useRef(null);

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
                    props.buttonProps?.confirm?.onClick?.(title);
                }
            },
            cancel: {
                onClick: () => {
                    setTitle('');
                    props.buttonProps?.cancel?.onClick?.();
                }
            }
        }}>
                <InputBase
                    fullWidth
                    sx={{
                        backgroundColor: "transparent",
                        borderBottom: "1px solid #ccc",
                        color: "white",
                        width: "100%",
                        outline: "none",
                        padding: "8px",
                        fontSize: "16px",
                    }}
                    autoFocus
                    type="text"
                    value={title}
                    placeholder="Enter the title of the event"
                    onChange={(e) => setTitle(e.target.value)}
                    ref={inputRef}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            setTitle('');
                            props.buttonProps?.confirm?.onClick?.(title);
                            props.onClose?.();
                        }
                    }}
                />
        </CustomModal>
    )
}

export default AddEventModal;