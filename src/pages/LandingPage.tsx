import { Baby, Icon } from "../art";
import Clay from "../components/Clay";
import AppPreview from "../components/landing/AppPreview";
import Brand from "../components/landing/Brand";
import FeatureCards from "../components/landing/FeatureCards";
import HeroIllustration from "../components/landing/HeroIllustration";

const primary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cocoa px-6 py-3 text-sm font-bold text-white shadow-card transition-colors hover:bg-deep sm:min-h-13 sm:px-7";
const questions = [
  {
    question: "Preciso criar uma conta?",
    answer:
      "Não. Você pode abrir o Ninho e explorar com dados fictícios ou cadastrar uma criança. Não há cadastro de conta nem login.",
  },
  {
    question: "Onde ficam os registros da minha família?",
    answer:
      "Neste navegador, no seu dispositivo, usando o armazenamento local. Eles permanecem ao recarregar a página, mas não são sincronizados com outros dispositivos. Limpar os dados do navegador remove os registros.",
  },
  {
    question: "Os lembretes chegam no meu celular?",
    answer:
      "Os lembretes são simulados dentro do Ninho e aparecem ao acessar o aplicativo. Não enviamos notificações ao celular, e-mails ou mensagens.",
  },
  {
    question: "Posso acompanhar mais de uma criança?",
    answer:
      "Sim! Cada criança tem seu próprio perfil, com vacinas, medições, consultas, registros de sono e conquistas. Você pode alternar entre os perfis no aplicativo.",
  },
  {
    question: "O Ninho substitui a caderneta oficial?",
    answer:
      "Não. O Ninho ajuda a organizar os registros informados por você. As datas de vacinação são referências por idade; confirme doses e esquemas com a sua unidade de saúde. O aplicativo não substitui documentos oficiais nem acompanhamento profissional.",
  },
];

export default function LandingPage({
  appHref,
  privacyHref,
}: {
  appHref: string;
  privacyHref: string;
}) {
  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-full bg-cocoa px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <header className="mx-auto flex min-h-24 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8 lg:min-h-28">
        <a href="#" aria-label="Ninho — início" className="shrink-0 rounded-xl">
          <Brand />
        </a>
        <nav
          aria-label="Navegação da apresentação"
          className="hidden items-center gap-7 text-sm font-semibold text-muted md:flex"
        >
          <a href="#recursos" className="py-3 hover:text-brand">
            Por que Ninho?
          </a>
          <a href="#como-funciona" className="py-3 hover:text-brand">
            Como funciona
          </a>
          <a href="#duvidas" className="py-3 hover:text-brand">
            Dúvidas
          </a>
        </nav>
        <a
          href={appHref}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[#d9ccbc] bg-cream px-4 py-2 text-xs font-bold transition-colors hover:border-brand hover:bg-mint sm:px-5 sm:text-sm"
        >
          <span className="sm:hidden">Abrir Ninho</span>
          <span className="hidden sm:inline">Abrir minha caderneta</span>
          <Icon name="right" width="15" height="15" />
        </a>
      </header>

      <main id="conteudo">
        <section className="mx-auto grid max-w-[1200px] items-center gap-7 px-5 pt-9 pb-12 sm:px-8 sm:pt-14 sm:pb-18 lg:grid-cols-[1.1fr_1fr] lg:gap-4 lg:pt-14 lg:pb-24">
          <div className="relative z-10 max-w-[630px]">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ead9b9] bg-[#fff3d7] px-3 py-1.5 text-xs font-bold text-[#776037]">
              <span aria-hidden="true" className="text-base text-[#ce8b20]">
                ✦
              </span>{" "}
              Um cantinho para cuidar e guardar
            </p>
            <h1 className="font-display text-[clamp(2.8rem,5.5vw,4.6rem)] leading-[1.03] font-black tracking-[-.045em]">
              O seu pequeno cresce.
              <br />
              <span className="text-brand">O carinho fica.</span>
            </h1>
            <p className="mt-6 max-w-[430px] text-base leading-relaxed text-muted sm:text-lg">
              Vacinas, cuidados e primeiras descobertas. Um ninho digital para acompanhar cada fase,
              com tudo pertinho de você.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={appHref} className={primary}>
                Começar meu Ninho <Icon name="right" width="17" height="17" />
              </a>
              <a
                href="#como-funciona"
                className="inline-flex min-h-12 items-center gap-2 text-sm font-bold text-deep hover:underline"
              >
                Vem conhecer <span aria-hidden="true">↘</span>
              </a>
            </div>
            <p className="mt-5 flex items-center gap-2 text-xs text-muted">
              <Icon name="heart" width="14" height="14" className="text-brand" /> Sem criar conta.
              No seu tempo, do seu jeito.
            </p>
          </div>
          <HeroIllustration />
        </section>

        <div className="border-y border-[#ecdfc9] bg-[#f8f0e2]">
          <div className="mx-auto grid max-w-[1120px] gap-x-8 gap-y-4 px-5 py-5 text-sm font-semibold text-[#6b5b49] sm:grid-cols-3 sm:px-8 sm:py-6">
            {[
              { icon: "heart", text: "Pensado para a vida em família" },
              { icon: "user", text: "Um cantinho para cada criança" },
              { icon: "album", text: "Memórias que merecem ficar" },
            ].map((item) => (
              <p key={item.icon} className="flex items-center justify-center gap-2.5">
                <Icon name={item.icon} width="18" height="18" className="text-brand" />
                {item.text}
              </p>
            ))}
          </div>
        </div>

        <section
          id="recursos"
          aria-labelledby="recursos-title"
          className="mx-auto max-w-[1200px] scroll-mt-8 px-5 py-16 sm:px-8 sm:py-22"
        >
          <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-11">
            <p className="text-xs font-bold tracking-[.14em] text-deep uppercase">
              Cuidar também pode ser leve
            </p>
            <h2
              id="recursos-title"
              className="mt-3 font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.1] font-black tracking-[-.035em]"
            >
              Mais presença.
              <br className="sm:hidden" /> Menos “onde anotei?”
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
              Entre um colo e outro, a gente ajuda a organizar o que importa. Você fica com a melhor
              parte: viver cada momento.
            </p>
          </div>
          <FeatureCards />
        </section>

        <section
          id="como-funciona"
          aria-labelledby="como-title"
          className="mx-auto grid max-w-[1200px] scroll-mt-8 items-center gap-12 px-5 pt-2 pb-18 sm:px-8 sm:pb-24 lg:grid-cols-2 lg:gap-20"
        >
          <div className="order-2 rounded-[38px] bg-[#f3ecdf] p-4 sm:p-8 lg:order-1">
            <AppPreview />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-xs font-bold tracking-[.14em] text-deep uppercase">
              Cabe na rotina. E no coração.
            </p>
            <h2
              id="como-title"
              className="mt-3 font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.1] font-black tracking-[-.035em]"
            >
              Seu Ninho começa
              <br />
              com um pequeno passo.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              Sem complicar os dias que já são cheios de descobertas.
            </p>
            <ol className="mt-8 grid gap-6">
              {[
                {
                  title: "Abra as portas do seu Ninho",
                  text: "Explore com dados fictícios e conheça cada cantinho.",
                  color: "bg-mint",
                },
                {
                  title: "Apresente o seu pequeno",
                  text: "Cadastre um perfil e deixe tudo com a carinha da sua família.",
                  color: "bg-butter",
                },
                {
                  title: "Registre. Acompanhe. Guarde.",
                  text: "Dos cuidados do dia a dia às primeiras grandes conquistas.",
                  color: "bg-salmon",
                },
              ].map((step, i) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-[15px] font-display text-lg font-black ${step.color}`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-black">{step.title}</h3>
                    <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              href={appHref}
              className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-deep hover:underline"
            >
              Quero conhecer por dentro <Icon name="right" width="16" height="16" />
            </a>
          </div>
        </section>

        <section
          aria-labelledby="privacidade-title"
          className="mx-auto max-w-[1136px] px-5 sm:px-8 lg:px-0"
        >
          <div className="flex flex-col items-start gap-6 rounded-[30px] border border-[#d8e8dc] bg-[#edf5ec] p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-9">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[23px] bg-[#d3e9d9] text-[#3d715b]">
              <Icon name="heart" width="31" height="31" />
            </span>
            <div>
              <h2
                id="privacidade-title"
                className="font-display text-2xl font-black tracking-[-.02em]"
              >
                O seu Ninho fica com você.
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#53624f]">
                Os registros ficam salvos neste navegador, sem conta e sem envio a um servidor. Eles
                permanecem ao recarregar, mas não são sincronizados entre dispositivos. Ao limpar os
                dados do navegador, os registros também são removidos.
              </p>
            </div>
          </div>
        </section>

        <section
          id="duvidas"
          aria-labelledby="duvidas-title"
          className="mx-auto grid max-w-[1136px] scroll-mt-8 gap-8 px-5 py-16 sm:px-8 sm:py-22 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-0"
        >
          <div>
            <p className="text-xs font-bold tracking-[.14em] text-deep uppercase">
              Antes de se aconchegar
            </p>
            <h2
              id="duvidas-title"
              className="mt-3 font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.1] font-black tracking-[-.035em]"
            >
              Uma ajudinha
              <br />
              com as dúvidas?
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Tudo explicadinho para você chegar e se sentir em casa.
            </p>
            <span
              aria-hidden="true"
              className="mt-5 hidden rotate-12 font-display text-5xl text-[#c29d67] lg:inline-block"
            >
              ↳
            </span>
          </div>
          <div className="divide-y divide-line border-t border-line">
            {questions.map((item) => (
              <details key={item.question} className="group py-1">
                <summary className="flex min-h-17 list-none items-center justify-between gap-5 py-4 text-sm font-bold marker:content-none sm:text-base [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f0e7d9] text-lg font-normal text-[#736250] group-open:bg-mint group-open:text-deep"
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p className="max-w-xl pr-8 pb-5 text-sm leading-relaxed text-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto mb-15 max-w-[1200px] px-5 sm:mb-20 sm:px-8">
          <div className="relative isolate overflow-hidden rounded-[34px] bg-[#b7eee5] px-6 pt-10 pb-9 sm:px-12 sm:py-12 lg:px-14">
            <span
              aria-hidden="true"
              className="absolute top-9 right-9 text-4xl text-[#69baac] sm:right-16"
            >
              ✦
            </span>
            <div className="relative z-10 max-w-xl">
              <p className="text-xs font-bold tracking-[.12em] text-[#34695e] uppercase">
                Uma história para cuidar juntos
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.7vw,3.2rem)] leading-[1.08] font-black tracking-[-.035em]">
                Tem um lugar para
                <br />
                sua família aqui.{" "}
                <span className="text-brand" aria-hidden="true">
                  ♡
                </span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#3c645b] sm:text-base">
                Prepare o cantinho dos cuidados, das descobertas e de tudo o que merece ser
                lembrado.
              </p>
              <a href={appHref} className={`${primary} mt-7`}>
                Vamos criar meu Ninho <Icon name="right" width="17" height="17" />
              </a>
            </div>
            <div
              aria-hidden="true"
              className="absolute right-4 -bottom-15 hidden h-[370px] w-[330px] rounded-t-full bg-[#99dfd2] lg:block"
            >
              <Clay
                art="baby"
                fallback={<Baby />}
                className="absolute right-2 bottom-5 h-[330px] w-[330px] rotate-[-8deg]"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-[#fcf6eb]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-7 px-5 py-9 sm:flex-row sm:items-center sm:px-8">
          <a href="#" aria-label="Ninho — voltar ao início" className="rounded-xl">
            <Brand />
          </a>
          <p className="max-w-xs text-xs leading-relaxed text-muted">
            Feito para acompanhar a infância.
            <br />
            Com espaço para todo o carinho do mundo.
          </p>
          <nav aria-label="Links do rodapé" className="flex flex-col items-start gap-1">
            <a
              href={appHref}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-deep hover:underline"
            >
              Abrir minha caderneta <Icon name="right" width="15" height="15" />
            </a>
            <a
              href={privacyHref}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-muted hover:text-deep hover:underline"
            >
              Política de privacidade
            </a>
          </nav>
        </div>
        <p className="mx-auto max-w-[1200px] border-t border-line px-5 py-5 text-[11px] leading-relaxed text-muted sm:px-8">
          Ninho · Caderneta digital. Uma ajuda na organização dos cuidados, sem substituir a
          caderneta oficial ou o acompanhamento de profissionais de saúde.
        </p>
      </footer>
    </div>
  );
}
