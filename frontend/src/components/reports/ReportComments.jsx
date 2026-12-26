import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth.js";
import commentController from "../../controllers/commentController.js";
import Avatar from "../profile/Avatar.jsx";
import Button from "../ui/Button.jsx";
import { ErrorNotice, LoadingState } from "../ui/Feedback.jsx";
import { formatDate } from "../../utils/formatters.js";

export default function ReportComments({ reportId }) {
  const { user, isLoading: authLoading } = useAuth();
  const [comments, setComments] = useState([]);
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editBody, setEditBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    try {
      const result = await commentController.list(reportId);
      setComments(result.comments || []);
      setError("");
    } catch (requestError) {
      setError(requestError.message || "Could not load comments.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [reportId]);

  async function addComment(event) {
    event.preventDefault();
    if (!body.trim()) return;
    setBusy(true);
    setError("");
    try {
      const result = await commentController.create(reportId, body.trim());
      setComments((current) => [...current, result.comment]);
      setBody("");
    } catch (requestError) {
      setError(requestError.message || "Could not add comment.");
    } finally {
      setBusy(false);
    }
  }

  async function saveEdit(commentId) {
    if (!editBody.trim()) return;
    setBusy(true);
    setError("");
    try {
      const result = await commentController.update(commentId, editBody.trim());
      setComments((current) => current.map((item) => item.comment_id === commentId ? result.comment : item));
      setEditingId(null);
      setEditBody("");
    } catch (requestError) {
      setError(requestError.message || "Could not update comment.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteComment(comment) {
    if (!window.confirm("Delete this comment?")) return;
    setBusy(true);
    setError("");
    try {
      await commentController.remove(comment.comment_id);
      setComments((current) => current.filter((item) => item.comment_id !== comment.comment_id));
    } catch (requestError) {
      setError(requestError.message || "Could not delete comment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="report-comments" aria-labelledby="report-comments-title">
      <div className="report-comments__heading">
        <div><span className="eyebrow">Community discussion</span><h2 id="report-comments-title">Comments <span>{comments.length}</span></h2></div>
      </div>
      <ErrorNotice>{error}</ErrorNotice>
      {loading ? <LoadingState label="Loading comments…" /> : comments.length ? (
        <div className="report-comments__list">
          {comments.map((comment) => {
            const canEdit = user?.user_id === comment.user_id;
            const canDelete = canEdit || user?.role === "ward_admin";
            return (
              <article className="report-comment" key={comment.comment_id}>
                <Avatar avatarPath={comment.commenter_avatar_path} name={comment.commenter_name} size={40} />
                <div className="report-comment__content">
                  <div className="report-comment__meta"><strong>{comment.commenter_name}</strong><span>{formatDate(comment.created_at)}</span>{comment.commenter_role === "ward_admin" && <em>Ward Admin</em>}</div>
                  {editingId === comment.comment_id ? (
                    <div className="report-comment__edit"><textarea rows={3} maxLength={1000} value={editBody} onChange={(event) => setEditBody(event.target.value)} /><div><Button size="sm" onClick={() => saveEdit(comment.comment_id)} disabled={busy}>Save</Button><Button size="sm" variant="ghost" onClick={() => setEditingId(null)} disabled={busy}>Cancel</Button></div></div>
                  ) : <p>{comment.body}</p>}
                  {(canEdit || canDelete) && editingId !== comment.comment_id && <div className="report-comment__actions">{canEdit && <button type="button" onClick={() => { setEditingId(comment.comment_id); setEditBody(comment.body); }}>Edit</button>}{canDelete && <button type="button" onClick={() => deleteComment(comment)}>Delete</button>}</div>}
                </div>
              </article>
            );
          })}
        </div>
      ) : <p className="report-comments__empty">No comments yet. Add a useful update or question about this report.</p>}

      {!authLoading && user ? (
        <form className="report-comment-form" onSubmit={addComment}>
          <Avatar avatarPath={user.avatar_path} name={user.full_name} size={40} />
          <div className="report-comment-form__field"><label htmlFor="report-comment-body">Add a comment</label><textarea id="report-comment-body" rows={3} maxLength={1000} value={body} onChange={(event) => setBody(event.target.value)} placeholder="Share an update or ask a question…" required /><div className="report-comment-form__footer"><small>{body.length}/1000 characters</small><Button type="submit" size="sm" disabled={busy || !body.trim()}>{busy ? "Posting…" : "Post comment"}</Button></div></div>
        </form>
      ) : <p className="report-comments__sign-in">Log in to add a comment.</p>}
    </section>
  );
}
