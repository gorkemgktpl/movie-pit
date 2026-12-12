import { useState } from 'react'
import { addComment, deleteComment, getComments } from '../services/comments.js'
import { formatDate } from '../utils/format.js'

export default function CommentSection({ reviewId }) {
  const [comments, setComments] = useState(() => getComments(reviewId))
  const [author, setAuthor] = useState('')
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    addComment(reviewId, { author, text })
    setComments(getComments(reviewId))
    setText('')
  }

  function handleDelete(id) {
    deleteComment(id)
    setComments(getComments(reviewId))
  }

  const input =
    'w-full rounded-md border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-pit-500 dark:border-zinc-700'

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-display text-3xl tracking-wide">Yorumlar ({comments.length})</h2>

      <ul className="flex flex-col gap-3">
        {comments.map((c) => (
          <li key={c.id} className="group rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-semibold">{c.author}</span>
              <span className="flex items-center gap-2 text-xs text-zinc-500">
                {formatDate(c.createdAt)}
                <button
                  type="button"
                  onClick={() => handleDelete(c.id)}
                  className="opacity-0 transition group-hover:opacity-100 hover:text-pit-500 focus:opacity-100"
                  aria-label={`${c.author} kullanıcısının yorumunu sil`}
                >
                  Sil
                </button>
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{c.text}</p>
          </li>
        ))}
        {comments.length === 0 && <li className="text-sm text-zinc-500">İlk yorumu sen yaz.</li>}
      </ul>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          className={input}
          placeholder="Adın (isteğe bağlı)"
          value={author}
          maxLength={40}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <textarea
          className={`${input} min-h-24`}
          placeholder="Düşüncelerini yaz…"
          value={text}
          maxLength={1000}
          required
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="w-fit rounded-md bg-pit-500 px-4 py-2 text-sm font-medium text-white hover:bg-pit-600 disabled:opacity-40"
        >
          Yorum gönder
        </button>
      </form>
    </section>
  )
}
