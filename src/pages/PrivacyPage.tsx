import { useEffect } from "react";
import { Icon } from "../art";
import Brand from "../components/landing/Brand";

const section = "scroll-mt-6 rounded-[26px] border border-line bg-cream p-5 shadow-card sm:p-8";
const title = "mb-3 font-display text-xl font-black tracking-[-.02em] sm:text-2xl";
const paragraph = "text-sm leading-relaxed text-muted sm:text-[15px]";
const external =
  "font-semibold text-deep underline decoration-[#9acabc] underline-offset-4 hover:decoration-current";
const contents = [
  ["responsavel", "Quem cuida do projeto"],
  ["registros", "Dados e finalidades"],
  ["armazenamento", "Onde os registros ficam"],
  ["controle", "Consultar, corrigir e excluir"],
  ["compartilhamento", "Exportação e compartilhamento"],
  ["servicos", "Hospedagem e serviços externos"],
  ["criancas", "Cuidados com dados de crianças"],
  ["avisos", "Lembretes e atualizações"],
] as const;

export default function PrivacyPage({ homeHref, appHref }: { homeHref: string; appHref: string }) {
  useEffect(() => {
    const previous = document.title;
    document.title = "Política de privacidade · Ninho";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <a
        href="#politica"
        className="sr-only z-50 rounded-full bg-cocoa px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para a política
      </a>
      <header className="mx-auto flex min-h-24 max-w-[1120px] items-center justify-between gap-3 px-5 sm:px-8">
        <a href={homeHref} aria-label="Ninho — início" className="rounded-xl">
          <Brand />
        </a>
        <a
          href={appHref}
          className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border border-line bg-cream px-4 text-xs font-bold hover:bg-mint sm:px-5 sm:text-sm"
        >
          Abrir Ninho <Icon name="right" width="15" height="15" />
        </a>
      </header>

      <main id="politica" className="mx-auto max-w-[1120px] px-5 pt-5 pb-16 sm:px-8 sm:pt-9">
        <a
          href={homeHref}
          className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-deep hover:underline"
        >
          <Icon name="left" width="16" height="16" /> Voltar à apresentação
        </a>
        <header className="rounded-[30px] bg-aqua p-6 sm:p-10">
          <span
            aria-hidden="true"
            className="mb-4 grid h-13 w-13 place-items-center rounded-2xl bg-cream text-brand"
          >
            <Icon name="heart" width="27" height="27" />
          </span>
          <p className="text-xs font-bold tracking-[.12em] text-deep uppercase">
            Cuidar também é explicar
          </p>
          <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.2rem)] leading-[1.06] font-black tracking-[-.035em]">
            Política de privacidade
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#365e56] sm:text-base">
            Um resumo claro de como o Ninho funciona hoje e do que acontece com as informações que
            você registra por aqui.
          </p>
          <p className="mt-5 text-xs font-semibold text-[#426a61]">Versão 1.0 · Janeiro de 2027</p>
        </header>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { icon: "user", text: "Sem conta ou login", color: "bg-[#fff0c7]" },
            { icon: "album", text: "Registros neste navegador", color: "bg-[#ffe3d9]" },
            { icon: "heart", text: "Você escolhe o que registrar", color: "bg-[#eee5f5]" },
          ].map((item) => (
            <p
              key={item.icon}
              className={`flex items-center gap-3 rounded-[20px] px-5 py-4 text-sm font-bold ${item.color}`}
            >
              <Icon name={item.icon} width="20" height="20" />
              {item.text}
            </p>
          ))}
        </div>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
          <nav
            aria-label="Nesta política"
            className="rounded-[24px] border border-line bg-cream p-5 lg:sticky lg:top-6"
          >
            <h2 className="mb-3 font-display text-lg font-black">Neste cantinho</h2>
            <ol className="grid gap-1">
              {contents.map(([id, label], i) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="flex min-h-11 items-center gap-2 rounded-lg px-1 py-2 text-xs leading-relaxed text-muted hover:text-deep hover:underline"
                  >
                    <span className="font-bold text-brand">{String(i + 1).padStart(2, "0")}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid min-w-0 gap-5">
            <section id="responsavel" className={section}>
              <h2 className={title}>1. Quem cuida do projeto</h2>
              <p className={paragraph}>
                O Ninho é um projeto de <strong>Lázaro Vasconcelos</strong>, criado para ajudar
                responsáveis a organizar os cuidados e as conquistas das crianças. Para dúvidas
                sobre o projeto ou esta política, você pode entrar em contato pelo{" "}
                <a
                  href="https://github.com/lazaaro01"
                  className={external}
                  target="_blank"
                  rel="noreferrer"
                >
                  perfil público do responsável no GitHub
                </a>
                .
              </p>
              <p className={`${paragraph} mt-3`}>
                Não publique fotos, comprovantes, informações de saúde ou outros dados pessoais da
                família em comentários ou chamados públicos.
              </p>
            </section>

            <section id="registros" className={section}>
              <h2 className={title}>2. Dados que você pode registrar e para quê</h2>
              <p className={paragraph}>
                As informações são preenchidas por você para organizar a caderneta e apresentar os
                acompanhamentos:
              </p>
              <ul className={`${paragraph} mt-3 list-disc space-y-2 pl-5`}>
                <li>
                  <strong>Perfis:</strong> nome do responsável; nome, nascimento, sexo opcional,
                  foto e observações da criança.
                </li>
                <li>
                  <strong>Vacinação:</strong> dose, data, local, profissional, observações e foto
                  opcional do comprovante.
                </li>
                <li>
                  <strong>Cuidados:</strong> peso, altura, registros de sono e consultas, incluindo
                  data, horário, profissional, local e anotações.
                </li>
                <li>
                  <strong>Conquistas e preferências:</strong> momentos do álbum, lembretes internos,
                  perfil selecionado e preferência de avisos.
                </li>
              </ul>
              <p className={`${paragraph} mt-3`}>
                O aplicativo inicia com um perfil de demonstração e informações fictícias. Não há
                criação de conta ou login nesta versão.
              </p>
            </section>

            <section id="armazenamento" className={section}>
              <h2 className={title}>3. Onde os registros ficam</h2>
              <p className={paragraph}>
                Os registros da caderneta, inclusive as imagens anexadas, ficam no armazenamento
                local do seu navegador (<strong>localStorage</strong>). O código atual não envia
                esses registros para um banco de dados ou servidor do Ninho e não oferece
                sincronização, backup em nuvem ou acesso compartilhado entre responsáveis.
              </p>
              <p className={`${paragraph} mt-3`}>
                Eles permanecem ao recarregar a página enquanto o armazenamento estiver disponível.
                Outro navegador, dispositivo ou endereço do site tem um armazenamento separado. Se o
                navegador bloquear ou não conseguir salvar, o Ninho exibe um aviso; nesse caso, as
                alterações podem ficar apenas na sessão atual.
              </p>
              <p className={`${paragraph} mt-3`}>
                Quem tiver acesso ao mesmo perfil do navegador poderá abrir a caderneta. Não há
                senha própria no aplicativo nem uma camada de criptografia dos registros
                implementada pelo Ninho. Prefira um dispositivo e um perfil de navegador sob seu
                controle.
              </p>
            </section>

            <section id="controle" className={section}>
              <h2 className={title}>4. Como consultar, corrigir e excluir</h2>
              <p className={paragraph}>
                Você pode consultar os registros nas telas da caderneta e usar as opções de edição
                disponíveis para perfis, aplicações, consultas e conquistas. Esta versão ainda não
                oferece edição ou exclusão individual de todos os tipos de registro.
              </p>
              <p className={`${paragraph} mt-3`}>
                Em <strong>Configurações → Privacidade e segurança</strong>, a opção de excluir o
                perfil ativo aparece quando há mais de uma criança. Ela remove esse perfil e os
                registros associados do armazenamento utilizado pelo aplicativo.
              </p>
              <p className={`${paragraph} mt-3`}>
                Para remover <strong>todos</strong> os registros e preferências, use as
                configurações do navegador para limpar os dados ou o armazenamento deste site. Isso
                apaga a cópia local, sem uma recuperação pelo Ninho. Ao abrir novamente, o
                aplicativo apresenta os dados fictícios de demonstração.
              </p>
              <p className={`${paragraph} mt-3`}>
                Os registros não têm um prazo de exclusão automática definido pelo aplicativo. Eles
                ficam no navegador até serem removidos por você ou pelo próprio navegador. Como não
                temos uma cópia em servidor, o responsável pelo projeto não consegue recuperar ou
                apagar remotamente os dados locais do seu dispositivo.
              </p>
            </section>

            <section id="compartilhamento" className={section}>
              <h2 className={title}>5. Exportação e compartilhamento</h2>
              <p className={paragraph}>
                O histórico de vacinação pode ser compartilhado por uma ação sua, usando o recurso
                do navegador ou do sistema. Quando esse recurso não está disponível, o aplicativo
                tenta copiar o texto para a área de transferência. Você também pode imprimir o
                relatório ou salvá-lo como PDF pela janela de impressão.
              </p>
              <p className={`${paragraph} mt-3`}>
                Confira o conteúdo e o destinatário antes de compartilhar. Arquivos salvos, textos
                copiados e dados enviados passam a existir também fora do Ninho; excluir o perfil no
                aplicativo não apaga essas cópias. A exportação atual é um relatório de vacinação,
                não um backup completo de fotos e de todos os registros.
              </p>
            </section>

            <section id="servicos" className={section}>
              <h2 className={title}>6. Hospedagem, fontes e links externos</h2>
              <p className={paragraph}>
                Armazenamento local da caderneta não significa ausência de comunicação com serviços
                externos ao abrir o site:
              </p>
              <ul className={`${paragraph} mt-3 list-disc space-y-3 pl-5`}>
                <li>
                  <strong>Vercel:</strong> hospeda esta publicação e recebe as requisições
                  necessárias para entregar as páginas e imagens. O serviço pode processar
                  informações técnicas de acesso, como endereço IP e dados da requisição, conforme
                  suas configurações e sua{" "}
                  <a
                    href="https://vercel.com/legal/privacy-notice"
                    className={external}
                    target="_blank"
                    rel="noreferrer"
                  >
                    política de privacidade
                  </a>
                  .
                </li>
                <li>
                  <strong>Google Fonts:</strong> as fontes DM Sans e Nunito são carregadas de
                  servidores do Google. O navegador faz requisições externas para obtê-las, que
                  incluem informações de conexão, como IP. Consulte as{" "}
                  <a
                    href="https://fonts.google.com/faq"
                    className={external}
                    target="_blank"
                    rel="noreferrer"
                  >
                    informações de privacidade do Google Fonts
                  </a>
                  .
                </li>
                <li>
                  <strong>Links externos:</strong> ao abrir o GitHub, a referência oficial de
                  vacinação ou outra página externa, valem também as práticas do serviço visitado.
                </li>
              </ul>
              <p className={`${paragraph} mt-3`}>
                Essas requisições de carregamento não são um envio dos campos da caderneta pelo
                aplicativo. O código atual não integra publicidade, ferramentas de análise de
                audiência ou cookies próprios de rastreamento. O localStorage é usado para manter os
                registros e preferências descritos nesta política.
              </p>
            </section>

            <section id="criancas" className={section}>
              <h2 className={title}>7. Cuidado com informações de crianças</h2>
              <p className={paragraph}>
                O Ninho foi pensado para uso por responsáveis. Registre apenas informações de
                crianças sob sua responsabilidade e somente o necessário para o acompanhamento.
                Fotos, informações de saúde e anotações merecem atenção especial ao escolher o
                dispositivo, os anexos e as pessoas com quem compartilhar.
              </p>
              <p className={`${paragraph} mt-3`}>
                Os gráficos e as datas de referência ajudam na organização; não substituem a
                caderneta oficial nem o acompanhamento de profissionais de saúde.
              </p>
            </section>

            <section id="avisos" className={section}>
              <h2 className={title}>8. Lembretes e mudanças nesta política</h2>
              <p className={paragraph}>
                Os lembretes aparecem somente dentro do Ninho. Não há envio de notificações ao
                dispositivo, e-mails ou mensagens. Você pode desativar os avisos internos nas
                configurações.
              </p>
              <p className={`${paragraph} mt-3`}>
                Esta política descreve a versão atual. Se o projeto passar a oferecer contas,
                sincronização, notificações externas ou novos serviços, o texto deverá ser
                atualizado para explicar essas mudanças. A versão indicada no início ajuda você a
                identificar a publicação.
              </p>
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-line bg-[#fcf6eb]">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-3 px-5 py-7 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-muted">Ninho · Pequenos cuidados. Grandes histórias.</p>
          <nav aria-label="Navegação do rodapé" className="flex flex-wrap gap-x-6">
            <a
              href={homeHref}
              className="inline-flex min-h-11 items-center font-bold text-deep hover:underline"
            >
              Apresentação
            </a>
            <a
              href={appHref}
              className="inline-flex min-h-11 items-center font-bold text-deep hover:underline"
            >
              Abrir minha caderneta
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
