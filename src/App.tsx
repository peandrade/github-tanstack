import { useState } from 'react'
import { useGitHubRepos, useGitHubUser } from './utils/queries'
import { translations } from './i18n/translations'

function App() {
  const [username, setUsername] = useState('')
  const [busca, setBusca] = useState('')
  const [language, setLanguage] = useState('ptBR')

  const t = translations[language]

  const {
    data: user,
    isLoading: loadingUser,
    isError: errorUser,
  } = useGitHubUser(busca)

  const { data: repos, isLoading: loadingRepos } = useGitHubRepos(busca, user)

  const handleBuscar = () => {
    if (username.trim() === '') return
    setBusca(username)
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-black via-neutral-950 to-zinc-900 text-white px-4 py-10">
      <section className="mx-auto max-w-5xl">
        <div className="mb-8 flex justify-end">
          <div className="flex items-center gap-3">
            <label className="text-sm text-neutral-400">
              {t.languageLabel}
            </label>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
            >
              <option value="ptBR">🇧🇷 Português Brasil</option>
              <option value="en">🇺🇸 English</option>
              <option value="es">🇪🇸 Español</option>
            </select>
          </div>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            {t.title}
          </h1>

          <p className="mt-4 text-neutral-400 text-base md:text-lg">
            {t.subtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-10">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleBuscar()}
            placeholder={t.placeholder}
            className="w-full rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-3 text-white placeholder:text-neutral-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
          />

          <button
            onClick={handleBuscar}
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-95"
          >
            {t.button}
          </button>
        </div>

        {loadingUser && (
          <p className="text-center text-neutral-400 animate-pulse">
            {t.loadingUser}
          </p>
        )}

        {errorUser && (
          <div className="mx-auto max-w-2xl rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-center text-red-400">
            {t.userNotFound}
          </div>
        )}

        {user && (
          <div className="mx-auto mb-10 max-w-3xl rounded-2xl border border-neutral-800 bg-neutral-900/80 p-6 shadow-2xl shadow-black/40">
            <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
              <img
                src={user.avatar_url}
                alt={user.login}
                className="h-28 w-28 rounded-full border-4 border-blue-500 object-cover"
              />

              <div className="text-center sm:text-left flex-1">
                <h2 className="text-2xl font-bold">
                  {user.name || t.profileNameNotProvided}
                </h2>

                <p className="mt-1 text-blue-400">@{user.login}</p>

                <p className="mt-4 text-neutral-300">
                  {user.bio || t.noBio}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:max-w-md">
                  <div className="rounded-xl bg-neutral-800 p-4">
                    <p className="text-2xl font-bold text-white">
                      {user.public_repos}
                    </p>
                    <p className="text-sm text-neutral-400">{t.repos}</p>
                  </div>

                  <div className="rounded-xl bg-neutral-800 p-4">
                    <p className="text-2xl font-bold text-white">
                      {user.followers}
                    </p>
                    <p className="text-sm text-neutral-400">{t.followers}</p>
                  </div>
                </div>

                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex rounded-xl border border-blue-500/40 px-4 py-2 text-sm font-semibold text-blue-400 transition hover:bg-blue-500/10 hover:text-blue-300"
                >
                  {t.viewProfile}
                </a>
              </div>
            </div>
          </div>
        )}

        {loadingRepos && (
          <p className="text-center text-neutral-400 animate-pulse">
            {t.loadingRepos}
          </p>
        )}

        {repos && repos.length > 0 && (
          <div>
            <h3 className="mb-5 text-2xl font-bold">
              {t.recentRepos}
            </h3>

            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {repos.map((r) => (
                <li
                  key={r.id}
                  className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5 transition hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl hover:shadow-black/40"
                >
                  <a
                    href={r.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-lg font-semibold text-blue-400 hover:text-blue-300"
                  >
                    {r.name}
                  </a>

                  <p className="mt-3 min-h-12 text-sm text-neutral-400">
                    {r.description || t.noDescription}
                  </p>

                  <div className="mt-5 flex items-center justify-between text-sm text-neutral-400">
                    <span>
                      ⭐ {r.stargazers_count} {t.stars}
                    </span>

                    {r.language && (
                      <span className="rounded-full bg-neutral-800 px-3 py-1">
                        {r.language}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  )
}

export default App