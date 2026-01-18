import { Comment } from './Comment.js';

class CommentsApp {
    constructor() {
        this.listEl = document.getElementById('comments');
        this.input = document.getElementById('comment-input');
        this.btn = document.getElementById('add-comment');

        this.comments = this.load();
        this.init();
        this.render();
    }

    init() {
        this.btn.addEventListener('click', () => {
            if (!this.input.value) return;
            this.addComment(this.input.value);
            this.input.value = '';
        });
    }

    addComment(text) {
        this.comments.push({
            id: Date.now(),
            text,
            time: Date.now(),
            replies: []
        });
        this.save();
        this.render();
    }

    addReply(parentId, text, arr = this.comments) {
        for (let comment of arr) {
            if (comment.id === parentId) {
                comment.replies.push({
                    id: Date.now(),
                    text,
                    time: Date.now(),
                    replies: []
                });
                this.save();
                this.render();
                return;
            }
            this.addReply(parentId, text, comment.replies);
        }
    }

    deleteComment(id, arr = this.comments) {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i].id === id) {
                arr.splice(i, 1);
                this.save();
                this.render();
                return;
            }
            this.deleteComment(id, arr[i].replies);
        }
    }

    render() {
        this.listEl.innerHTML = '';
        this.comments.forEach(data => {
            const comment = new Comment(data);
            this.listEl.appendChild(comment.render(this));
        });
    }

    save() {
        localStorage.setItem('comments', JSON.stringify(this.comments));
    }

    load() {
        return JSON.parse(localStorage.getItem('comments')) || [];
    }
}

new CommentsApp();
