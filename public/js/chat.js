const chatForm = document.getElementById('chatForm');

const messageInput =
    document.getElementById('messageInput');

const chatContainer =
    document.getElementById('chatContainer');

const saveHistory =
    document.getElementById('saveHistory');

const sendButton =
    document.getElementById('sendButton');


chatForm.addEventListener(
    'submit',
    async (event) => {

        event.preventDefault();

        const message =
            messageInput.value.trim();

        if (!message) {
            return;
        }


        addUserMessage(message);


        messageInput.value = '';

        sendButton.disabled = true;

        sendButton.classList.add('loading');


        const typingId =
            addTypingIndicator();


        try {

            const response =
                await fetch('/api/chat', {

                    method: 'POST',

                    headers: {
                        'Content-Type':
                            'application/json',
                    },

                    body: JSON.stringify({

                        message,

                        save_history:
                            saveHistory.checked,

                    }),

                });


            const result =
                await response.json();


            removeTypingIndicator(
                typingId
            );


            if (!response.ok) {

                addBotMessage(
                    result.message ||
                    'Terjadi kesalahan.'
                );

                return;

            }


            addBotMessage(
                result.data.reply
            );


        } catch (error) {

            console.error(
                'Chat error:',
                error
            );

            removeTypingIndicator(
                typingId
            );


            addBotMessage(
                'Maaf, terjadi kesalahan saat menghubungi AI.'
            );

        } finally {

            sendButton.disabled = false;

            sendButton.classList.remove(
                'loading'
            );

            messageInput.focus();

        }

    }
);


function addUserMessage(message) {

    const wrapper =
        document.createElement('div');

    wrapper.className =
        'chat-message user-message';


    wrapper.innerHTML = `

        <div class="message-content">

            <div class="message-meta user-meta">

                <span>You</span>

            </div>


            <div class="message-bubble user-bubble">

                ${escapeHtml(message)}

            </div>

        </div>

    `;


    chatContainer.appendChild(
        wrapper
    );


    scrollToBottom();

}


function addBotMessage(message) {

    const wrapper =
        document.createElement('div');

    wrapper.className =
        'chat-message bot-message';


    wrapper.innerHTML = `

        <div class="bot-avatar">
            ✦
        </div>


        <div class="message-content">

            <div class="message-meta">

                <strong>
                    Toko Kita Assistant
                </strong>

                <span>
                    AI Customer Support
                </span>

            </div>


            <div class="message-bubble bot-bubble">

                ${formatMessage(message)}

            </div>

        </div>

    `;


    chatContainer.appendChild(
        wrapper
    );


    scrollToBottom();

}


function addTypingIndicator() {

    const id =
        `typing-${Date.now()}`;


    const wrapper =
        document.createElement('div');

    wrapper.id = id;

    wrapper.className =
        'chat-message bot-message';


    wrapper.innerHTML = `

        <div class="bot-avatar">
            ✦
        </div>


        <div class="message-content">

            <div class="message-meta">

                <strong>
                    Toko Kita Assistant
                </strong>

                <span>
                    AI is thinking
                </span>

            </div>


            <div class="typing-bubble">

                <span></span>

                <span></span>

                <span></span>

            </div>

        </div>

    `;


    chatContainer.appendChild(
        wrapper
    );


    scrollToBottom();


    return id;

}


function removeTypingIndicator(id) {

    const typingElement =
        document.getElementById(id);


    if (typingElement) {

        typingElement.remove();

    }

}


function scrollToBottom() {

    chatContainer.scrollTo({

        top:
            chatContainer.scrollHeight,

        behavior:
            'smooth',

    });

}


function escapeHtml(text) {

    const div =
        document.createElement('div');

    div.textContent = text;

    return div.innerHTML;

}


function formatMessage(text) {

    return escapeHtml(text)

        .replace(/\n/g, '<br>')

        .replace(
            /\*\*(.*?)\*\*/g,
            '<strong>$1</strong>'
        );

}