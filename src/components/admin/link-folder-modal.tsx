'use client'
import { httpsCallable } from 'firebase/functions'
import { useRef, useState } from 'react'

import { linkFolder } from '@/app/actions/galleries'
import { useI18n } from '@/components/locale-provider'
import { functions } from '@/lib/firebase'

type Folder = { nodeId: string; name: string; imageCount: number }
type Status = 'idle' | 'loading' | 'error' | 'done'

const listMegaFolders = httpsCallable<{ query: string }, Folder[]>(
  functions,
  'listMegaFolders'
)

const LinkFolderModal = ({
  clientUid,
  clientName,
  onLinked
}: {
  clientUid: string
  clientName: string
  onLinked: () => void
}) => {
  const { t } = useI18n()
  const dialog = useRef<HTMLDialogElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const request = useRef(0)
  const [folders, setFolders] = useState<Folder[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [linkFailed, setLinkFailed] = useState(false)
  const [linking, setLinking] = useState(false)

  const search = async (query: string) => {
    const id = ++request.current
    setLinkFailed(false)
    setStatus('loading')
    try {
      const { data } = await listMegaFolders({ query })
      if (id !== request.current) return
      setFolders(data)
      setStatus('done')
    } catch {
      if (id === request.current) setStatus('error')
    }
  }

  const handleChange = (query: string) => {
    clearTimeout(timer.current)
    setLinkFailed(false)
    const trimmed = query.trim()
    if (!trimmed) {
      request.current++
      setFolders([])
      setStatus('idle')
      return
    }
    timer.current = setTimeout(() => search(trimmed), 300)
  }

  const pick = async (folder: Folder) => {
    setLinkFailed(false)
    setLinking(true)
    try {
      await linkFolder(clientUid, folder.nodeId, folder.name)
      dialog.current?.close()
      onLinked()
    } catch {
      setLinkFailed(true)
    } finally {
      setLinking(false)
    }
  }

  const message =
    status === 'loading'
      ? t.admin.searching
      : status === 'error'
        ? t.admin.searchError
        : status === 'done' && folders.length === 0
          ? t.admin.noResults
          : linkFailed
            ? t.admin.linkError
            : ''

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={t.admin.linkFolderFor.replace('{name}', clientName)}
        className="rounded-full bg-primary px-4 py-2 text-[15px] text-white transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100"
      >
        {t.admin.linkFolder}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`link-${clientUid}`}
        className="m-auto w-[min(32rem,92vw)] rounded-lg bg-white p-6 text-primary backdrop:bg-black/60"
      >
        <h2 id={`link-${clientUid}`} className="text-xl font-medium">
          {t.admin.linkTitle}
        </h2>
        <label className="mt-4 grid gap-1 text-[15px]">
          {t.admin.search}
          <input
            type="search"
            autoComplete="off"
            onChange={(e) => handleChange(e.target.value)}
            className="rounded border border-primary/30 px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100"
          />
        </label>
        <p aria-live="polite" className="mt-3 min-h-6 text-[15px]">
          {message}
        </p>
        <ul className="mt-2 grid max-h-72 gap-1 overflow-y-auto">
          {folders.map((folder) => (
            <li key={folder.nodeId}>
              <button
                type="button"
                onClick={() => pick(folder)}
                disabled={linking}
                className="flex w-full items-center justify-between gap-4 rounded px-3 py-2 text-left text-[15px] hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-gold-100 disabled:opacity-60"
              >
                <span>{folder.name}</span>
                <span className="opacity-70">
                  {t.admin.images.replace('{count}', String(folder.imageCount))}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <form method="dialog" className="mt-4 text-right">
          <button className="rounded-full px-4 py-2 text-[15px] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-gold-100">
            {t.admin.close}
          </button>
        </form>
      </dialog>
    </>
  )
}

export default LinkFolderModal
