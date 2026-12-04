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
- Dynamically create Edit and Delete icon buttons for each post.
- Edit existing blog posts using a modal window.
- Cancel editing without modifying the original post.
- Confirm deletion before removing a blog post.
- Display the total number of blog posts.
- Display a message when no blog posts are available.
- Display custom validation errors for individual fields.
- Display a detailed summary of validation errors.
- Dynamically update the error summary when errors are corrected.
- Reset previous validation styling and error messages when the user starts modifying a Create Post field.
- Display success messages after creating, updating, and deleting posts.
- Clear previous success messages when the user starts entering a new blog post.
- Display success messages after creating, updating, and deleting posts.
- Save and retrieve blog posts using localStorage.
- Provide a responsive layout for desktop and mobile devices.

## Form Validation

Both the Create Post form and the Edit Post form use the HTML5 
Constraint Validation API and custom JavaScript validation.

- The title is required and must contain at least 5 characters.
- The content is required and must contain at least 50 characters.
- Empty and whitespace-only inputs are not accepted.
- Individual fields are validated when the user leaves the field 
  using the blur event.
- Both fields are validated when the form is submitted.
- Invalid fields display a red border and a custom error message.
- Valid fields display a green border.
- Invalid submissions display a detailed error summary containing 
  the actual validation messages from the title and content fields.
- The error summary is updated when individual validation errors 
  are corrected and cleared when both fields are valid.
- Previous validation styling and individual error messages are 
  cleared when the user starts modifying a Create Post field.
- Validation is not performed on every keystroke.
- Reusable functions are used to reduce duplicate validation code 
  and manage form error summaries.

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

No additional JavaScript libraries or package installations are 
required. Font Awesome icons are loaded through a CDN and require 
an internet connection.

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
| Submit both fields with invalid values | The error summary displays both validation messages. |
| Submit with only one invalid field | The error summary displays only the invalid field message. |
| Correct one invalid field and leave the field | The corrected field's error is removed from the summary. |
| Correct both invalid fields and leave the fields | The error summary disappears. |
| Leave the field with a valid value | The field displays a green border. |
| Start entering a new post after successful creation | The previous success message disappears. |
| Start entering a new post after updating or deleting a post | The previous success message disappears. |
| Submit invalid values in the Edit Post modal | Individual validation messages and a detailed error summary are displayed. |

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

Another challenge was displaying a detailed validation error summary 
instead of a generic error message. I wanted the summary to display 
the actual validation messages from both the title and content fields.

One more challenge was managing validation for both the Create Post 
form and the Edit Post form without repeating the same code.

I also encountered issues with previous success messages and form 
validation summaries remaining visible after the user entered new 
or corrected values.

### 3. How did you overcome these challenges?

### 3. How did I solve these challenges?

I used unique IDs and data attributes to identify individual posts. 
I used event delegation to handle the dynamically created Edit and 
Delete buttons. I corrected the event listener and added the missing 
modal reset function.

I created a reusable `validateField()` function to reduce duplicate 
validation code between the Create and Edit Post forms.

To display a detailed error summary, I created a reusable 
`displayFormErrorSummary()` function that collects individual 
validation messages into an array and dynamically creates an 
unordered list using DOM manipulation.

I used blur events to validate individual fields and update the 
error summary when validation errors were corrected.

I also created a reusable `resetFieldValidation()` function to clear 
previous custom validation errors, individual error messages, and 
validation styling when the user starts modifying a Create Post field.

Additionally, I used input event listeners to clear previous success 
messages when the user starts entering a new blog post.

These improvements helped me understand the difference between 
validating user input and managing previous validation states. 
They also helped me improve code reusability and the overall user 
experience.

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

