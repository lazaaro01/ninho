import type { NinhoViewModel } from "../application/viewModel";
import Popup from "../components/Popup";
import ActionsModal from "./modals/ActionsModal";
import ChildModal from "./modals/ChildModal";
import DetailsModal from "./modals/DetailsModal";
import HelpModal from "./modals/HelpModal";
import MemoryModal from "./modals/MemoryModal";
import NotificationsModal from "./modals/NotificationsModal";
import OnboardingModal from "./modals/OnboardingModal";
import ReadingModal from "./modals/ReadingModal";
import RecordModal from "./modals/RecordModal";
import ReminderModal from "./modals/ReminderModal";
import RemoveModal from "./modals/RemoveModal";
import SleepModal from "./modals/SleepModal";
import VisitModal from "./modals/VisitModal";

export default function NinhoModals({ model }: { model: NinhoViewModel }) {
  const { modal, close, chosenDose, currentRecord, currentReminder, currentVisit, formChild } =
    model;
  return (
    <>
      {modal && (
        <Popup
          title={
            {
              actions: "O que vamos registrar?",
              details: chosenDose?.name || "Detalhes da vacina",
              record: currentRecord ? "Editar aplicação" : "Registrar vacina",
              reminder: currentReminder ? "Editar lembrete" : "Criar lembrete",
              child: formChild ? "Editar criança" : "Cadastrar criança",
              reading: "Nova medição",
              visit: currentVisit ? "Editar consulta" : "Nova consulta",
              memory: "Guardar uma conquista",
              sleep: "Registrar sono",
              notifications: "Notificações",
              onboarding: "Boas-vindas ao Ninho",
              remove: "Excluir este perfil?",
              help: "Ajuda e suporte",
            }[modal.type]
          }
          close={close}
        >
          <ActionsModal model={model} />

          <DetailsModal model={model} />

          <RecordModal model={model} />

          <ReminderModal model={model} />

          <ChildModal model={model} />

          <ReadingModal model={model} />

          <VisitModal model={model} />

          <MemoryModal model={model} />

          <SleepModal model={model} />

          <NotificationsModal model={model} />

          <OnboardingModal model={model} />

          <RemoveModal model={model} />

          <HelpModal model={model} />
        </Popup>
      )}
    </>
  );
}
