
import { useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { CssBaseline, TextField, Button, Box, Grid, Paper, Typography } from '@mui/material';

function App() {
  const [markdown, setMarkdown] = useState('# Hello, world!\n\nThis is a simple markdown to PDF converter.');
  const previewRef = useRef(null);

  const handleDownloadPdf = () => {
    if (previewRef.current) {
      html2canvas(previewRef.current, { scale: 2 }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'pt',
          format: [canvas.width / 2, canvas.height / 2],
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2);
        pdf.save('download.pdf');
      });
    }
  };

  return (
    <>
      <CssBaseline />
      <Box sx={{ flexGrow: 1, p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Markdown to PDF Converter
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <TextField
              multiline
              rows={20}
              fullWidth
              variant="outlined"
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              label="Markdown Input"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 2, height: '100%' }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Preview
              </Typography>
              <Box ref={previewRef} sx={{ '& h1': { fontSize: '1.5rem' }, '& h2': { fontSize: '1.25rem' } }}>
                <ReactMarkdown>{markdown}</ReactMarkdown>
              </Box>
            </Paper>
          </Grid>
        </Grid>
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button variant="contained" size="large" onClick={handleDownloadPdf}>
            Download PDF
          </Button>
        </Box>
      </Box>
    </>
  );
}

export default App;
