document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calendar-form');
    const output = document.getElementById('calendar-output');
    const loading = document.getElementById('loading');
    const exportBtn = document.getElementById('export-csv');
    let calendarData = []; // To store the generated calendar data

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const niche = formData.get('niche');
        const frequency = formData.get('frequency');
        const tone = formData.get('tone');

        loading.classList.remove('hidden');
        output.innerHTML = '';
        exportBtn.classList.add('hidden');
        calendarData = []; // Reset data on new submission

        try {
            const response = await fetch('/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ niche, frequency, tone }),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ error: 'An unknown error occurred.' }));
                throw new Error(errorData.error || 'Network response was not ok');
            }

            const data = await response.json();
            if(data.error) {
                throw new Error(data.error);
            }
            calendarData = data.calendar; // Store the data
            displayCalendar(calendarData);

        } catch (error) {
            output.innerHTML = `<p class="text-red-500 text-center col-span-full">${error.message}</p>`;
        } finally {
            loading.classList.add('hidden');
        }
    });

    function displayCalendar(calendar) {
        if (!calendar || calendar.length === 0) {
            output.innerHTML = `<p class="text-gray-500 text-center col-span-full">No content generated. Please try again.</p>`;
            exportBtn.classList.add('hidden');
            return;
        }
        output.innerHTML = ''; // Clear previous results
        calendar.forEach(day => {
            const card = `
                <div class="bg-white p-4 rounded-lg shadow-md border border-gray-200 transition-transform transform hover:-translate-y-1 hover:shadow-lg">
                    <h3 class="font-bold text-lg mb-2 text-gray-800">Day ${day.day}</h3>
                    <p class="text-sm text-gray-600 mb-2"><strong class="text-indigo-600">Type:</strong> ${day.post_type}</p>
                    <p class="text-sm text-gray-700">${day.idea}</p>
                </div>
            `;
            output.insertAdjacentHTML('beforeend', card);
        });
        exportBtn.classList.remove('hidden');
    }

    exportBtn.addEventListener('click', () => {
        if (calendarData.length === 0) {
            alert("No calendar data to export.");
            return;
        }

        const headers = ["Day", "Post Type", "Idea"];
        // Sanitize the idea field for CSV
        const escapeCSV = (str) => `"${String(str).replace(/"/g, '""')}"`;

        const csvRows = calendarData.map(row =>
            [row.day, row.post_type, escapeCSV(row.idea)].join(',')
        );

        const csvString = [headers.join(','), ...csvRows].join('\n');

        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", "social-media-calendar.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
});
