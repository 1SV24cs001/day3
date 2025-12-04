document.getElementById('analyzeBtn').addEventListener('click', async function() {
    const fileInput = document.getElementById('imageUpload');
    const imageDisplay = document.getElementById('imageDisplay');
    const results = document.getElementById('results');

    if (fileInput.files.length === 0) {
        alert('Please select an image to upload.');
        return;
    }

    const file = fileInput.files[0];
    if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file.');
        return;
    }

    // Display the image
    const reader = new FileReader();
    reader.onload = function(e) {
        imageDisplay.innerHTML = `<img src="${e.target.result}" alt="Uploaded Image">`;
    };
    reader.readAsDataURL(file);

    // Send file to server for analysis
    results.innerHTML = '<p>Analyzing image...</p>';
    const formData = new FormData();
    formData.append('image', file);

    try {
        const response = await fetch('/analyze', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Analysis failed');
        }

        const data = await response.json();

        results.innerHTML = `
            <h3>Analysis Complete</h3>
            <p>Potential signs of: ${data.potentialSigns}</p>
            <p>Risk Level: ${data.riskLevel}</p>
            <p><strong>Disclaimer:</strong> ${data.disclaimer}</p>
        `;
    } catch (error) {
        results.innerHTML = `<p>Error: ${error.message}</p>`;
    }
});
