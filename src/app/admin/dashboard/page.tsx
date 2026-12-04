import { redirect } from 'next/navigation'

import { listClients } from '@/app/actions/galleries'
import ClientRow from '@/components/admin/client-row'
import { getT } from '@/lib/locale'
import { requireAdmin } from '@/lib/session'

const AdminDashboard = async () => {
  try {
    await requireAdmin()
  } catch {
    redirect('/auth')
  }
  const [t, clients] = await Promise.all([getT(), listClients()])
  const columns = [
    t.admin.name,
    t.admin.email,
    t.admin.phone,
    t.admin.signedUp,
    t.admin.gallery,
    t.admin.order,
    t.admin.actions
  ]

  return (
    <main className="min-h-screen bg-gray-50 p-6 text-primary">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-medium">{t.admin.title}</h1>
        <div className="overflow-x-auto rounded-lg bg-white shadow">
          <table className="w-full text-left text-[15px]">
            <thead className="border-b bg-gray-100">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="px-4 py-3 font-semibold"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {clients.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-8 text-center"
                  >
                    {t.admin.empty}
                  </td>
                </tr>
              ) : (
                clients.map((client) => (
                  <ClientRow key={client.user.uid} {...client} />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}

export default AdminDashboard
