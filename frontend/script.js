document.addEventListener('DOMContentLoaded', () => {
    const repurposeBtn = document.getElementById('repurpose-btn');
    const contentInput = document.getElementById('content-input');
    const platformsSelector = document.getElementById('platforms-selector');
    const toneSelector = document.getElementById('tone-selector');
    const outputContainer = document.getElementById('output-container');
    const loadingIndicator = document.getElementById('loading-indicator');
    const errorMessage = document.getElementById('error-message');

    repurposeBtn.addEventListener('click', async () => {
        const content = contentInput.value.trim();
        const selectedPlatforms = Array.from(platformsSelector.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
        const tone = toneSelector.value;

        if (!content) {
            alert('Please enter some content to repurpose.');
            return;
        }

        if (selectedPlatforms.length === 0) {
            alert('Please select at least one platform.');
            return;
        }

        // Clear previous output and errors
        outputContainer.innerHTML = '';
        errorMessage.style.display = 'none';
        errorMessage.querySelector('p').textContent = '';
        loadingIndicator.style.display = 'block';

        try {
            const response = await fetch('http://127.0.0.1:5000/repurpose', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    content,
                    platforms: selectedPlatforms,
                    tone,
                }),
            });

            loadingIndicator.style.display = 'none';

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'An unknown error occurred.');
            }

            const repurposedData = await response.json();
            displayOutput(repurposedData);

        } catch (error) {
            loadingIndicator.style.display = 'none';
            errorMessage.querySelector('p').textContent = `Error: ${error.message}`;
            errorMessage.style.display = 'block';
        }
    });

    function displayOutput(data) {
        for (const platform in data) {
            const card = document.createElement('div');
            card.className = 'bg-white p-6 rounded-lg shadow-md';

            const content = data[platform];

            // Sanitize content to prevent HTML injection if the content is not trusted
            const sanitizedContent = content.replace(/</g, "&lt;").replace(/>/g, "&gt;");

            card.innerHTML = `
                <h3 class="text-xl font-bold mb-3 text-gray-800">${platform}</h3>
                <div class="text-gray-700 whitespace-pre-wrap mb-4">${sanitizedContent}</div>
                <div class="flex justify-end space-x-2">
                    <button class="copy-btn bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 text-sm">Copy</button>
                    <button class="schedule-btn bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600 text-sm">Schedule on Planly</button>
                </div>
            `;
            outputContainer.appendChild(card);
        }

        addCopyButtonListeners();
    }

    function addCopyButtonListeners() {
        document.querySelectorAll('.copy-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const card = e.target.closest('.bg-white');
                const contentToCopy = card.querySelector('.text-gray-700').innerText;
                navigator.clipboard.writeText(contentToCopy).then(() => {
                    e.target.textContent = 'Copied!';
                    setTimeout(() => {
                        e.target.textContent = 'Copy';
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy text: ', err);
                    alert('Failed to copy text.');
                });
            });
        });
    }
});
