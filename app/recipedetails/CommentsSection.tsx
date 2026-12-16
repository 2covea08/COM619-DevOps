'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';

type Comment = {
  _id: string;
  userName: string;
  comment: string;
  createdAt: string;
  isOwner: boolean;
};

const COMMENT_ENDPOINT = '/api/recipe/comment';
const MAX_LENGTH = 1000;

async function fetchComments(recipeId: string): Promise<Comment[]> {
  const res = await fetch(`${COMMENT_ENDPOINT}?recipe=${recipeId}`, { credentials: 'include' });
  if (!res.ok) throw new Error();
  return res.json();
}

async function send(url: string, method: string, body?: object) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 401) throw new Error('Please sign in to do that.');
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.message ?? 'Something went wrong. Please try again.');
  }
}

export default function CommentsSection({ recipeId }: { recipeId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const refresh = useCallback(
    () =>
      fetchComments(recipeId)
        .then(setComments)
        .catch(() => setError('We couldn’t load the comments.'))
        .finally(() => setLoading(false)),
    [recipeId]
  );

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError('');
    try {
      await action();
      await refresh();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function addComment(e: FormEvent) {
    e.preventDefault();
    const ok = await run(() =>
      send(COMMENT_ENDPOINT, 'POST', { rcpId: recipeId, comment: text })
    );
    if (ok) setText('');
  }

  async function saveEdit(e: FormEvent, commentId: string) {
    e.preventDefault();
    const ok = await run(() =>
      send(`${COMMENT_ENDPOINT}/${commentId}`, 'PATCH', { comment: editText })
    );
    if (ok) setEditingId(null);
  }

  function deleteComment(commentId: string) {
    if (!window.confirm('Delete this comment?')) return;
    run(() => send(`${COMMENT_ENDPOINT}/${commentId}`, 'DELETE'));
  }

  return (
    <section id="comments">
      <h2>Comments</h2>

      <form className="commentForm" onSubmit={addComment}>
        <label htmlFor="newComment">Add a comment</label>
        <textarea
          id="newComment"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={MAX_LENGTH}
          rows={3}
        />
        <span>{text.length}/{MAX_LENGTH}</span>
        <button type="submit" disabled={busy || !text.trim()}>Post comment</button>
      </form>

      {error && <p className="message" role="alert">{error}</p>}

      {loading ? (
        <p role="status">Loading comments...</p>
      ) : comments.length === 0 ? (
        !error && <p>No comments yet.</p>
      ) : (
        <ul className="commentList">
          {comments.map((c) => (
            <li key={c._id}>
              <p className="commentMeta">
                <strong>{c.userName}</strong>{' '}
                <time dateTime={c.createdAt}>
                  {new Date(c.createdAt).toLocaleDateString('en-GB')}
                </time>
              </p>

              {editingId === c._id ? (
                <form onSubmit={(e) => saveEdit(e, c._id)}>
                  <textarea
                    aria-label="Edit comment"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    maxLength={MAX_LENGTH}
                    rows={3}
                  />
                  <button type="submit" disabled={busy || !editText.trim()}>Save</button>
                  <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
                </form>
              ) : (
                <>
                  <p>{c.comment}</p>
                  {c.isOwner && (
                    <div className="commentActions">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(c._id);
                          setEditText(c.comment);
                        }}
                      >
                        Edit
                      </button>
                      <button type="button" disabled={busy} onClick={() => deleteComment(c._id)}>
                        Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}