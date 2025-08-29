import { Box, List, ListItem, ListItemText, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import { useTheme } from '@mui/material';
import { formatDate } from '@fullcalendar/core/index.js';
import AddEventModal from './components/AddEventModal';
import ConfirmDeleteEventModal from './components/ConfirmDeleteEventModal';

const Calendar = () => {
  const theme = useTheme();
  const [currentEvents, setCurrentEvents] = useState(
    JSON.parse(localStorage.getItem('events')) || []
  );
  const [selectedDate, setSelectedDate] = useState(null);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [isConfirmDeleteEventModalOpen, setIsConfirmDeleteEventModalOpen] =
    useState(false);

  const handleDateSelect = (selected) => {
    const calendarApi = selected.view.calendar;
    calendarApi.unselect();
    setSelectedDate(selected);
    setIsAddEventModalOpen(true);
  };

  const handleEventClick = (selected) => {
    setSelectedDate(selected);
    setIsConfirmDeleteEventModalOpen(true);
  };

  const handleAddEvent = (title) => {
    const calendarApi = selectedDate.view.calendar;
    if (title) {
      calendarApi.addEvent({
        id: `${selectedDate.dateStr}-${title}`,
        title,
        start: selectedDate.startStr,
        end: selectedDate.endStr,
        allDay: selectedDate.allDay,
      });
    }
  };

  const handleDeleteEvent = () => {
    selectedDate.event.remove();
  };

  useEffect(() => {
    setCurrentEvents(JSON.parse(localStorage.getItem('events')) || []);
  }, []);

  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(currentEvents));
  }, [currentEvents]);

  return (
    <Box display="flex" gap={2}>
      {/* Events List */}
      <Box
        flex="1 1 20%"
        bgcolor={theme.palette.primary[400]}
        p="16px"
        borderRadius="4px"
        height="75vh"
        display="flex"
        flexDirection="column"
      >
        <Typography variant="h5">Events</Typography>
        <List
          sx={{
            overflow: 'auto',
            flex: '1',
          }}
        >
          {currentEvents.map((event) => (
            <ListItem
              key={event.id}
              sx={{
                backgroundColor: theme.palette.greenAccent[500],
                margin: '8px 0',
                borderRadius: '2px',
              }}
            >
              <ListItemText
                primary={event.title}
                secondary={
                  <Typography>
                    {formatDate(event.start, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </Typography>
                }
              />
            </ListItem>
          ))}
        </List>
      </Box>
      {/* Calendar */}
      <Box flex="1 1 80%">
        <FullCalendar
          height="75vh"
          plugins={[
            dayGridPlugin,
            timeGridPlugin,
            interactionPlugin,
            listPlugin,
          ]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay,listMonth',
          }}
          editable={true}
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          select={handleDateSelect}
          eventClick={handleEventClick}
          eventsSet={setCurrentEvents}
          initialEvents={currentEvents}
        />
      </Box>
      {isAddEventModalOpen && (
        <AddEventModal
          open={isAddEventModalOpen}
          onClose={() => {
            setIsAddEventModalOpen(false);
            setSelectedDate(null);
          }}
          buttonProps={{
            confirm: {
              onClick: (title) => {
                handleAddEvent(title);
              },
            },
          }}
        />
      )}
      <ConfirmDeleteEventModal
        open={isConfirmDeleteEventModalOpen}
        onClose={() => {
          setIsConfirmDeleteEventModalOpen(false);
          setSelectedDate(null);
        }}
        buttonProps={{
          confirm: {
            onClick: () => {
              handleDeleteEvent();
            },
          },
        }}
      />
    </Box>
  );
};

export default Calendar;
