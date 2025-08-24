document.addEventListener('DOMContentLoaded', () => {
    const analysisForm = document.getElementById('analysis-form');
    if (analysisForm) {
        analysisForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const analysisInputSection = document.getElementById('analysis-input-section');
            const analysisResultsColumn = document.getElementById('analysis-results-column');
            const chatContainer = document.getElementById('chat-container');
            const chatBox = document.querySelector('.chat-box');

            // Move input section to the left
            analysisInputSection.classList.remove('col-lg-8', 'mx-auto');
            analysisInputSection.classList.add('col-lg-6');
            analysisInputSection.style.transition = 'all 0.8s ease-out';

            // Show chat results column
            analysisResultsColumn.style.display = 'block';
            chatContainer.style.opacity = 0;
            chatContainer.style.transform = 'translateY(20px)';
            chatContainer.style.transition = 'all 0.8s ease-out';

            chatBox.innerHTML = ''; // Clear previous results

            // Get form inputs
            const inputType = document.querySelector('input[name="input-type"]:checked')?.value;
            const content = inputType === 'url' ? document.getElementById('url-input').value :
                           inputType === 'upload' ? document.getElementById('file-input').files[0] :
                           document.getElementById('text-input').value;
            const profession = document.getElementById('profession').value;
            const concerns = document.getElementById('concerns').value;

            // Handle file upload (if applicable)
            let contentData = content;
            if (inputType === 'upload' && content instanceof File) {
                contentData = await content.text(); // Read file content as text
            }

            try {
                const response = await fetch('/analyze', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        inputType,
                        content: contentData,
                        profession,
                        concerns
                    })
                });

                const result = await response.json();
                if (response.ok) {
                    chatBox.innerHTML = `<p>${result.analysis}</p>`;
                } else {
                    chatBox.innerHTML = `<p>Error: ${result.error}</p>`;
                }

                // Trigger animation for the analysis results section
                chatContainer.style.opacity = 1;
                chatContainer.style.transform = 'translateY(0)';
            } catch (error) {
                chatBox.innerHTML = `<p>Error: ${error.message}</p>`;
                chatContainer.style.opacity = 1;
                chatContainer.style.transform = 'translateY(0)';
            }
        });
    }

    // Back to Top Button functionality
    const backToTopBtn = document.getElementById('backToTopBtn');
    window.onscroll = function() {
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    };

    backToTopBtn.addEventListener('click', () => {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    });
});