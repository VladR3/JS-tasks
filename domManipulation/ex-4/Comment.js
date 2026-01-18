export class Comment {
    constructor({ id, text, time, replies }) {
        this.id = id;
        this.text = text;
        this.time = time;
        this.replies = replies || [];
    }

    render(app) {
        const li = document.createElement('li');

        const textEl = document.createElement('div');
        textEl.textContent = this.text;

        const timeEl = document.createElement('div');
        timeEl.className = 'comment-time';
        timeEl.textContent = new Date(this.time).toLocaleString();

        const replyBtn = document.createElement('button');
        replyBtn.textContent = 'Reply';

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';

        const repliesList = document.createElement('ul');

        const replyForm = document.createElement('div');
        replyForm.style.display = 'none';

        const replyInput = document.createElement('input');
        replyInput.placeholder = 'Write reply';

        const sendBtn = document.createElement('button');
        sendBtn.textContent = 'Send';

        replyForm.append(replyInput, sendBtn);

        replyBtn.addEventListener('click', () => {
            replyForm.style.display =
                replyForm.style.display === 'none' ? 'block' : 'none';
        });

        sendBtn.addEventListener('click', () => {
            const value = replyInput.value.trim();
            if (!value) return;

            app.addReply(this.id, value);
            replyInput.value = '';
            replyForm.style.display = 'none';
        });

        deleteBtn.addEventListener('click', () => {
            app.deleteComment(this.id);
        });

        li.append(
            textEl,
            timeEl,
            replyBtn,
            deleteBtn,
            replyForm,
            repliesList
        );

        this.replies.forEach(replyData => {
            const reply = new Comment(replyData);
            repliesList.appendChild(reply.render(app));
        });

        return li;
    }
}
