
import { useState, useRef, useEffect, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Highlight, themes } from 'prism-react-renderer';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Swal from 'sweetalert2';
import {
  CssBaseline,
  TextField,
  Button,
  Box,
  Grid,
  Paper,
  Typography,
  ThemeProvider,
  createTheme,
  IconButton,
  Toolbar,
  AppBar,
  ButtonGroup,
  Tooltip,
  CircularProgress
} from '@mui/material';
import {
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  FormatBold as BoldIcon,
  FormatItalic as ItalicIcon,
  FormatListBulleted as ListIcon,
  FormatListNumbered as NumberedListIcon,
  Code as CodeIcon,
  Link as LinkIcon,
  Title as TitleIcon,
  FormatQuote as QuoteIcon,
  Download as DownloadIcon
} from '@mui/icons-material';

const STORAGE_KEY = 'md-to-pdf-content';
const THEME_KEY = 'md-to-pdf-theme';

const defaultMarkdown = `# Markdown to PDF Converter

## Features
- **Live Preview** with syntax highlighting
- Dark/Light theme toggle
- Formatting toolbar
- Auto-save functionality

### Code Example
\`\`\`javascript
function hello() {
  console.log('Hello, World!');
}
\`\`\`

> This is a blockquote

- Bullet point 1
- Bullet point 2
- Bullet point 3

1. Numbered item
2. Another item
3. Last item

[Link example](https://github.com)
`;

function App() {
  const [markdown, setMarkdown] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved || defaultMarkdown;
  });
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark';
  });
  const [isDownloading, setIsDownloading] = useState(false);
  const previewRef = useRef(null);

  // Create theme based on mode
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: {
            main: '#1976d2',
          },
          secondary: {
            main: '#dc004e',
          },
        },
      }),
    [darkMode]
  );

  // Auto-save to localStorage
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, markdown);
    }, 1000);
    return () => clearTimeout(timeoutId);
  }, [markdown]);

  // Save theme preference
  useEffect(() => {
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleDownloadPdf = async () => {
    // Validate if markdown content is not empty
    if (!markdown.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Conteúdo Vazio',
        text: 'Não é possível gerar PDF sem conteúdo. Por favor, digite algo no editor primeiro.',
        confirmButtonText: 'Entendi',
        confirmButtonColor: '#1976d2',
      });
      return;
    }

    if (previewRef.current) {
      setIsDownloading(true);
      try {
        const canvas = await html2canvas(previewRef.current, {
          scale: 2,
          backgroundColor: darkMode ? '#121212' : '#ffffff'
        });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'pt',
          format: [canvas.width / 2, canvas.height / 2],
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2);
        pdf.save('markdown-document.pdf');

        // Success notification
        Swal.fire({
          icon: 'success',
          title: 'PDF Gerado!',
          text: 'Seu documento foi baixado com sucesso.',
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (error) {
        console.error('Error generating PDF:', error);
        Swal.fire({
          icon: 'error',
          title: 'Erro ao Gerar PDF',
          text: 'Ocorreu um erro ao gerar o PDF. Por favor, tente novamente.',
          confirmButtonText: 'OK',
          confirmButtonColor: '#1976d2',
        });
      } finally {
        setIsDownloading(false);
      }
    }
  };

  // Markdown formatting helpers
  const insertMarkdown = (before, after = '', placeholder = 'text') => {
    const textarea = document.querySelector('textarea');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = markdown.substring(start, end) || placeholder;
    const newText = markdown.substring(0, start) + before + selectedText + after + markdown.substring(end);

    setMarkdown(newText);

    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + before.length + selectedText.length + after.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const formatBold = () => insertMarkdown('**', '**', 'bold text');
  const formatItalic = () => insertMarkdown('*', '*', 'italic text');
  const formatCode = () => insertMarkdown('`', '`', 'code');
  const formatLink = () => insertMarkdown('[', '](url)', 'link text');
  const formatHeading = () => insertMarkdown('## ', '', 'Heading');
  const formatQuote = () => insertMarkdown('> ', '', 'quote');
  const formatBulletList = () => insertMarkdown('- ', '', 'list item');
  const formatNumberedList = () => insertMarkdown('1. ', '', 'list item');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* AppBar */}
        <AppBar position="static" elevation={1}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Markdown to PDF Converter
            </Typography>
            <Tooltip title={darkMode ? "Light mode" : "Dark mode"}>
              <IconButton color="inherit" onClick={toggleDarkMode}>
                {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>
          </Toolbar>
        </AppBar>

        {/* Main Content */}
        <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 } }}>
          <Grid container spacing={3}>
            {/* Editor Section */}
            <Grid item xs={12}>
              <Paper elevation={2} sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Editor
                </Typography>

                {/* Formatting Toolbar */}
                <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <ButtonGroup size="small" variant="outlined">
                    <Tooltip title="Bold">
                      <Button onClick={formatBold}>
                        <BoldIcon fontSize="small" />
                      </Button>
                    </Tooltip>
                    <Tooltip title="Italic">
                      <Button onClick={formatItalic}>
                        <ItalicIcon fontSize="small" />
                      </Button>
                    </Tooltip>
                    <Tooltip title="Code">
                      <Button onClick={formatCode}>
                        <CodeIcon fontSize="small" />
                      </Button>
                    </Tooltip>
                  </ButtonGroup>

                  <ButtonGroup size="small" variant="outlined">
                    <Tooltip title="Heading">
                      <Button onClick={formatHeading}>
                        <TitleIcon fontSize="small" />
                      </Button>
                    </Tooltip>
                    <Tooltip title="Quote">
                      <Button onClick={formatQuote}>
                        <QuoteIcon fontSize="small" />
                      </Button>
                    </Tooltip>
                  </ButtonGroup>

                  <ButtonGroup size="small" variant="outlined">
                    <Tooltip title="Bullet List">
                      <Button onClick={formatBulletList}>
                        <ListIcon fontSize="small" />
                      </Button>
                    </Tooltip>
                    <Tooltip title="Numbered List">
                      <Button onClick={formatNumberedList}>
                        <NumberedListIcon fontSize="small" />
                      </Button>
                    </Tooltip>
                  </ButtonGroup>

                  <ButtonGroup size="small" variant="outlined">
                    <Tooltip title="Link">
                      <Button onClick={formatLink}>
                        <LinkIcon fontSize="small" />
                      </Button>
                    </Tooltip>
                  </ButtonGroup>
                </Box>

                <TextField
                  multiline
                  rows={28}
                  fullWidth
                  variant="outlined"
                  value={markdown}
                  onChange={(e) => setMarkdown(e.target.value)}
                  placeholder="Type your Markdown here..."
                  sx={{
                    '& .MuiInputBase-root': {
                      fontFamily: '"Fira Code", "Courier New", monospace',
                      fontSize: '0.9rem',
                      minHeight: '600px',
                    }
                  }}
                />
              </Paper>
            </Grid>

            {/* Preview Section */}
            <Grid item xs={12}>
              <Paper elevation={2} sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Preview
                </Typography>
                <Box
                  ref={previewRef}
                  sx={{
                    p: 3,
                    minHeight: '400px',
                    maxHeight: '600px',
                    overflowY: 'auto',
                    border: '1px solid',
                    borderColor: darkMode ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)',
                    borderRadius: '8px',
                    backgroundColor: darkMode ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.02)',
                    '& h1': { fontSize: '2rem', mt: 2, mb: 1 },
                    '& h2': { fontSize: '1.5rem', mt: 1.5, mb: 1 },
                    '& h3': { fontSize: '1.25rem', mt: 1.5, mb: 0.75 },
                    '& p': { mb: 1, lineHeight: 1.6, whiteSpace: 'pre-wrap' },
                    '& br': {
                      display: 'block',
                      content: '""',
                      marginTop: '0.5em'
                    },
                    '& code': {
                      backgroundColor: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                      padding: '2px 6px',
                      borderRadius: '3px',
                      fontFamily: '"Fira Code", "Courier New", monospace',
                    },
                    '& pre': { mb: 2 },
                    '& ul, & ol': { mb: 1, pl: 3 },
                    '& li': { mb: 0.5 },
                    '& blockquote': {
                      borderLeft: '4px solid',
                      borderColor: 'primary.main',
                      pl: 2,
                      py: 0.5,
                      my: 2,
                      fontStyle: 'italic',
                    },
                    '& a': {
                      color: 'primary.main',
                      textDecoration: 'none',
                      '&:hover': { textDecoration: 'underline' }
                    }
                  }}
                >
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      br({ node, ...props }) {
                        return <br {...props} />;
                      },
                      p({ node, children, ...props }) {
                        return <p {...props}>{children}</p>;
                      },
                      code({ node, inline, className, children, ...props }) {
                        const match = /language-(\w+)/.exec(className || '');
                        const language = match ? match[1] : '';

                        if (!inline && match) {
                          return (
                            <Highlight
                              theme={darkMode ? themes.vsDark : themes.github}
                              code={String(children).replace(/\n$/, '')}
                              language={language}
                            >
                              {({ className, style, tokens, getLineProps, getTokenProps }) => (
                                <pre
                                  className={className}
                                  style={{
                                    ...style,
                                    padding: '16px',
                                    borderRadius: '8px',
                                    overflow: 'auto',
                                    margin: '16px 0',
                                  }}
                                >
                                  {tokens.map((line, i) => (
                                    <div key={i} {...getLineProps({ line })}>
                                      {line.map((token, key) => (
                                        <span key={key} {...getTokenProps({ token })} />
                                      ))}
                                    </div>
                                  ))}
                                </pre>
                              )}
                            </Highlight>
                          );
                        }

                        return (
                          <code className={className} {...props}>
                            {children}
                          </code>
                        );
                      },
                    }}
                  >
                    {markdown}
                  </ReactMarkdown>
                </Box>
              </Paper>
            </Grid>
          </Grid>

          {/* Download Button */}
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              onClick={handleDownloadPdf}
              disabled={isDownloading}
              startIcon={isDownloading ? <CircularProgress size={20} /> : <DownloadIcon />}
            >
              {isDownloading ? 'Generating PDF...' : 'Download PDF'}
            </Button>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
