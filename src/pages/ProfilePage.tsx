import type { NinhoViewModel } from "../application/viewModel";
import { Icon } from "../art";
import Heading from "../components/Heading";
import Photo from "../components/Photo";
import { btn, outline, panel } from "../components/theme";
import { age, fmt, num } from "../domain/dates";

export default function ProfilePage({ model }: { model: NinhoViewModel }) {
  const { child, open, latest, switcher } = model;
  return (
    <>
      <Heading
        icon="user"
        title="Perfil da criança"
        text="Informações e cuidados em família."
        action={switcher}
      />
      <section className={`${panel} max-w-2xl p-5 sm:p-7`}>
        <div className="flex items-center gap-4">
          <Photo key={child.id + child.photo} child={child} square />
          <div>
            <h2 className="font-display text-2xl font-black">{child.name}</h2>
            <p className="text-sm text-muted">{age(child.birth)}</p>
          </div>
        </div>
        <dl className="my-5 grid gap-4 text-sm sm:grid-cols-2">
          {[
            ["Nascimento", fmt(child.birth)],
            ["Sexo", child.sex || "Não informado"],
            ["Peso atual", latest ? `${num(latest.weight)} kg` : "Não registrado"],
            ["Altura atual", latest ? `${num(latest.height)} cm` : "Não registrada"],
            ["Informações adicionais", child.notes || "Nenhuma"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-bold">{k}</dt>
              <dd className="break-words text-muted">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => open("child", child.id)} className={btn}>
            Editar perfil
          </button>
          <button onClick={() => open("child")} className={outline}>
            <Icon name="plus" width="16" /> Adicionar criança
          </button>
        </div>
      </section>
    </>
  );
}
