# Interactive Personal Blog Platform

## Project Description

This project is a personal blog platform developed as part of the 
Per Scholas Software Engineering Skills-Based Assessment (SBA).

The application allows users to create, view, edit, and delete blog 
posts. Users can share their thoughts, ideas, and experiences through 
a simple and responsive interface.

This project demonstrates JavaScript DOM manipulation, event handling, 
form validation, and data persistence using localStorage.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- HTML5 Constraint Validation API
- Browser localStorage
- Visual Studio Code
- Git and GitHub

## Features

- Create new blog posts with a title and content.
- Dynamically display blog posts.
- Generate a unique ID for each post using `crypto.randomUUID()`.
- Display the creation date and time of each post.
- Dynamically create Edit and Delete buttons for each post.
- Edit existing blog posts using a modal window.
- Cancel editing without modifying the original post.
- Confirm deletion before removing a blog post.
- Display the total number of blog posts.
- Display a message when no blog posts are available.
- Provide custom validation error messages.
- Display success messages after creating, updating, and deleting posts.
- Save and retrieve blog posts using localStorage.
- Provide a responsive layout for desktop and mobile devices.

## Form Validation

Both the Create Post form and the Edit Post form use the HTML5 
Constraint Validation API along with custom JavaScript validation.

The following validation rules are implemented:

- Post title is required.
- Post title must contain at least 5 characters.
- Post content is required.
- Post content must contain at least 50 characters.
- Empty inputs and whitespace-only inputs are not accepted.
- Invalid fields are highlighted with a red border.
- Valid fields are highlighted with a green border.
- Custom error messages are displayed below invalid fields.
- A validation summary is displayed when form submission fails.

## Project Structure

```text
Personal-Blog-Platform/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

- `index.html` - Contains the application structure, Create Post form,
  blog posts display section, and Edit Post modal.

- `style.css` - Contains the application styling, form validation 
  styling, button styling, modal styling, and responsive design.

- `script.js` - Contains the application functionality, DOM manipulation,
  form validation, event handling, and localStorage operations.

- `README.md` - Contains project documentation and reflection.

## How to Run the Application

1. Clone or download the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click on the `index.html` file.
5. Select **Open with Live Server**.
6. The application will open in the browser.

No additional JavaScript libraries or dependencies are required.

## How to Use the Application

### Create a Blog Post

1. Enter a valid post title.
2. Enter valid post content.
3. Click the **Create Post** button.
4. The new blog post will appear in the My Blog Posts section.
5. A success message will be displayed.

### Edit a Blog Post

1. Click the **Edit** button on an existing blog post.
2. The Edit Blog Post modal window will open.
3. The existing title and content will be populated in the modal.
4. Make the necessary changes.
5. Click the **Update Post** button.
6. The updated blog post will be displayed.

The user can also click **Cancel** or press the Escape key to close 
the modal without saving any changes.

### Delete a Blog Post

1. Click the **Delete** button on a blog post.
2. A confirmation message will appear.
3. Click **OK** to confirm deletion.
4. The selected blog post will be removed.
5. The total number of blog posts will be updated.

If the user clicks Cancel in the confirmation dialog, the blog post
will remain unchanged.

## JavaScript Concepts Used

The following JavaScript concepts were used in this project:

- Variables and constants
- Arrays and objects
- Functions and reusable functions
- Conditional statements
- Array methods such as `push()`, `find()`, `filter()`, and `forEach()`
- DOM element selection
- Dynamic element creation using `document.createElement()`
- Adding elements using `appendChild()`
- Event listeners
- Event delegation
- Custom data attributes using `dataset`
- HTML5 Constraint Validation API
- Modal windows using `showModal()` and `close()`
- JSON serialization and parsing
- Browser localStorage

## Data Persistence Using LocalStorage

The blog posts are stored in an array of objects called 
`blogPostsList`.

Each blog post contains the following properties:

- `id` - Unique identifier for the blog post.
- `postTitle` - Title of the blog post.
- `postContent` - Content of the blog post.
- `timestamp` - Creation date and time of the blog post.

The `savePosts()` function converts the blog posts array into a JSON 
string using `JSON.stringify()` and stores it in localStorage.

The `loadPosts()` function retrieves the saved posts from localStorage 
and converts them back into an array using `JSON.parse()`.

The application saves data whenever a blog post is created, updated,
or deleted. Previously saved posts are loaded when the application 
starts, allowing the data to remain available after refreshing the page.

## Testing and Edge Cases

The following test cases are used to verify the application.

| Test Case | Expected Result |
| --- | --- |
| Submit both fields empty | Required field error messages are displayed. |
| Enter only whitespace | Input is rejected. |
| Enter a title shorter than 5 characters | Title validation error is displayed. |
| Enter content shorter than 50 characters | Content validation error is displayed. |
| Enter exactly 5 title characters and 50 content characters | Blog post is created successfully. |
| Create multiple blog posts | All posts are displayed with unique IDs. |
| Click Edit on a blog post | Modal opens with the selected post details. |
| Enter invalid values in the Edit modal | Validation errors are displayed. |
| Update a blog post with valid values | Existing post is updated without creating a duplicate. |
| Cancel editing | Original blog post remains unchanged. |
| Press Escape while editing | Modal closes without saving changes. |
| Confirm deletion | Selected blog post is removed. |
| Cancel deletion | Selected blog post remains unchanged. |
| Delete all blog posts | Empty list message is displayed. |
| Refresh after creating a post | Created post remains available. |
| Refresh after updating a post | Updated values remain available. |
| Refresh after deleting a post | Deleted post does not reappear. |

## Reflection

### 1. What was your development process?

I started by creating the HTML structure and styling the application 
using CSS. I then implemented the Create Post functionality, form 
validation, and dynamic display of blog posts.

After completing the basic functionality, I added dynamically 
generated Edit and Delete buttons. I implemented a modal window 
for editing existing posts and used localStorage to save and retrieve 
blog posts.

### 2. What challenges did you encounter during the project?

One of the main challenges I faced was opening the Edit Post modal 
when the user clicked the dynamically created Edit button. I also 
needed to make sure that the correct blog post was selected for 
editing and deleting.

Another challenge was managing validation for both the Create Post 
form and the Edit Post form without repeating the same code.

I also encountered issues with previous success messages and form 
validation summaries remaining visible after the user entered new 
or corrected values.

### 3. How did you overcome these challenges?

I used unique IDs and custom data attributes to identify individual 
blog posts. I implemented event delegation to handle the dynamically 
created Edit and Delete buttons using a single event listener.

I resolved the modal opening issue by correcting the event delegation 
logic and adding the missing `resetEditForm()` function.

I created a reusable `validateField()` function to reduce duplicate 
validation code between the Create and Edit forms.

I also learned how to use input and blur events to manage outdated 
success messages and validation summaries.

Using `JSON.stringify()` and `JSON.parse()` helped me understand how 
to save and retrieve blog post objects using localStorage.

### 4. What improvements would you make if given more time?

If given more time, I would improve the application by adding search 
and filtering functionality so users can easily find specific blog 
posts.

I would also add post categories, image uploads, and a customized 
confirmation modal for deleting posts.

Additionally, I would improve localStorage error handling using 
`try...catch`, enhance accessibility, and test the application on 
different browsers and screen sizes.

## Known Limitations and Features Not Implemented

- Blog posts are stored locally in the browser.
- Posts are not synchronized across different devices.
- Clearing browser site data removes the saved blog posts.
- The application does not use a backend or database.
- User registration and authentication are not implemented.
- Search, filtering, and post categories are not implemented.
- Image uploads are not supported.
- Advanced localStorage error handling is not implemented.

## Learning Outcomes

Through this project, I gained a better understanding of JavaScript 
DOM manipulation, dynamic element creation, event delegation, form 
validation, and localStorage.

I also learned the importance of writing reusable functions, 
organizing JavaScript code, debugging errors, and handling different 
user interactions.

This project helped me improve my problem-solving skills and gain 
more confidence in developing interactive web applications.

