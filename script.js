const imageInput = document.getElementById('imageInput');
const imageGallery = document.getElementById('imageGallery');
let selectedImages = new Set();

imageInput.addEventListener('change', handleImageUpload);

function handleImageUpload(event) {
    const files = Array.from(event.target.files);
    
    files.forEach(file => {
        if (file.type.startsWith('image/')) {
            displayImage(file);
        }
    });
    
    // Reset input to allow selecting the same file again
    event.target.value = '';
}

function displayImage(file) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const imageItem = document.createElement('div');
        imageItem.className = 'image-item';
        
        const img = document.createElement('img');
        img.src = e.target.result;
        img.alt = file.name;
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-btn';
        removeBtn.innerHTML = '×';
        removeBtn.onclick = (event) => {
            event.stopPropagation();
            imageItem.remove();
            selectedImages.delete(imageItem);
        };
        
        imageItem.appendChild(img);
        imageItem.appendChild(removeBtn);
        
        // Toggle selection on click
        imageItem.addEventListener('click', () => {
            if (selectedImages.has(imageItem)) {
                selectedImages.delete(imageItem);
                imageItem.classList.remove('selected');
            } else {
                selectedImages.add(imageItem);
                imageItem.classList.add('selected');
            }
            console.log(`Selected images: ${selectedImages.size}`);
        });
        
        imageGallery.appendChild(imageItem);
    };
    
    reader.readAsDataURL(file);
}

// Optional: Add keyboard support for selecting all/none
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        if (e.key === 'a') {
            e.preventDefault();
            // Select all images
            document.querySelectorAll('.image-item').forEach(item => {
                item.classList.add('selected');
                selectedImages.add(item);
            });
        }
    }
    if (e.key === 'Escape') {
        // Deselect all images
        document.querySelectorAll('.image-item').forEach(item => {
            item.classList.remove('selected');
        });
        selectedImages.clear();
    }
});
