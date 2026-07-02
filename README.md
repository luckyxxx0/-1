# PDF AI Summary Website

A modern, responsive web application for uploading PDF files and generating AI-powered summaries.

## Features

- 📤 **PDF Upload**: Drag & drop or browse to upload PDF files
- 🎨 **Modern Design**: Material UI inspired design with smooth animations
- 📱 **Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- 📋 **Copy to Clipboard**: Easy copy functionality for summaries
- 💾 **Download Summary**: Save summaries as text files
- ⚡ **Fast & Lightweight**: Pure HTML, CSS, and JavaScript - no frameworks required

## Project Structure

```
pdf-ai-summary/
├── index.html          # Main upload page
├── summary.html        # Summary display page
├── styles.css          # All styling
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required for basic functionality

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/pdf-ai-summary.git
cd pdf-ai-summary
```

2. Open `index.html` in your web browser:
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

## Usage

1. **Upload PDF**: 
   - Open `index.html` in your browser
   - Drag and drop a PDF file or click "Browse Files"
   - Click "Generate Summary"

2. **View Summary**:
   - Wait for processing (simulated)
   - View the AI-generated summary
   - Copy or download the summary as needed

3. **Upload Another**:
   - Click "Upload Another PDF" to return to the upload page

## Customization

### Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #1976d2;
    --success-color: #4caf50;
    --error-color: #f44336;
    /* ... other colors */
}
```

### API Integration

To connect to a real AI backend, modify `handleSubmit()` in `script.js`:

```javascript
async function handleSubmit() {
    const formData = new FormData();
    formData.append('pdf', selectedFile);

    try {
        const response = await fetch('YOUR_API_ENDPOINT', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();
        localStorage.setItem('summaryResult', JSON.stringify(result));
        window.location.href = 'summary.html';
    } catch (error) {
        showToast('Failed to process PDF', 'error');
    }
}
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations and flexbox
- **JavaScript (ES6+)**: File handling and interactivity
- **Material Icons**: Google's Material Design icons
- **Roboto Font**: Google's Roboto font family

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Features Roadmap

- [ ] Real AI integration (OpenAI, Google AI, etc.)
- [ ] Multiple file format support
- [ ] User authentication
- [ ] Summary history
- [ ] Export to PDF/DOCX
- [ ] Multi-language support
- [ ] Dark mode

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Material Design by Google
- Roboto Font by Google
- Material Icons by Google

## Contact

Your Name - [@yourusername](https://github.com/yourusername)

Project Link: [https://github.com/yourusername/pdf-ai-summary](https://github.com/yourusername/pdf-ai-summary)
