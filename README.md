# Web Audio Player

A functional audio player web application built with HTML, CSS, and JavaScript. Features basic playback controls, progress tracking, and a simple user interface.

## Project Overview

This is a straightforward audio player that plays a single MP3 file with basic controls. The interface includes play/pause functionality, a seekable progress bar, and time display.

## Project Structure

```
mp3-player/
├── index.html          # Main HTML document
├── script.js           # Audio control logic
├── output.css          # Styling (likely Tailwind compiled)
├── audio/              # Contains the MP3 audio file
│   └── Mohsen Chavoshi - Amoo Zanjir Baf [ Lyric Video ].mp3
└── img/                # UI images and album art
    ├── back.png        # Back button icon
    ├── menu.png        # Menu button icon
    ├── WhatsApp Image 2026-02-04 at 10.33.19 PM.jpeg  # Album artwork
    ├── previous.png    # Previous track icon
    ├── play-button.png # Play button icon
    ├── play.png        # Alternative play icon
    └── next-track.png  # Next track icon
```

## Features

- **Audio Playback**: Play and pause functionality
- **Progress Tracking**: Visual progress bar that updates in real-time
- **Time Display**: Shows current time and total duration
- **Basic UI**: Clean interface with album art and controls
- **Seek Functionality**: Clickable progress bar to jump to different parts of the track

## Technical Implementation

### HTML Structure

- Uses semantic HTML5 with `<audio>` element
- Image-based UI controls (previous, play/pause, next)
- Range input for progress bar
- Time display elements

### JavaScript Functionality

- Audio element control (play/pause)
- Progress bar synchronization with audio playback
- Time formatting (seconds to MM:SS)
- Event listeners for user interactions
- Dynamic UI updates based on playback state

### CSS/Design

- Fixed-width container (384px/96 in Tailwind units)
- Teal color scheme (#7AB2B2)
- Rounded corners and subtle shadows
- Responsive image containers

## How to Use

1. **Clone or download** the repository files
2. **Ensure all files maintain their structure** (especially relative paths)
3. **Open `index.html`** in any modern web browser
4. **Click the play button** to start audio playback
5. **Use the progress slider** to navigate through the track

## Code Notes

**Key JavaScript Functions:**

- `togglePlay()`: Handles play/pause toggling
- `formatTime()`: Converts seconds to MM:SS format
- Event listeners for `timeupdate`, `loadedmetadata`, and `input` events

**UI Behavior:**

- Play and pause buttons toggle visibility
- Progress bar updates in real-time during playback
- Clicking the progress bar seeks to that position in the audio

## Known Limitations

- Only supports one audio file (hardcoded)
- No volume control
- No playlist functionality
- No keyboard shortcuts
- Basic error handling
- Responsive design limited to the fixed container

## Potential Enhancements

To extend this project, consider adding:

1. Volume control slider
2. Playlist support with multiple tracks
3. Keyboard shortcuts (space for play/pause)
4. Mobile touch optimizations
5. Audio visualization
6. Custom CSS for better responsiveness
7. Local storage for playback position

## Browser Compatibility

Should work in all modern browsers that support:

- HTML5 Audio API
- ES6 JavaScript
- CSS3 Flexbox

## License

This project is provided as-is for educational and personal use.

---

**Note**: This project uses a specific audio file ("Amoo Zanjir Baf" by Mohsen Chavoshi) and corresponding album art. Replace these files with your own content if needed.
