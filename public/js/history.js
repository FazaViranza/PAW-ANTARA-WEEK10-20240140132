const historyContainer =
    document.getElementById(
        'historyContainer'
    );


async function loadHistory() {

    try {

        const response =
            await fetch('/api/messages');


        const result =
            await response.json();


        if (!response.ok) {

            throw new Error(
                result.message
            );

        }


        const messages =
            result.data || [];


        renderHistory(messages);


    } catch (error) {

        console.error(
            'History error:',
            error
        );


        historyContainer.innerHTML = `

            <div class="empty-history">

                <div class="empty-icon">
                    !
                </div>

                <h2>
                    Gagal memuat riwayat
                </h2>

                <p>
                    Terjadi kesalahan saat mengambil
                    data percakapan.
                </p>

            </div>

        `;

    }

}


function renderHistory(messages) {

    if (messages.length === 0) {

        historyContainer.innerHTML = `

            <div class="empty-history">

                <div class="empty-icon">
                    ◷
                </div>

                <h2>
                    Belum ada riwayat
                </h2>

                <p>
                    Riwayat percakapan akan muncul di sini
                    jika kamu memilih untuk menyimpannya.
                </p>

                <a
                    href="/"
                    class="start-chat-button"
                >
                    Start a Conversation
                </a>

            </div>

        `;


        return;

    }


    historyContainer.innerHTML = '';


    messages.forEach((message) => {

        const item =
            document.createElement('article');


        const isUser =
            message.role === 'user';


        item.className =
            `history-item ${
                isUser
                    ? 'history-user'
                    : 'history-bot'
            }`;


        const date =
            new Date(
                message.createdAt
            );


        item.innerHTML = `

            <div class="history-role">

                <div class="history-avatar">

                    ${
                        isUser
                            ? 'You'
                            : '✦'
                    }

                </div>


                <div>

                    <strong>

                        ${
                            isUser
                                ? 'You'
                                : 'Toko Kita Assistant'
                        }

                    </strong>


                    <span>

                        ${
                            date.toLocaleString(
                                'id-ID'
                            )
                        }

                    </span>

                </div>

            </div>


            <div class="history-content">

                ${formatMessage(
                    message.content
                )}

            </div>

        `;


        historyContainer.appendChild(
            item
        );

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


loadHistory();