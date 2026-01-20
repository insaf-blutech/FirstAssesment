# Time Tracker Application

A React-based time tracking application built with Vite, Tailwind CSS, and Axios.

## Features

### Task 1: Hierarchical Display
- **Clients, Projects, and Tasks Tree View**
  - Expandable/collapsible tree structure
  - Click to expand clients and see their projects
  - Click to expand projects and see their tasks
  - Click on any task to select it for creating time entries
  - Visual hierarchy with color-coded levels

### Task 2: Time Entries List
- **Comprehensive Time Entry Display**
  - Table view with columns: ID, Task ID, Comment, Start, End, Created At
  - Pagination support (20 entries per page)
  - Previous/Next navigation buttons
  - Shows total count and current page information
  - Edit button for each entry
  - Optional filtering by selected task

### Task 3: Create/Update Time Entry Form
- **Create New Time Entry**
  - Task ID input (auto-filled when task is selected from tree)
  - Comment text area
  - Start and End time pickers (ISO 8601 format)
  - Form validation (ensures end time is after start time)
  - Success message with new entry ID

- **Update Existing Time Entry**
  - Click "Edit" button on any time entry in the list
  - Form pre-filled with existing data
  - Update and save changes
  - Success message with updated entry ID
  - Cancel button to exit edit mode

### Error Handling
- 404 errors (entry not found)
- 400 errors (invalid input)
- Network errors
- Meaningful error messages displayed to user
- Retry buttons for failed requests

### Additional Features
- Rate limit awareness (displayed in footer)
- Responsive design with Tailwind CSS
- Loading states for all API calls
- Clean, modern UI with proper spacing and colors

## API Configuration

- **API Key**: `t2On0w9hkjQNrfnKEaO7FhsVrfPLXZS2`
- **Base URL**: `https://interview-api.memtime-demo.deno.net/api/v1`
- **Rate Limit**: 15 requests per 60 seconds

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
time-tracker/
├── src/
│   ├── components/
│   │   ├── HierarchyTree.jsx      # Client/Project/Task tree view
│   │   ├── TimeEntriesList.jsx    # Time entries table with pagination
│   │   └── TimeEntryForm.jsx      # Create/Update form
│   ├── services/
│   │   └── api.js                 # Axios API client and endpoints
│   ├── App.jsx                    # Main application component
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Tailwind CSS imports
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Dependencies

- **React**: UI framework
- **Vite**: Build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API requests
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing

## Usage Guide

1. **View Hierarchy**: Click on clients to expand and see projects, then click on projects to see tasks
2. **Select Task**: Click on any task in the tree to auto-fill the Task ID in the form
3. **Create Entry**: Fill in the comment and time fields, then click "Create Entry"
4. **View Entries**: Scroll down to see all time entries in the table
5. **Edit Entry**: Click "Edit" on any entry to modify it
6. **Pagination**: Use Previous/Next buttons to navigate through time entries

## Technical Implementation

### API Service (`src/services/api.js`)
- Configured Axios instance with base URL and authentication
- Request/response interceptors for logging and error handling
- Separate functions for each API endpoint
- Proper error propagation to components

### Components

#### HierarchyTree
- Manages state for expanded clients and projects
- Lazy loads projects and tasks on demand
- Handles API errors with retry functionality
- Emits task selection events to parent

#### TimeEntriesList
- Implements pagination with limit/offset
- Filters by task ID when task is selected
- Formats dates for display
- Handles edit button clicks

#### TimeEntryForm
- Dual mode: create or update
- Form validation before submission
- Converts datetime-local input to ISO 8601
- Success/error message display
- Auto-reset after successful creation

#### App
- Orchestrates all components
- Manages shared state (selected task, editing entry)
- Handles component communication
- Provides refresh mechanism

## API Endpoints Used

- `GET /clients` - Fetch all clients
- `GET /clients/:id/projects` - Fetch projects for a client
- `GET /projects/:id/tasks` - Fetch tasks for a project
- `GET /time-entries` - Fetch time entries with pagination
- `POST /time-entries` - Create new time entry
- `PUT /time-entries/:id` - Update existing time entry

## Notes

- All timestamps are in ISO 8601 format
- The API includes pretty-printed JSON responses
- Rate limiting is enforced at 15 requests per 60 seconds
- Authorization header is automatically included in all requests
