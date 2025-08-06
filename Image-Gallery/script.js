document.addEventListener('DOMContentLoaded', function() {
    const imageUrlInput = document.getElementById('imageUrl');
    const addImageBtn = document.getElementById('addImageBtn');
    const imageGrid = document.getElementById('image-grid');

    addImageBtn.addEventListener('click', function() {
        const imageUrl = imageUrlInput.value;

        if (imageUrl.trim() !== '') {
            // Create a new image element
            const newImage = document.createElement('img');
            newImage.src = imageUrl;
            newImage.alt = "Gallery image"; // Good practice for accessibility
            newImage.className = 'gallery-image'; // Apply our CSS class

            // Add the new image to the grid
            imageGrid.appendChild(newImage);

            // Clear the input field after adding
            imageUrlInput.value = '';
        } else {
            alert('Please enter a valid image URL.');
        }
    });
});