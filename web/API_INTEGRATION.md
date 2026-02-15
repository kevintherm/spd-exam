# PREPTIME - Backend Integration

## Overview

The PREPTIME platform is now fully integrated with the backend API using **Axios** for HTTP requests and **Zustand** for state management.

## Architecture

### State Management (Zustand)

Three main stores manage the application state:

1. **`useAuthStore`** - Authentication & User Management
   - Login/Register functionality
   - Token management (localStorage)
   - User session persistence
   - Logout functionality

2. **`useCourseStore`** - Course Management
   - Fetch all courses
   - Create, update, delete courses
   - Get course by ID

3. **`useMaterialStore`** - Material & Comment Management
   - Fetch materials by course
   - CRUD operations for materials
   - Comment management (create, delete)

### API Client (`lib/api.js`)

Centralized axios instance with:
- Base URL configuration via environment variables
- Automatic token injection in headers
- 401 error handling (auto-logout)
- Organized API endpoints by resource

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user (register)
- `POST /api/users/authenticate` - Login

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create course
- `GET /api/courses/:courseId` - Get course by ID
- `PUT /api/courses/:courseId` - Update course
- `DELETE /api/courses/:courseId` - Delete course

### Materials
- `GET /api/courses/:courseId/materials` - Get all materials for a course
- `POST /api/courses/:courseId/materials` - Create material
- `GET /api/courses/:courseId/materials/:materialId` - Get material by ID
- `PUT /api/courses/:courseId/materials/:materialId` - Update material
- `DELETE /api/courses/:courseId/materials/:materialId` - Delete material

### Comments
- `GET /api/courses/:courseId/materials/:materialId/comments` - Get all comments
- `POST /api/courses/:courseId/materials/:materialId/comments` - Create comment
- `DELETE /api/courses/:courseId/materials/:materialId/comments/:commentId` - Delete comment

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:3000
```

## Features Implemented

### Authentication
- ✅ Login with email/password
- ✅ Registration with validation
- ✅ Password confirmation matching
- ✅ JWT token storage
- ✅ Automatic token injection
- ✅ Auto-redirect on 401 errors
- ✅ Logout functionality
- ✅ User profile display in navbar

### Dashboard
- ✅ Fetch courses on mount
- ✅ Dynamic course filters
- ✅ Fetch materials by selected course
- ✅ Search functionality (client-side)
- ✅ Loading states
- ✅ Empty states
- ✅ Error handling

### UI/UX
- ✅ Error messages display
- ✅ Loading indicators
- ✅ Disabled states during API calls
- ✅ Profile dropdown menu
- ✅ Navigation integration

## Usage Examples

### Login
```javascript
import useAuthStore from './store/useAuthStore';

const { login, isLoading, error } = useAuthStore();

const handleLogin = async (credentials) => {
  const result = await login(credentials);
  if (result.success) {
    // Redirect to dashboard
  }
};
```

### Fetch Courses
```javascript
import useCourseStore from './store/useCourseStore';

const { courses, fetchCourses, isLoading } = useCourseStore();

useEffect(() => {
  fetchCourses();
}, []);
```

### Fetch Materials
```javascript
import useMaterialStore from './store/useMaterialStore';

const { materials, fetchMaterials } = useMaterialStore();

const loadMaterials = async (courseId) => {
  await fetchMaterials(courseId);
};
```

## Error Handling

All API calls return a result object:
```javascript
{
  success: boolean,
  data?: any,
  error?: string
}
```

Errors are automatically stored in the respective store's `error` state and can be displayed to users.

## Token Management

- Tokens are stored in `localStorage` as `token`
- User data is stored in `localStorage` as `user` (JSON string)
- Tokens are automatically included in all API requests via axios interceptor
- On 401 errors, tokens are cleared and user is redirected to login

## Next Steps

To complete the integration:

1. **Backend Setup**: Ensure your backend API is running on the configured URL
2. **CORS Configuration**: Configure CORS on backend to allow requests from `http://localhost:5173`
3. **API Response Format**: Ensure backend responses match expected format:
   - Login/Register: `{ token, user }`
   - List endpoints: Array of objects
   - Single resource: Object with `id` field
4. **Testing**: Test all CRUD operations with actual backend
5. **Error Messages**: Customize error messages from backend
6. **Validation**: Add additional client-side validation as needed

## Dependencies

```json
{
  "axios": "^1.x.x",
  "zustand": "^4.x.x"
}
```

## File Structure

```
src/
├── lib/
│   └── api.js              # Axios client & API endpoints
├── store/
│   ├── useAuthStore.js     # Authentication state
│   ├── useCourseStore.js   # Course state
│   └── useMaterialStore.js # Material & comment state
├── pages/
│   ├── Login.jsx           # Login page (integrated)
│   ├── Register.jsx        # Register page (integrated)
│   └── Dashboard.jsx       # Dashboard (integrated)
└── components/
    └── Navbar.jsx          # Navbar with logout (integrated)
```
