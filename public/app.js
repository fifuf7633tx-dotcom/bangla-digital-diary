document.addEventListener('DOMContentLoaded', () => {
    const diaryForm = document.getElementById('diaryForm');
    const notesContainer = document.getElementById('notesContainer');
    const titleInput = document.getElementById('title');
    const contentInput = document.getElementById('content');

    async function fetchNotes() {
        try {
            const response = await fetch('/api/notes');
            const notes = await response.json();
            renderNotes(notes);
        } catch (error) {
            console.error('নোট লোড করতে সমস্যা হয়েছে:', error);
        }
    }

    function renderNotes(notes) {
        notesContainer.innerHTML = '';
        if (notes.length === 0) {
            notesContainer.innerHTML = '<p style="text-align:center; color:#888;">কোনো নোট সংরক্ষিত নেই।</p>';
            return;
        }

        notes.forEach(note => {
            const card = document.createElement('div');
            card.className = 'note-card';
            card.innerHTML = `
                <h3>${escapeHtml(note.title)}</h3>
                <span class="note-date">তারিখ: ${note.date}</span>
                <p>${escapeHtml(note.content)}</p>
                <button class="btn-delete" onclick="deleteNote(${note.id})">মুছে ফেলুন</button>
            `;
            notesContainer.appendChild(card);
        });
    }

    diaryForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = titleInput.value.trim();
        const content = contentInput.value.trim();

        if (!title || !content) return;

        try {
            const response = await fetch('/api/notes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content })
            });

            if (response.ok) {
                titleInput.value = '';
                contentInput.value = '';
                fetchNotes();
            }
        } catch (error) {
            console.error('নোট সেভ করতে সমস্যা হয়েছে:', error);
        }
    });

    window.deleteNote = async function(id) {
        if (!confirm('আপনি কি নিশ্চিত যে এই নোটটি মুছে ফেলতে চান?')) return;

        try {
            const response = await fetch(`/api/notes/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                fetchNotes();
            }
        } catch (error) {
            console.error('নোট ডিলিট করতে সমস্যা হয়েছে:', error);
        }
    };

    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, function(m) { return map[m]; });
    }

    fetchNotes();
});
