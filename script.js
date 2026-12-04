// Get Post Title and Post Content fields
const inputPostTitle = document.getElementById("postTitle");
const inputPostContent = document.getElementById("postContent");

// Get the blog posts list
const postsList = document.getElementById("postsList");

// Get the blog post form
const blogPostsForm = document.getElementById("blogPostForm");

// Get validation error message elements
const postTitleError = document.getElementById("postTitleError");
const postContentError = document.getElementById("postContentError");

// Get form error, status message and post count elements
const formError = document.getElementById("formError");
const statusMessage = document.getElementById("statusMessage");
const postCount = document.getElementById("postCount");

// Get edit modal and form
const editModal = document.getElementById("editModal");

const editPostForm = document.getElementById("editPostForm");

// Get edit form input fields
const inputEditPostTitle = document.getElementById("editPostTitle");

const inputEditPostContent = document.getElementById("editPostContent");

// Get edit form error elements
const editPostTitleError = document.getElementById("editPostTitleError");

const editPostContentError = document.getElementById("editPostContentError");

const editFormError = document.getElementById("editFormError");

// Get modal cancel button
const cancelEditBtn = document.getElementById("cancelEditBtn");

// Empty array to store blog post objects
let blogPostsList = [];

// Track the post currently being edited
let editingPostId = null;

// Initialize validation rules for both forms
function initializeValidation() {

    // Create Post form validation
    inputPostTitle.required = true;

    inputPostTitle.minLength = 5;

    inputPostContent.required = true;

    inputPostContent.minLength = 50;

    // Edit Post form validation
    inputEditPostTitle.required = true;

    inputEditPostTitle.minLength = 5;

    inputEditPostContent.required = true;

    inputEditPostContent.minLength = 50;

}


// Function to display an error message
function showError(inputElement, errorElement, message) {

    // Set custom validation error
    inputElement.setCustomValidity(message);

    // Display the error message
    errorElement.textContent = message;

    // Remove valid styling
    inputElement.classList.remove("valid");

    // Add invalid styling
    inputElement.classList.add("invalid");

}


// Function to clear an error message
function clearError(inputElement, errorElement) {

    // Clear custom validation error
    inputElement.setCustomValidity("");

    // Remove the error message
    errorElement.textContent = "";

    // Remove invalid styling
    inputElement.classList.remove("invalid");

    // Add valid styling
    inputElement.classList.add("valid");

}

// Reusable function to validate a post input field
function validateField(inputElement, errorElement, fieldName) {

    // Clear previous custom validation error
    inputElement.setCustomValidity("");

    // Check if the field is empty
    if (inputElement.validity.valueMissing ||
        inputElement.value.trim() === "") {

        showError(
            inputElement,
            errorElement,
            `${fieldName} is required.`
        );

        return false;

    }

    // Check minimum field length
    else if (inputElement.validity.tooShort ||
        inputElement.value.trim().length < inputElement.minLength) {

        showError(
            inputElement,
            errorElement,
            `${fieldName} must be at least ${inputElement.minLength} characters long.`
        );

        return false;

    }

    // Clear validation errors if the field is valid
    else {

        clearError(inputElement, errorElement);

        return true;

    }

}

// Validate Create Post title
function validatePostTitle() {

    return validateField(
        inputPostTitle,
        postTitleError,
        "Post Title"
    );

}

// Validate Create Post content
function validatePostContent() {

    return validateField(
        inputPostContent,
        postContentError,
        "Post Content"
    );

}

// Validate Edit Post title
function validateEditPostTitle() {

    return validateField(
        inputEditPostTitle,
        editPostTitleError,
        "Post Title"
    );

}


// Validate Edit Post content
function validateEditPostContent() {

    return validateField(
        inputEditPostContent,
        editPostContentError,
        "Post Content"
    );

}

// Function to open a selected blog post for editing
function editPost(postId) {

    // Find the selected blog post using its unique ID
    const selectedPost = blogPostsList.find(post => {

        return post.id === postId;

    });

    // Stop if the selected post does not exist
    if (!selectedPost) {

        return;

    }

    // Reset previous edit form validation and fields
    resetEditForm();

    // Store the ID of the post being edited
    editingPostId = selectedPost.id;

    // Populate the modal with existing post title
    inputEditPostTitle.value = selectedPost.postTitle;

    // Populate the modal with existing post content
    inputEditPostContent.value = selectedPost.postContent;

    // Clear previous status message
    statusMessage.textContent = "";

    // Open the modal window
    editModal.showModal();

}


// Function to display all blog posts dynamically
function renderPosts() {

    // Clear previously displayed posts
    postsList.innerHTML = "";

    // Display total number of blog posts
    postCount.textContent = `Total Posts: ${blogPostsList.length}`;

    // Display a message if there are no posts
    if (blogPostsList.length === 0) {

        const emptyMessage = document.createElement("li");

        emptyMessage.textContent = "No blog posts available.";

        emptyMessage.classList.add("empty-message");

        postsList.appendChild(emptyMessage);

        return;

    }

    // Loop through each blog post
    blogPostsList.forEach(post => {

        // Create a list item
        const postListItem = document.createElement("li");

        postListItem.classList.add("blog-post");

        // Store the unique post ID
        postListItem.dataset.id = post.id;

        // Create the blog post title
        const titleElement = document.createElement("h3");

        titleElement.textContent = post.postTitle;

        titleElement.classList.add("post-title");

        // Create the blog post timestamp
        const dateElement = document.createElement("p");

        dateElement.textContent =
            `Posted on: ${new Date(post.timestamp).toLocaleString()}`;

        dateElement.classList.add("post-date");

        // Create the blog post content
        const contentElement = document.createElement("p");

        contentElement.textContent = post.postContent;

        contentElement.classList.add("post-content");

        // Create a container for buttons
        const buttonContainer = document.createElement("div");

        buttonContainer.classList.add("post-buttons");

        // Create Edit button
        const editButton = document.createElement("button");

        editButton.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';

        editButton.title = "Edit Post";

        editButton.type = "button";

        editButton.classList.add("edit-btn");

        editButton.dataset.action = "edit";

        // Create Delete button
        const deleteButton = document.createElement("button");

        deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';

        deleteButton.type = "button";

        deleteButton.classList.add("delete-btn");

        deleteButton.dataset.action = "delete";

        deleteButton.title = "Delete Post";

        deleteButton.setAttribute("aria-label", "Delete Post");

        // Append buttons to the button container
        buttonContainer.appendChild(editButton);

        buttonContainer.appendChild(deleteButton);

        // Append all elements to the list item
        postListItem.appendChild(titleElement);

        postListItem.appendChild(dateElement);

        postListItem.appendChild(contentElement);

        postListItem.appendChild(buttonContainer);

        // Append the list item to the posts list
        postsList.appendChild(postListItem);

    });

}

// Function to reset the blog post form
function resetForm() {

    // Clear form fields
    blogPostsForm.reset();

    // Clear custom validation errors
    inputPostTitle.setCustomValidity("");

    inputPostContent.setCustomValidity("");

    // Clear displayed error messages
    postTitleError.textContent = "";

    postContentError.textContent = "";

    formError.textContent = "";

    // Remove validation styling
    inputPostTitle.classList.remove("valid", "invalid");

    inputPostContent.classList.remove("valid", "invalid");

}

// Clear the form validation summary when both fields are valid
function clearFormSummary(titleInput, contentInput, errorSummary) {

    if (titleInput.validity.valid &&
        contentInput.validity.valid &&
        titleInput.value.trim().length >= titleInput.minLength &&
        contentInput.value.trim().length >= contentInput.minLength) {

        errorSummary.textContent = "";

    }

}

// Function to display a summary of form validation errors
function displayFormErrorSummary(
    titleError,
    contentError,
    errorSummary
) {

    // Clear the previous validation summary
    errorSummary.innerHTML = "";

    // Create an array to store error messages
    const errors = [];

    // Add title error if it exists
    if (titleError.textContent !== "") {

        errors.push(titleError.textContent);

    }

    // Add content error if it exists
    if (contentError.textContent !== "") {

        errors.push(contentError.textContent);

    }

    // Stop if there are no errors
    if (errors.length === 0) {

        return;

    }

    // Create the summary heading
    const summaryHeading = document.createElement("p");

    summaryHeading.textContent =
        "Please correct the following errors:";

    summaryHeading.classList.add("error-summary-heading");

    // Create an unordered list
    const errorList = document.createElement("ul");

    // Loop through all validation errors
    errors.forEach(error => {

        // Create a list item
        const errorItem = document.createElement("li");

        // Assign the error message
        errorItem.textContent = error;

        // Append the error to the list
        errorList.appendChild(errorItem);

    });

    // Append heading to the error summary
    errorSummary.appendChild(summaryHeading);

    // Append error list to the error summary
    errorSummary.appendChild(errorList);

}

// Validate title when the user leaves the input field
inputPostTitle.addEventListener("blur", function () {

    // Validate the post title
    validatePostTitle();

    // Update the summary if it is already displayed
    if (formError.textContent !== "") {

        displayFormErrorSummary(
            postTitleError,
            postContentError,
            formError
        );

    }

});


// Validate content when the user leaves the textarea
inputPostContent.addEventListener("blur", function () {

    // Validate the post content
    validatePostContent();

    // Update the summary if it is already displayed
    if (formError.textContent !== "") {

        displayFormErrorSummary(
            postTitleError,
            postContentError,
            formError
        );

    }

});

// Validate Edit Post title
inputEditPostTitle.addEventListener("blur", function () {

    validateEditPostTitle();

    if (editFormError.textContent !== "") {

        displayFormErrorSummary(
            editPostTitleError,
            editPostContentError,
            editFormError
        );

    }

});


// Validate Edit Post content
inputEditPostContent.addEventListener("blur", function () {

    validateEditPostContent();

    if (editFormError.textContent !== "") {

        displayFormErrorSummary(
            editPostTitleError,
            editPostContentError,
            editFormError
        );

    }

});

// Function to clear previous status messages
function clearStatusMessage() {

    statusMessage.textContent = "";

}

// Clear previous status messages when entering a new post
inputPostTitle.addEventListener("input", clearStatusMessage);

inputPostContent.addEventListener("input", clearStatusMessage);

// Function to delete a blog post
function deletePost(postId) {

    // Ask for confirmation
    const confirmDelete = confirm(
        "Are you sure you want to delete this blog post?"
    );

    // Stop if the user cancels
    if (!confirmDelete) {

        return;

    }

    // Remove the selected post from the array
    blogPostsList = blogPostsList.filter(post => {

        return post.id !== postId;

    });

    // Save updated posts to localStorage
    savePosts();

    // Display updated blog posts
    renderPosts();

    // Display success message
    statusMessage.textContent =
        "Blog post deleted successfully!";

}

// Function to update an existing blog post
function updatePost() {

    // Find the blog post currently being edited
    const selectedPost = blogPostsList.find(post => {

        return post.id === editingPostId;

    });

    // Stop if the selected blog post does not exist
    if (!selectedPost) {

        return false;

    }

    // Update the existing post title
    selectedPost.postTitle = inputEditPostTitle.value.trim();

    // Update the existing post content
    selectedPost.postContent = inputEditPostContent.value.trim();

    // Return true after successful update
    return true;

}

// Function to reset the Edit Post form
function resetEditForm() {

    // Clear edit form fields
    editPostForm.reset();

    // Clear custom validation errors
    inputEditPostTitle.setCustomValidity("");

    inputEditPostContent.setCustomValidity("");

    // Clear displayed error messages
    editPostTitleError.textContent = "";

    editPostContentError.textContent = "";

    editFormError.textContent = "";

    // Remove validation styling
    inputEditPostTitle.classList.remove("valid", "invalid");

    inputEditPostContent.classList.remove("valid", "invalid");

    // Reset the selected post ID
    editingPostId = null;

}

// Handle Edit and Delete using event delegation
postsList.addEventListener("click", function (event) {

    // Identify the clicked button
    const clickedButton = event.target.closest("button[data-action]");

    // Stop if a button was not clicked
    if (!clickedButton) {

        return;

    }

    // Get the parent blog post
    const selectedPost = clickedButton.closest(".blog-post");

    if (!selectedPost) {

        return;

    }

    // Get the unique post ID
    const postId = selectedPost.dataset.id;

    // Get the button action
    const action = clickedButton.dataset.action;

    // Handle Edit button
    if (action === "edit") {

        editPost(postId);

    }

    // Handle Delete button
    else if (action === "delete") {

        deletePost(postId);

    }

});

// Handle Edit Post form submission
editPostForm.addEventListener("submit", function (event) {

    // Prevent default form submission
    event.preventDefault();

    // Clear previous form validation summary
    editFormError.textContent = "";

    // Validate Edit Post title
    const isTitleValid = validateEditPostTitle();

    // Validate Edit Post content
    const isContentValid = validateEditPostContent();

    // Stop submission if validation fails
    if (!isTitleValid || !isContentValid) {

        displayFormErrorSummary(
            editPostTitleError,
            editPostContentError,
            editFormError
        );

        return;

    }

    // Update the selected blog post
    const isUpdated = updatePost();

    // Check whether update was successful
    if (!isUpdated) {

        editFormError.textContent =
            "The selected blog post was not found.";

        return;

    }

    // Save the updated posts to localStorage
    savePosts();

    // Close the modal window
    editModal.close();

    // Display updated blog posts
    renderPosts();

    // Display success message
    statusMessage.textContent =
        "Blog post updated successfully!";

});

// Handle blog post form submission
blogPostsForm.addEventListener("submit", function (event) {

    // Prevent default form submission
    event.preventDefault();

    // Clear previous messages
    statusMessage.textContent = "";

    formError.textContent = "";

    // Validate both form fields
    const isPostTitleValid = validatePostTitle();

    const isPostContentValid = validatePostContent();

    // Stop submission if validation fails
    if (!isPostTitleValid || !isPostContentValid) {

        // Display summary of validation errors
        displayFormErrorSummary(
            postTitleError,
            postContentError,
            formError
        );

        return;

    }

    // Create a new blog post object
    const objPost = {

        // Generate a unique ID for the blog post
        id: crypto.randomUUID(),

        // Store the post title
        postTitle: inputPostTitle.value.trim(),

        // Store the post content
        postContent: inputPostContent.value.trim(),

        // Store the creation date and time
        timestamp: new Date().toISOString()

    };

    console.log(`Random unique id: ${objPost.id}`)


    // Add the blog post to the array
    blogPostsList.push(objPost);

    // Save blog posts to localStorage
    savePosts();

    console.log("New blog post:", objPost);

    console.log("All blog posts:", blogPostsList);

    // Display the updated blog posts
    renderPosts();

    // Reset the form
    resetForm();

    // Display success message
    statusMessage.textContent = "Blog post created successfully!";

});

// Close the modal when Cancel is clicked
cancelEditBtn.addEventListener("click", function () {

    editModal.close();

});

// Reset the edit form whenever the modal closes
editModal.addEventListener("close", function () {

    resetEditForm();

});

// Function to save blog posts to localStorage
function savePosts() {

    // Convert the blog posts array into a JSON string
    const postsJSON = JSON.stringify(blogPostsList);

    // Store the blog posts in localStorage
    localStorage.setItem("blogPosts", postsJSON);

}


// Function to retrieve blog posts from localStorage
function loadPosts() {

    // Retrieve saved blog posts
    const savedPosts = localStorage.getItem("blogPosts");

    // Check if saved posts exist
    if (savedPosts !== null) {

        // Convert JSON string back into an array
        blogPostsList = JSON.parse(savedPosts);

    }

}

// Initialize validation rules
initializeValidation();

// Retrieve saved blog posts from localStorage
loadPosts();

// Display saved blog posts
renderPosts();