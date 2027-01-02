import type { NinhoViewModel } from "../application/viewModel";
import { Icon } from "../art";
import Field from "../components/Field";
import Heading from "../components/Heading";
import Photo from "../components/Photo";
import { btn, link, outline, panel } from "../components/theme";
import type { Page } from "../domain/types";
import { sitePaths } from "../routing/routes";

export default function MorePage({ model }: { model: NinhoViewModel }) {
  const {
    children,
    name,
    setName,
    notifications,
    setNotifications,
    modal,
    formError,
    child,
    go,
    flash,
    open,
    selectChild,
    submit,
    str,
  } = model;
  return (
    <>
      <Heading
        icon="settings"
        title="Mais opções"
        text="Personalize o seu Ninho e gerencie os perfis da família."
      />
      <div className="grid items-start gap-4 xl:grid-cols-2">
        <section className={`${panel} grid gap-4 p-5`}>
          <h2 className="font-display text-xl font-black">Perfil do responsável</h2>
          <form
            className="grid gap-3"
            onSubmit={submit((d) => {
              const n = str(d, "name");
              if (!n) throw Error("Informe um nome.");
              setName(n);
              flash("Perfil atualizado.");
            })}
          >
            <Field name="name" label="Seu nome" value={name} required />
            {formError && !modal && (
              <p role="alert" className="text-sm text-[#963f35]">
                {formError}
              </p>
            )}
            <button className={btn}>Salvar nome</button>
          </form>
          <label className="flex min-h-11 items-center gap-3 border-t border-line pt-2 text-sm font-bold">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => {
                setNotifications(e.target.checked);
                flash(e.target.checked ? "Avisos no app ativados." : "Avisos no app desativados.");
              }}
              className="h-5 w-5 accent-brand"
            />{" "}
            Ativar notificações simuladas no app
          </label>
        </section>
        <section className={`${panel} grid gap-2 p-5`}>
          <h2 className="font-display text-xl font-black">Crianças</h2>
          {children.map((c) => (
            <div key={c.id} className="flex flex-wrap items-center gap-2 border-b border-line py-2">
              <Photo child={c} key={c.id + c.photo} />
              <button
                onClick={() => {
                  selectChild(c.id);
                  go("profile");
                }}
                className={`${link} mr-auto text-left`}
              >
                {c.name}
                {c.id === child.id ? " · ativa" : ""}
              </button>
              <button onClick={() => open("child", c.id)} className={outline}>
                Editar
              </button>
            </div>
          ))}
          <button onClick={() => open("child")} className={`${outline} mt-1`}>
            <Icon name="plus" /> Adicionar criança
          </button>
        </section>
        <section className={`${panel} grid gap-2 p-5`}>
          <h2 className="font-display text-xl font-black">Privacidade e segurança</h2>
          <p className="text-sm text-muted">
            Os registros da família ficam neste navegador, sem conta ou sincronização com um
            servidor. Limpar os dados do site remove os registros. Consulte a política para saber
            também sobre a hospedagem e os serviços externos utilizados.
          </p>
          <a href={sitePaths(import.meta.env.BASE_URL).privacy} className={`${link} w-fit`}>
            Política de privacidade <Icon name="right" width="16" />
          </a>
          <button className={`${link} w-fit`} onClick={() => go("export")}>
            Exportar dados de vacinação <Icon name="right" width="16" />
          </button>
          {children.length > 1 && (
            <button
              className={`${outline} w-fit text-[#963f35]`}
              onClick={() => open("remove", child.id)}
            >
              Excluir perfil ativo
            </button>
          )}
        </section>
        <section className={`${panel} grid gap-1 p-5`}>
          <h2 className="font-display text-xl font-black">Ajuda e navegação</h2>
          {[
            { name: "Próximas doses", to: "upcoming" },
            { name: "Histórico de vacinação", to: "history" },
            { name: "Crescimento", to: "growth" },
            { name: "Consultas", to: "visits" },
            { name: "Sono", to: "sleep" },
          ].map((x) => (
            <button
              className={`${link} justify-between`}
              key={x.to}
              onClick={() => go(x.to as Page)}
            >
              {x.name}
              <Icon name="right" width="16" />
            </button>
          ))}
          <button className={`${link} justify-between`} onClick={() => open("onboarding")}>
            Conhecer o Ninho <Icon name="right" width="16" />
          </button>
          <button className={`${link} justify-between`} onClick={() => open("help")}>
            Ajuda e suporte <Icon name="right" width="16" />
          </button>
        </section>
      </div>
    </>
  );
}
