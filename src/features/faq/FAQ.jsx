import { Accordion, AccordionSummary, AccordionDetails, Box, Typography } from "@mui/material";
import { faqData } from "../../data/mockData";
import { ExpandMore } from "@mui/icons-material";

const FAQ = () => {
  return (
    <Box>
     {
      faqData.map((faq) => (
        <Accordion
          key={faq.id}

        >
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Typography variant="h5">{faq.question}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="h6">{faq.answer}</Typography>
          </AccordionDetails>
        </Accordion>
      ))
     }
    </Box>
  )
};

export default FAQ;
