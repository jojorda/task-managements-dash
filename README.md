# Task Management Dashboard

A modern React-based task management dashboard that interacts with a FastAPI backend.

## Features

- ✅ View and manage tasks
- ✅ Create new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Generate and download PDF reports
- ✅ Modern UI with Tailwind CSS
- ✅ State management with Redux Toolkit
- ✅ TypeScript support

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **API Client**: Axios
- **PDF Generation**: jsPDF
- **Routing**: React Router DOM

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:8000
```

### 3. Start Development Server

```bash
npm start
```

The application will be available at `http://localhost:3000`.

## Backend API Requirements

The dashboard expects a FastAPI backend with the following endpoints:

### Base URL
- Default: `http://localhost:8000`
- Configurable via `REACT_APP_API_URL` environment variable

### Endpoints

#### GET /tasks
Get all tasks
```json
{
  "data": [
    {
      "id": 1,
      "title": "Task Title",
      "description": "Task Description",
      "completed": false,
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ],
  "message": "Tasks retrieved successfully",
  "success": true
}
```

#### POST /tasks
Create a new task
```json
{
  "title": "Task Title",
  "description": "Task Description (optional)"
}
```

#### PUT /tasks/{id}
Update a task
```json
{
  "title": "Updated Title",
  "description": "Updated Description",
  "completed": true
}
```

#### DELETE /tasks/{id}
Delete a task

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx   # Main dashboard component
│   ├── TaskList.tsx    # Task list display
│   ├── TaskForm.tsx    # Task creation/editing form
│   └── PDFReport.tsx   # PDF report generation
├── services/           # API services
│   └── api.ts         # Axios API client
├── store/             # Redux store
│   ├── index.ts       # Store configuration
│   └── taskSlice.ts   # Task state management
├── types/             # TypeScript type definitions
│   └── task.ts        # Task-related types
├── utils/             # Utility functions
│   └── pdfGenerator.ts # PDF generation utility
└── App.tsx            # Main application component
```

## Usage

### Task Management
1. **View Tasks**: Navigate to the "Tasks" tab to see all your tasks
2. **Create Task**: Click "Create New Task" or use the "Create Task" tab
3. **Edit Task**: Click the "Edit" button on any task
4. **Toggle Completion**: Click the checkbox next to a task title
5. **Delete Task**: Click the "Delete" button (with confirmation)

### PDF Reports
1. Navigate to the "Report" tab
2. View task statistics and summary
3. Click "Download Report" to generate and download a PDF
4. The PDF includes:
   - Task summary with completion statistics
   - Detailed list of all tasks
   - Task status and dates
   - Generation timestamp

## Development

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### Code Style

- TypeScript for type safety
- Functional components with hooks
- Redux Toolkit for state management
- Tailwind CSS for styling
- ESLint and Prettier for code formatting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.