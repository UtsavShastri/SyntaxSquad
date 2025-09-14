# CropBot - Smart Crop Advisory System

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-2.0.0-green.svg)](package.json)
[![Architecture](https://img.shields.io/badge/architecture-modular-orange.svg)](docs/ARCHITECTURE.md)

A modern, AI-powered chatbot interface designed specifically for agricultural advisory services. Built with clean architecture, modular design, and Claude/ChatGPT-style UI for optimal user experience.

## Quick Start (Non‑Developers)

Pick one of these easy options:

- Windows: double‑click `start.bat` (opens http://127.0.0.1:8000)
- macOS/Linux: run `scripts/start.sh` (you may need `chmod +x scripts/start.sh`)
- Any OS with Python: double‑click `serve.py` or run `python serve.py`

Then click the “API Key” button in the sidebar to paste your Google Gemini API key. You can clear or update it anytime.

Notes:
- An internet connection is required for AI responses.
- If Python is not installed, the Windows/macOS scripts will open `index.html` directly as a fallback. Some features may work better when served via the local server.

## ✨ Features

### 🤖 **AI-Powered Intelligence**
- **Gemini 2.0 Flash Integration**: Advanced AI responses for farming queries
- **Context-Aware Conversations**: Remembers previous discussions for better advice
- **Expert Agricultural Knowledge**: Specialized in Indian farming practices
- **Markdown Support**: Rich text formatting for better readability

### 🎤 **Voice Interaction**
- **Speech-to-Text**: Voice input for hands-free interaction
- **Cross-Browser Support**: Works on all modern browsers
- **Real-time Feedback**: Visual indicators for voice status

### 📱 **Modern UI/UX**
- **Claude/ChatGPT Style Interface**: Familiar, professional design
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Accessibility**: ARIA labels, keyboard navigation, high contrast support
- **Clean Typography**: Professional system fonts for readability

### 🌾 **Agricultural Expertise**
- **Crop Selection**: Season and location-based recommendations
- **Pest Management**: Organic and IPM approaches
- **Irrigation Planning**: Water management strategies
- **Market Intelligence**: Pricing and selling guidance
- **Government Schemes**: Information about farmer support programs

## 🏗️ Architecture

### Clean, Modular Design
```
src/
├── components/     # UI Components
├── services/       # Business Logic
├── utils/         # Helper Functions
├── config/        # Configuration
└── styles/        # Modular CSS
```

### Key Principles
- **Separation of Concerns**: Each module has a single responsibility
- **Modular CSS**: Component-based styling for maintainability
- **ES6 Modules**: Modern JavaScript with clean imports/exports
- **Error Handling**: Graceful degradation and user-friendly messages

## 🚀 Quick Start

### Prerequisites
- Modern web browser with ES6 module support
- Internet connection for AI functionality

### Installation
1. **Clone or download** the project files
2. Easiest: double‑click `start.bat` (Windows) or run `scripts/start.sh` (macOS/Linux)
3. Alternatively: run `python serve.py` or `python -m http.server 8000`
4. **Click “API Key”** in the sidebar to set your key

### Development Setup
```bash
# Serve with a local HTTP server (recommended)
python -m http.server 8000
# or
npx http-server
# or
php -S localhost:8000
```

Then open http://127.0.0.1:8000

## 🔧 Configuration

### API Configuration
Update `src/config/constants.js` to modify:
- AI model parameters
- API endpoints
- UI constants
- Feature toggles

### Styling
Modify individual CSS files in `src/styles/` for:
- Color schemes
- Typography
- Layout adjustments
- Responsive breakpoints

## 📖 Usage

### Basic Interaction
1. **Type messages** in the input field
2. **Use quick actions** for common queries
3. **Voice input** via microphone button
4. **Clear conversation** with sidebar button

### Advanced Features
- **Context awareness**: Ask follow-up questions
- **Markdown rendering**: Rich text responses
- **Offline fallback**: Basic responses when AI unavailable
- **Responsive design**: Works on all screen sizes

## 🛠️ Development

### Project Structure
See [ARCHITECTURE.md](docs/ARCHITECTURE.md) for detailed documentation.

### Key Components
- **ChatComponent**: Main UI orchestrator
- **AIService**: Gemini API integration
- **ConversationService**: Chat history management
- **VoiceService**: Speech recognition handling

### Adding Features
1. **Services**: Add new business logic in `src/services/`
2. **Components**: Create UI components in `src/components/`
3. **Styles**: Add component styles in `src/styles/`
4. **Configuration**: Update constants in `src/config/`

## 🔒 Security

### Data Protection
- **No persistent storage**: Conversations cleared on refresh
- **Input sanitization**: XSS protection for user content
- **API key security**: Client-side only (development setup)

### Recommended Production Setup
- **Environment variables**: Store API keys securely
- **Backend proxy**: Route API calls through your server
- **HTTPS**: Always use secure connections
- **Content Security Policy**: Implement CSP headers

## 🌍 Browser Support

### Supported Browsers
- **Chrome 61+**
- **Firefox 60+**
- **Safari 11+**
- **Edge 79+**

### Feature Detection
- **ES6 modules**: Automatic fallback for older browsers
- **Voice recognition**: Graceful degradation when unsupported
- **CSS Grid**: Fallback layouts for older browsers

## 🤝 Contributing

### Development Guidelines
1. **Follow architecture**: Maintain separation of concerns
2. **Test thoroughly**: Cross-browser and device testing
3. **Document changes**: Update README and architecture docs
4. **Code style**: Consistent formatting and naming

### Reporting Issues
- **Bug reports**: Include browser, steps to reproduce
- **Feature requests**: Describe use case and benefit
- **Security issues**: Report privately via email

## 📋 Roadmap

### Planned Features
- [ ] **Multi-language support** (Hindi, regional languages)
- [ ] **Offline PWA capability** with service workers
- [ ] **Image recognition** for pest/disease identification
- [ ] **Location-based advice** using GPS
- [ ] **Weather integration** for real-time recommendations
- [ ] **Government API integration** for scheme information

### Technical Improvements
- [ ] **Unit test suite** with Jest
- [ ] **Build system** with Webpack/Vite
- [ ] **CI/CD pipeline** for automated testing
- [ ] **Performance monitoring** with analytics
- [ ] **Dark mode support** for better accessibility

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google Gemini**: For AI capabilities
- **Font Awesome**: For iconography
- **Marked.js**: For markdown parsing
- **Modern CSS**: For responsive design patterns

## 📞 Support

### Getting Help
- **Documentation**: Check [ARCHITECTURE.md](docs/ARCHITECTURE.md)
- **Issues**: Create GitHub issue with details
- **Community**: Join discussions in issues

### For Farmers
This tool is designed to be simple and accessible. If you encounter any difficulties:
1. Try the quick action buttons
2. Use simple, clear language
3. Ask follow-up questions for clarification
4. Use voice input if typing is difficult

---

**Built with ❤️ for farmers and agricultural communities worldwide** 🌾
