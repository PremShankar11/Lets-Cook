# Let's Cook

A full-stack recipe application that helps users discover, search, and save their favorite recipes.

## Project Structure

```
Let's_Cook/
├── Backend/                 # Spring Boot backend
│   └── recipies_backend/
│       ├── src/
│       │   ├── main/java/   # Java source code
│       │   └── test/java/   # Unit tests
│       ├── pom.xml          # Maven configuration
│       └── Dockerfile       # Docker configuration
├── Frontend/                # Angular frontend
│   ├── src/
│   ├── angular.json         # Angular configuration
│   └── package.json         # Node dependencies
└── docker-compose.yml       # Docker Compose setup
```

## Tech Stack

### Backend
- **Framework**: Spring Boot
- **Language**: Java
- **Build Tool**: Maven
- **Database**: (Configured in application.properties)
- **API Integration**: Spoonacular API for recipe data

### Frontend
- **Framework**: Angular 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started

### Prerequisites
- Java 11+ (for backend)
- Node.js 18+ (for frontend)
- Maven (for backend)
- npm (for frontend)
- Docker & Docker Compose (optional, for containerized setup)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd Backend/recipies_backend
   ```

2. Configure the application:
   - Edit `src/main/resources/application.properties` with your database and API credentials

3. Build the project:
   ```bash
   mvn clean install
   ```

4. Run the application:
   ```bash
   mvn spring-boot:run
   ```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will start on `http://localhost:4200`

### Docker Setup

To run the entire application using Docker Compose:

```bash
docker-compose up
```

This will start both the backend and frontend services.

## Features

- Search recipes by ingredients or cuisine
- View detailed recipe information
- Save favorite recipes
- User authentication
- CORS-enabled API for frontend integration

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Recipes
- `GET /api/recipes/search` - Search recipes
- `GET /api/recipes/{id}` - Get recipe details

### Favorites
- `GET /api/favorites` - Get user's favorite recipes
- `POST /api/favorites` - Add recipe to favorites
- `DELETE /api/favorites/{id}` - Remove from favorites

## Configuration

### Backend Configuration
Edit `Backend/recipies_backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/letscook
spring.datasource.username=root
spring.datasource.password=password
spoonacular.api.key=YOUR_API_KEY
```

### Frontend Configuration
Update API base URL in the Angular services as needed.

## Development

### Backend Development
- Java source files: `Backend/recipies_backend/src/main/java/com/letsCook/recipies_backend/`
- Services, Controllers, Repositories, and DTOs are organized by functionality

### Frontend Development
- Angular components: `Frontend/src/app/`
- Services for API communication
- Responsive UI with Angular Material or Bootstrap

## Testing

### Backend Tests
```bash
cd Backend/recipies_backend
mvn test
```

### Frontend Tests
```bash
cd Frontend
npm test
```

## Deployment

### Docker Build
```bash
docker-compose build
docker-compose up -d
```

### Manual Deployment
1. Build backend: `mvn clean package`
2. Build frontend: `npm run build`
3. Deploy JAR and dist folder to your server

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m 'Add your feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues or questions, please open an issue on GitHub.
