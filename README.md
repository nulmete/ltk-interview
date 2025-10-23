The challenge will be scoped to fit within 30 minutes, focusing on core skills relevant to the role.

## Code Challenge

### Challenge Title:

**Build a Mini Fullstack Product Review Application**

### Description:

You will build a simple fullstack application that allows users to view a list of products and submit reviews for each product. The frontend should be built using React.js with state management (Context API or Redux), and the backend should be a minimal Node.js Express API serving product data and accepting new reviews.

### Requirements:

Backend (Node.js + Express):

- Implement two RESTful endpoints:

1.  `GET /products` - Returns a list of products. Each product has an `id`, `name`, and an array of `reviews`.
        2.  `POST /products/:id/reviews` - Accepts a review object `{ reviewer: string, rating: number (1-5), comment: string }` and adds it to the product’s reviews.

- Store data in-memory (no database required).

- Validate the review input (rating must be 1-5, reviewer and comment non-empty).

- Return appropriate HTTP status codes and error messages.

Frontend (React.js):

- Display the list of products fetched from the backend.
- For each product, display its name and existing reviews.
- Provide a form to submit a new review for a selected product.
- Use React state management (Context API or Redux) to manage product and review state.
- Handle form validation and display error messages.
- Show loading states while fetching or submitting data.
- Write at least one unit test for a React component or a backend route handler.

### Constraints:

- The entire challenge should be solvable within 30 minutes.
- Use only free and publicly available tools.
- No database setup required; in-memory storage is sufficient.
- You may use `create-react-app` or similar boilerplate for frontend.
- Use `express` for backend.
- Testing can be done with Jest (frontend or backend).

---

### Solution

#### Frontend

Located in `app` directory. Run with `npm run dev`. Run tests with `npm test`

TODOs:

- add form validation (manually or via `zod` schemas)
- add path aliases to tsconfig
- add more tests
- evolve folder structure once project gets more complex

#### Backend

Located in `api` directory. Run with `node index.js`.

TODOs:

- add tests
- evolve folder structure once project gets more complex
- add TypeScript
- add a real DB layer
