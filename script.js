// --------- Image Drag-and-Drop Preview ---------
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('imageUpload');
const previewContainer = document.getElementById('previewContainer');

// Trigger file input when drop zone is clicked
dropZone.addEventListener('click', () => fileInput.click());

// Highlight drop zone on drag over
dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('hover');
});

// Remove highlight when dragging leaves drop zone
dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('hover');
});

// Handle dropped files
dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('hover');
  handleFiles(e.dataTransfer.files);
});

// Handle file input selection
fileInput.addEventListener('change', (e) => {
  handleFiles(e.target.files);
});

// Function to preview images
function handleFiles(files) {
  Array.from(files).forEach(file => {
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      const previewBox = document.createElement('div');
      previewBox.className = 'previewBox';

      const img = document.createElement('img');
      img.src = e.target.result;

      const removeBtn = document.createElement('button');
      removeBtn.textContent = '×';
      removeBtn.className = 'removeBtn';
      removeBtn.onclick = () => previewBox.remove();

      previewBox.appendChild(img);
      previewBox.appendChild(removeBtn);
      previewContainer.appendChild(previewBox);
    };
    reader.readAsDataURL(file);
  });
}

// --------- Auto Expand Textareas ---------
document.querySelectorAll('.autoExpand').forEach(textarea => {
  textarea.addEventListener('input', function () {
    this.style.height = 'auto';
    this.style.height = this.scrollHeight + 'px';
  });
  textarea.dispatchEvent(new Event('input'));
});


const submitButton = document.getElementById('submit');

submitButton.addEventListener ('click', function() {
  const formData = {
  customerName: document.querySelector('input[placeholder="Customer Name"]').value,
  pickupAddress: document.querySelector('textarea[placeholder="Pickup Address"]').value,
  deliveryAddress: document.querySelector('textarea[placeholder="Delivery Address"]').value,
  phoneNumber: document.querySelector('input[placeholder="Phone Number"]').value,
  moveDate: document.querySelector('input[placeholder="Date of Move"]').value,
  moveTime: document.querySelector('input[placeholder="Time of Move"]').value,
  movePrice : document.querySelector('input[placeholder="Total Charges"]').value,
  pickupLocation : document.querySelector('input[placeholder="Pickup Location"]').value,
  deliveryLocation : document.querySelector('input[placeholder="Delivery Location"]').value  
};

const message = `📦 New Moving Request:
Name: ${formData.customerName}
Pickup: ${formData.pickupAddress}
Delivery: ${formData.deliveryAddress}
Phone: ${formData.phoneNumber}
Date: ${formData.moveDate}
Time: ${formData.moveTime}
Price: ${formData.movePrice};

📌 Location: ${formData.pickupLocation};`

// First recipient (e.g., Team)
const waURL1 = `https://wa.me/60165780021?text=${encodeURIComponent(message)}`;
window.open(waURL1, '_blank');

})