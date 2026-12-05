import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { isTauri } from "@tauri-apps/api/core";
import {
  listProjects,
  createProject,
  openProject,
  setFavorite,
  type Project,
} from "./catalog";
import "./style.css";

type View = "Projetos" | "Favoritos" | "Novo projeto" | "Projeto aberto";

function Studio() {
  const [view, navigate] = useState<View>("Projetos");
  const [projects, setProjects] = useState<Project[]>([]);
  const [active, select] = useState<number>();
  const [name, rename] = useState("");
  const [error, report] = useState("");
  const [busy, working] = useState(true);
  const locked = useRef(false);
  const refresh = async () => setProjects(await listProjects());
  useEffect(() => {
    if (!isTauri()) {
      report("Abra o aplicativo desktop para acessar o catálogo local.");
      working(false);
      return;
    }
    refresh()
      .catch((e) => report(String(e)))
      .finally(() => working(false));
  }, []);
  async function run(operation: () => Promise<void>) {
    if (locked.current) return;
    locked.current = true;
    working(true);
    report("");
    try {
      await operation();
      await refresh();
    } catch (e) {
      report(String(e));
    } finally {
      working(false);
      locked.current = false;
    }
  }
  const current = projects.find((p) => p.id === active);
  const visible = projects.filter((p) => view !== "Favoritos" || p.favorite);
  return (
    <div className="studio">
      <aside>
        <div className="brand">
          <b aria-hidden="true">◩</b> Clipador
        </div>
        <nav aria-label="Área de trabalho">
          {(["Projetos", "Favoritos", "Novo projeto"] as const).map((v, i) => (
            <button
              key={v}
              aria-current={view === v ? "page" : undefined}
              onClick={() => navigate(v)}
            >
              <span aria-hidden="true">{["▦", "☆", "＋"][i]}</span>
              {v}
            </button>
          ))}
        </nav>
        <small>Clipador Studio · 0.1</small>
      </aside>
      <main>
        <header>
          Área de trabalho <span>/</span> {view}
        </header>
        <section>
          <div className="heading flex items-center justify-between gap-4">
            <h1>{view === "Projeto aberto" ? current?.name : view}</h1>
            {view === "Projetos" && (
              <button
                className="primary"
                onClick={() => navigate("Novo projeto")}
              >
                ＋ Novo projeto
              </button>
            )}
          </div>
          {error && <p role="alert">{error}</p>}
          {view === "Novo projeto" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void run(async () => {
                  const id = await createProject(name);
                  select(id);
                  rename("");
                  navigate("Projeto aberto");
                });
              }}
            >
              <label htmlFor="name">Nome do projeto</label>
              <input
                autoFocus
                id="name"
                value={name}
                maxLength={120}
                onChange={(e) => rename(e.target.value)}
                required
              />
              <button
                className="primary"
                disabled={busy || !isTauri() || !name.trim()}
              >
                Criar projeto
              </button>
            </form>
          ) : view === "Projeto aberto" && current ? (
            <article>
              <h2>Detalhes do projeto</h2>
              <p>
                Última abertura ·{" "}
                {new Date(current.opened * 1000).toLocaleString("pt-BR")}
              </p>
              <button
                disabled={busy}
                onClick={() =>
                  run(() => setFavorite(current.id, !current.favorite))
                }
              >
                {current.favorite
                  ? "Remover dos favoritos"
                  : "Adicionar aos favoritos"}
              </button>
            </article>
          ) : (
            <div className="catalog">
              <h2>
                {view === "Favoritos"
                  ? "Projetos favoritos"
                  : "Abertos recentemente"}
              </h2>
              {visible.map((p) => (
                <div className="row" key={p.id}>
                  <button
                    className="project"
                    disabled={busy}
                    onClick={() =>
                      run(async () => {
                        await openProject(p.id);
                        select(p.id);
                        navigate("Projeto aberto");
                      })
                    }
                  >
                    {p.name}
                    <small>
                      {new Date(p.opened * 1000).toLocaleString("pt-BR")}
                    </small>
                  </button>
                  <button
                    disabled={busy}
                    aria-label={"Favoritar " + p.name}
                    aria-pressed={p.favorite}
                    onClick={() => run(() => setFavorite(p.id, !p.favorite))}
                  >
                    {p.favorite ? "★" : "☆"}
                  </button>
                </div>
              ))}
              {!visible.length && !error && (
                <div className="empty">
                  {busy
                    ? "Carregando projetos…"
                    : view === "Favoritos"
                      ? "Marque a estrela de um projeto para encontrá-lo aqui."
                      : "Crie seu primeiro projeto para começar."}
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<Studio />);
