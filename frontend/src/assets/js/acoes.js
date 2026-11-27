/* =====================================================================
   acoes.js - Efeitos visuais e comportamentos de interface (UI)
   ---------------------------------------------------------------------
   Aqui NÃO há comunicação com o backend. Os fetchs / CRUD ficam por
   sua conta. Os pontos onde você deve plugar sua lógica estão marcados
   com "TODO".
   =====================================================================
*/
import { getCustomers } from "./fetchs.js";

// ===================== SELETORES =====================
const navLinks = document.querySelectorAll(".nav__link");
const views = document.querySelectorAll(".view");

const form = document.getElementById("customer-form");
const formTitle = document.getElementById("form-title");
const inputId = document.getElementById("customer_id");
const inputName = document.getElementById("customer_name");
const inputEmail = document.getElementById("customer_email");
const inputPhone = document.getElementById("customer_phone");

const btnCreate = document.getElementById("btn-create");
const btnUpdate = document.getElementById("btn-update");
const btnCancel = document.getElementById("btn-cancel");

const customersList = document.getElementById("customers-list");
const customersViewList = document.getElementById("customers-view-list");
const customersEmpty = document.getElementById("customers-empty");
const customersViewEmpty = document.getElementById("customers-view-empty");

const modalView = document.getElementById("modal-view");
const modalDelete = document.getElementById("modal-delete");
const btnDeleteConfirm = document.getElementById("btn-delete-confirm");

// ===================== TEMA CLARO / ESCURO =====================
// O tema inicial é aplicado por um pequeno script no <head> do index.html.
const themeToggle = document.getElementById("theme-toggle");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
  );
}

themeToggle.addEventListener("click", () => {
  const current =
    document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  setTheme(current === "dark" ? "light" : "dark");
});

setTheme(document.documentElement.dataset.theme || "dark");

// ===================== NAVEGAÇÃO ENTRE VIEWS =====================
function showView(viewName) {
  const target = document.getElementById(viewName) ? viewName : "clientes";

  views.forEach((view) => view.classList.toggle("active", view.id === target));
  navLinks.forEach((link) =>
    link.classList.toggle("active", link.dataset.view === target),
  );
}

window.addEventListener("hashchange", () => showView(location.hash.slice(1)));
showView(location.hash.slice(1) || "clientes");

// ===================== MODAIS =====================
function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal(modal) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal.open")) {
    document.body.classList.remove("modal-open");
  }
}

// Fecha ao clicar no overlay, no "X" ou em qualquer botão com data-close-modal
document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", () => closeModal(el.closest(".modal")));
});

// Fecha com a tecla ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal.open").forEach(closeModal);
  }
});

// ===================== DADOS DA LINHA =====================
// Lê os data-attributes da linha .list__row (data-id, data-name, data-email, ...)
function getRowData(row) {
  return {
    customer_id: row.dataset.id,
    customer_name: row.dataset.name,
    customer_email: row.dataset.email,
    customer_phone: row.dataset.phone,
    created_at: row.dataset.created,
    updated_at: row.dataset.updated,
  };
}

// ===================== MODAL VER =====================
function fillViewModal(customer) {
  document.getElementById("view-id").textContent = customer.customer_id || "-";
  document.getElementById("view-name").textContent =
    customer.customer_name || "-";
  document.getElementById("view-email").textContent =
    customer.customer_email || "-";
  document.getElementById("view-phone").textContent =
    customer.customer_phone || "-";
  document.getElementById("view-created").textContent = formatDate(
    customer.created_at,
  );
  document.getElementById("view-updated").textContent = formatDate(
    customer.updated_at,
  );
  openModal(modalView);
}

// ===================== MODAL DELETAR =====================
function fillDeleteModal(customer) {
  document.getElementById("delete-id").value = customer.customer_id;
  document.getElementById("delete-name").textContent = customer.customer_name;
  openModal(modalDelete);
}

btnDeleteConfirm.addEventListener("click", () => {
  const id = document.getElementById("delete-id").value;

  // TODO: chame aqui sua função de delete (fetch DELETE) usando o "id"
  console.log("Confirmar deleção do cliente id:", id);

  closeModal(modalDelete);
});

// ===================== FORMULÁRIO: MODO EDIÇÃO / CADASTRO =====================
function setEditMode(customer) {
  inputId.value = customer.customer_id;
  inputName.value = customer.customer_name;
  inputEmail.value = customer.customer_email;
  inputPhone.value = customer.customer_phone;

  formTitle.textContent = "Editar Cliente";
  btnCreate.classList.add("hidden");
  btnUpdate.classList.remove("hidden");
  form.classList.add("editing");

  highlightRow(customer.customer_id);
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  inputName.focus();
}

function resetForm() {
  form.reset();
  inputId.value = "";

  formTitle.textContent = "Cadastrar Cliente";
  btnCreate.classList.remove("hidden");
  btnUpdate.classList.add("hidden");
  form.classList.remove("editing");

  form
    .querySelectorAll(".invalid")
    .forEach((el) => el.classList.remove("invalid"));
  highlightRow(null);
}

function highlightRow(id) {
  customersList.querySelectorAll(".list__row").forEach((row) => {
    row.classList.toggle(
      "row-editing",
      id != null && row.dataset.id === String(id),
    );
  });
}

btnCancel.addEventListener("click", resetForm);

// ===================== AÇÕES DA LISTA (delegação de eventos) =====================
// Funciona também para linhas adicionadas dinamicamente depois.
customersList.addEventListener("click", (e) => {
  const button = e.target.closest("[data-action]");
  if (!button) return;

  const row = button.closest(".list__row");
  console.log(row.dataset);

  const customer = getRowData(row);

  switch (button.dataset.action) {
    case "view":
      fillViewModal(customer);
      break;
    case "edit":
      setEditMode(customer);
      break;
    case "delete":
      fillDeleteModal(customer);
      break;
  }
});

// ===================== VALIDAÇÃO VISUAL =====================
function validateForm() {
  let valid = true;
  [inputName, inputEmail, inputPhone].forEach((input) => {
    const ok = input.checkValidity() && input.value.trim() !== "";
    input.classList.toggle("invalid", !ok);
    if (!ok) valid = false;
  });
  return valid;
}

form.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", () => input.classList.remove("invalid"));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  const isEditing = inputId.value !== "";
  const customer = {
    customer_name: inputName.value.trim(),
    customer_email: inputEmail.value.trim(),
    customer_phone: inputPhone.value.trim(),
  };

  if (isEditing) {
    // TODO: chame aqui sua função de update (fetch PUT/PATCH) com inputId.value e customer
    console.log("Atualizar cliente", inputId.value, customer);
  } else {
    // TODO: chame aqui sua função de create (fetch POST) com customer
    console.log("Cadastrar cliente", customer);
  }

  resetForm();
});

// ===================== MÁSCARA DE TELEFONE =====================
inputPhone.addEventListener("input", () => {
  let v = inputPhone.value.replace(/\D/g, "").slice(0, 11);

  if (v.length > 10) v = v.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
  else if (v.length > 6)
    v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
  else if (v.length > 2) v = v.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
  else if (v.length > 0) v = v.replace(/^(\d*)/, "($1");

  inputPhone.value = v;
});

// ===================== PESQUISA (filtro na lista) =====================
// Cada input com data-search-target="ID_DA_LISTA" filtra as .list__row daquela lista.
// Busca por nome, e-mail e telefone (ignora acentos e maiúsculas/minúsculas).
const searchInputs = document.querySelectorAll("[data-search-target]");

function normalize(text) {
  return String(text ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function filterTable(input) {
  const listEl = document.getElementById(input.dataset.searchTarget);
  if (!listEl) return;

  const term = normalize(input.value);
  const termDigits = term.replace(/\D/g, "");
  let visible = 0;
  const rows = listEl.querySelectorAll(".list__row");

  rows.forEach((row) => {
    // Colunas pesquisáveis: nome, e-mail e telefone
    const cells = [
      ...row.querySelectorAll(".col-name, .col-email, .col-phone"),
    ];
    const text = normalize(cells.map((c) => c.textContent).join(" "));
    const phoneDigits = (
      row.querySelector(".col-phone")?.textContent || ""
    ).replace(/\D/g, "");

    const match =
      term === "" ||
      text.includes(term) ||
      (termDigits.length > 0 &&
        termDigits === term.replace(/[\s()-]/g, "") &&
        phoneDigits.includes(termDigits));

    row.classList.toggle("hidden", !match);
    highlightCells(cells, match ? input.value.trim() : "");
    if (match) visible++;
  });

  const emptyMsg = document.querySelector(
    `[data-search-empty="${input.dataset.searchTarget}"]`,
  );
  if (emptyMsg)
    emptyMsg.classList.toggle("hidden", !(rows.length > 0 && visible === 0));
}

// Destaca o termo pesquisado nas células
function highlightCells(cells, term) {
  cells.forEach((cell) => {
    const original = cell.dataset.original ?? cell.textContent;
    cell.dataset.original = original;

    if (!term) {
      cell.textContent = original;
      return;
    }

    const normOriginal = normalize(original);
    const normTerm = normalize(term);
    const index = normOriginal.indexOf(normTerm);

    if (index === -1) {
      cell.textContent = original;
      return;
    }

    cell.textContent = "";
    cell.append(
      original.slice(0, index),
      Object.assign(document.createElement("mark"), {
        textContent: original.slice(index, index + normTerm.length),
      }),
      original.slice(index + normTerm.length),
    );
  });
}

// Limpa o cache de texto original e reaplica o filtro.
// Chame após re-renderizar a lista pelo seu fetch: refreshSearch();
function refreshSearch() {
  searchInputs.forEach((input) => {
    const listEl = document.getElementById(input.dataset.searchTarget);
    listEl
      ?.querySelectorAll("[data-original]")
      .forEach((c) => delete c.dataset.original);
    filterTable(input);
  });
}

searchInputs.forEach((input) => {
  input.addEventListener("input", () => filterTable(input));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      input.value = "";
      filterTable(input);
    }
  });
});

// Reaplica o filtro automaticamente quando linhas forem adicionadas/removidas
searchInputs.forEach((input) => {
  const listEl = document.getElementById(input.dataset.searchTarget);
  if (!listEl) return;
  new MutationObserver((mutations) => {
    if (mutations.some((m) => m.type === "childList" && m.target === listEl)) {
      if (input.value.trim()) filterTable(input);
    }
  }).observe(listEl, { childList: true });
});

// ===================== UTILITÁRIOS =====================
function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  return isNaN(date) ? value : date.toLocaleString("pt-BR");
}

// Helpers opcionais: criam uma .list__row a partir do <template>, já com os data-attributes.
// Use no seu código após o fetch:
//   document.getElementById("customers-list").appendChild(createCustomerRow(c));          // com ações
//   document.getElementById("customers-view-list").appendChild(createCustomerViewRow(c)); // sem ações
function createCustomerRow(customer, templateId = "customer-row-template") {
  const tpl = document.getElementById(templateId);
  const row = tpl.content.firstElementChild.cloneNode(true);

  row.dataset.id = customer.customer_id;
  row.dataset.name = customer.customer_name;
  row.dataset.email = customer.customer_email;
  row.dataset.phone = customer.customer_phone;
  row.dataset.created = customer.created_at ?? "";
  row.dataset.updated = customer.updated_at ?? "";

  row.querySelector(".col-id").textContent = customer.customer_id;
  row.querySelector(".col-name").textContent = customer.customer_name;
  row.querySelector(".col-email").textContent = customer.customer_email;
  row.querySelector(".col-phone").textContent = customer.customer_phone;

  return row;
}

// Linha sem botões de ação (lista do "Ver Clientes")
function createCustomerViewRow(customer) {
  return createCustomerRow(customer, "customer-view-row-template");
}

// ===================== RENDERIZAÇÃO DA LISTA DE CLIENTES =====================
// Recebe o array de clientes (vindo do fetch) e monta as linhas nas duas listas:
//   - #customers-list      (Cadastro, com botões Ver/Editar/Deletar)
//   - #customers-view-list (Ver Clientes, só leitura)
export function renderCustomers(customers = []) {
  const list = Array.isArray(customers) ? customers : [];

  // Usa DocumentFragment para inserir tudo de uma vez (melhor performance)
  const fragment = document.createDocumentFragment();
  const viewFragment = document.createDocumentFragment();

  list.forEach((customer) => {
    fragment.appendChild(createCustomerRow(customer));
    viewFragment.appendChild(createCustomerViewRow(customer));
  });

  customersList.replaceChildren(fragment);
  customersViewList.replaceChildren(viewFragment);

  // Mensagem de "Nenhum cliente cadastrado."
  const isEmpty = list.length === 0;
  customersEmpty?.classList.toggle("hidden", !isEmpty);
  customersViewEmpty?.classList.toggle("hidden", !isEmpty);

  // Mantém o destaque da linha em edição (se houver) e reaplica a pesquisa
  if (inputId.value) highlightRow(inputId.value);
  refreshSearch();
}

// Busca os clientes no backend e renderiza.
// Chame novamente após cadastrar, atualizar ou deletar: await loadCustomers();
export async function loadCustomers() {
  try {
    const customers = await getCustomers();
    renderCustomers(customers.customers);
  } catch (error) {
    console.error("Erro ao carregar clientes:", error);
    renderCustomers([]);
  }
}

// Carrega a lista ao abrir a página
loadCustomers();
