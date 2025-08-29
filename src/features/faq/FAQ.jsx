import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Typography,
} from '@mui/material';
import { faqData } from '../../data/mockData';
import { ExpandMore } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

const FAQ = () => {
  const theme = useTheme();
  return (
    <Box>
      {faqData.map((faq) => (
        <Accordion key={faq.id}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Typography variant="h5" color={theme.palette.grey[200]}>
              {faq.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="h6" color={theme.palette.grey[100]}>
              {faq.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default FAQ;
