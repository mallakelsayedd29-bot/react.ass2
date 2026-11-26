import { useState } from 'react'
import api, { getErrorMessage } from '../api.js'
import { useAuth } from '../AuthContext.jsx'
import { formatDate, getAuthor, getId, getInitial } from '../utils.js'

export default function CommentItem({ comment, postId, postOwnerId, onChanged }) {
  const { user } = useAuth()
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(comment.content)

  const commentId = getId(comment)
  const author = getAuthor(comment)
  const isOwner = getId(author) && getId(author) === getId(user)
  const canDelete = isOwner || (postOwnerId && postOwnerId === getId(user))

  async function handleSave(e) {
    e.preventDefault()
    if (!text.trim()) return
    const formData = new FormData()
    formData.append('content', text)

    try {
      await api.put(`/posts/${postId}/comments/${commentId}`, formData)
      setEditing(false)
      onChanged()
    } catch (err) {
      alert(getErrorMessage(err))
    }
  }

  async function handleDelete() {
    if (!window.confirm('Delete this comment?')) return
    try {
      await api.delete(`/posts/${postId}/comments/${commentId}`)
      onChanged()
    } catch (err) {
      alert(getErrorMessage(err))
    }
  }

  return (
    <div className="flex gap-3">
      {author.photo ? (
        <img src={author.photo} alt="" className="w-9 h-9 rounded-full object-cover" />
      ) : (
        <div className="w-9 h-9 shrink-0 rounded-full bg-gray-400 text-white flex items-center justify-center text-sm font-semibold">
          {getInitial(author.name)}
        </div>
      )}

      <div className="flex-1">
        <div className="bg-gray-100 rounded-2xl px-4 py-2">
          <p className="font-semibold text-sm">{author.name || 'Unknown user'}</p>

          {editing ? (
            <form onSubmit={handleSave} className="mt-1 space-y-2">
              <input className="input" value={text} onChange={(e) => setText(e.target.value)} />
              <div className="flex gap-3 text-sm">
                <button className="text-blue-600 cursor-pointer">Save</button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(false)
                    setText(comment.content)
                  }}
                  className="text-gray-500 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <p className="text-sm whitespace-pre-wrap">{comment.content}</p>
              {comment.image && (
                <img src={comment.image} alt="" className="mt-2 max-h-48 rounded-lg" />
              )}
            </>
          )}
        </div>

        <div className="flex gap-4 text-xs text-gray-500 mt-1 ml-2">
          <span>{formatDate(comment.createdAt)}</span>
          {isOwner && !editing && (
            <button onClick={() => setEditing(true)} className="hover:text-blue-600 cursor-pointer">
              Edit
            </button>
          )}
          {canDelete && (
            <button onClick={handleDelete} className="hover:text-red-600 cursor-pointer">
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
