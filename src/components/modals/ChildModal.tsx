import type { NinhoViewModel } from "../../application/viewModel";
import Field from "../../components/Field";
import Note from "../../components/Note";
import { field } from "../../components/theme";
import { blank } from "../../domain/children";
import { today } from "../../domain/dates";

export default function ChildModal({ model }: { model: NinhoViewModel }) {
  const {
    setChildren,
    setActive,
    modal,
    setFilter,
    setPeriod,
    setKind,
    go,
    saved,
    formChild,
    submit,
    str,
    image,
    saveButton,
  } = model;
  if (!modal) return null;
  return (
    <>
      {modal.type === "child" && (
        <form
          className="grid gap-3"
          onSubmit={submit(async (d) => {
            const n = str(d, "name"),
              birth = str(d, "birth");
            if (!n) throw Error("Informe o nome da criança.");
            const latestApplied = Object.values(formChild?.entries || {}).some(
              (e) => e.date < birth,
            );
            if (latestApplied)
              throw Error("O nascimento não pode ser posterior a uma aplicação registrada.");
            const photo = await image(d, "photo");
            const c = {
              ...(formChild || blank()),
              name: n,
              birth,
              sex: str(d, "sex"),
              notes: str(d, "notes"),
              photo: photo || formChild?.photo,
            };
            setChildren((list) =>
              formChild ? list.map((x) => (x.id === c.id ? c : x)) : [...list, c],
            );
            setActive(c.id);
            setFilter("Todas");
            setKind("");
            setPeriod("");
            saved(formChild ? "Perfil atualizado." : "Criança cadastrada.");
            if (!formChild) go("profile");
          })}
        >
          <Field name="name" label="Nome completo" value={formChild?.name} required />
          <Field
            name="birth"
            label="Data de nascimento"
            type="date"
            value={formChild?.birth}
            max={today()}
            required
          />
          <label className="grid gap-1.5 text-sm font-bold">
            Sexo (opcional)
            <select name="sex" className={field} defaultValue={formChild?.sex || ""}>
              <option value="">Prefiro não informar</option>
              <option>Feminino</option>
              <option>Masculino</option>
              <option>Outro</option>
            </select>
          </label>
          <Note value={formChild?.notes} label="Informações adicionais (opcional)" />
          <label className="grid gap-1.5 text-sm font-bold">
            Foto (opcional, avatar como padrão)
            <input
              name="photo"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              className={field}
            />
          </label>
          {saveButton("Salvar perfil")}
        </form>
      )}
    </>
  );
}
