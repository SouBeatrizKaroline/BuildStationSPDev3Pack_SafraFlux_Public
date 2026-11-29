import { units, decimal, calculateSplit, allocate } from "./domain.js";
export function initialDemoState() {
  return {
    environment: "demo",
    demo: true,
    producers: [
      { id: "p1", code: "DEMO-A", name: "Producer A", archived: false },
      { id: "p2", code: "DEMO-B", name: "Producer B", archived: false },
      { id: "p3", code: "DEMO-C", name: "Producer C", archived: false },
    ],
    lots: [
      {
        id: "l1",
        code: "CAF-DEMO-001",
        crop: "Arabica",
        harvest: "2026",
        kg: "100",
        status: "Pronto",
      },
      {
        id: "l2",
        code: "CAF-DEMO-002",
        crop: "Arabica",
        harvest: "2026",
        kg: "180",
        status: "Beneficiamento",
      },
    ],
    invoices: [
      { id: "i1", lot: "CAF-DEMO-001", amount: "1000", received: "1000", asset: "USDC" },
      { id: "i2", lot: "CAF-DEMO-002", amount: "1800", received: "600", asset: "USDC" },
      { id: "i3", lot: "CAF-DEMO-002", amount: "300", received: "0", asset: "USDC" },
    ],
    splits: [],
    history: [{ action: "Demo iniciada", at: new Date().toISOString() }],
  };
}
export function demoAction(state, action, payload = {}) {
  const next = structuredClone(state),
    id = crypto.randomUUID(),
    text = (value, max = 120) => {
      if (typeof value !== "string" || !value.trim() || value.length > max)
        throw new Error("Texto inv�lido ou acima do limite.");
      return value.trim();
    },
    positive = (value) => {
      const n = units(String(value));
      if (n <= 0n) throw new Error("O valor deve ser positivo.");
      return decimal(n);
    };
  let label;
  if (action === "producer.add") {
    const code = text(payload.code, 60);
    if (next.producers.some((x) => x.code === code))
      throw new Error("C�digo de produtor j� cadastrado.");
    next.producers.push({ id, code, name: text(payload.name), archived: false });
    label = "Produtor cadastrado";
  } else if (action === "producer.archive") {
    const item = next.producers.find((x) => x.id === payload.id);
    if (!item) throw new Error("Registro n�o encontrado.");
    item.archived = true;
    label = "Produtor arquivado";
  } else if (action === "lot.add") {
    const code = text(payload.code, 60);
    if (next.lots.some((x) => x.code === code)) throw new Error("C�digo de lote j� cadastrado.");
    next.lots.push({
      id,
      code,
      crop: text(payload.crop),
      harvest: text(payload.harvest, 30),
      kg: positive(payload.kg),
      status: "Cadastrado",
    });
    label = "Lote cadastrado";
  } else if (action === "lot.advance") {
    const item = next.lots.find((x) => x.id === payload.id),
      stages = ["Cadastrado", "Beneficiamento", "Pronto", "Expedido", "Entregue"];
    if (!item) throw new Error("Registro n�o encontrado.");
    const index = stages.indexOf(item.status);
    if (index === stages.length - 1) throw new Error("Lote j� entregue.");
    item.status = stages[index + 1];
    label = "Etapa do lote alterada";
  } else if (action === "invoice.add") {
    const lot = text(payload.lot, 60);
    if (!next.lots.some((x) => x.code === lot)) throw new Error("Registro n�o encontrado.");
    next.invoices.push({ id, lot, amount: positive(payload.amount), received: "0", asset: "USDC" });
    label = "Cobran�a de exemplo criada";
  } else if (action === "invoice.simulate") {
    const item = next.invoices.find((x) => x.id === payload.id);
    if (!item) throw new Error("Registro n�o encontrado.");
    const amount = units(positive(payload.amount)),
      received = units(item.received) + amount;
    if (received > units(item.amount)) throw new Error("Parcela acima do saldo pendente.");
    item.received = decimal(received);
    label = "Recebimento fict�cio simulado";
  } else if (action === "split.save") {
    const rows = demoSplit(
      payload.total,
      payload.producers,
      payload.premium || "0",
      payload.asset || "USDC",
    );
    next.splits.unshift({
      id,
      total: decimal(
        units(payload.total, payload.asset === "ZEC" ? 8 : 6),
        payload.asset === "ZEC" ? 8 : 6,
      ),
      rows,
      asset: payload.asset || "USDC",
    });
    label = "Rateio de exemplo salvo";
  } else throw new Error("Opera��o n�o reconhecida.");
  next.history.unshift({ action: label, at: new Date().toISOString() });
  return next;
}

export function demoSplit(total, producers, premium = "0", asset = "USDC") {
  if (!["USDC", "ZEC"].includes(asset)) throw new Error("Moeda inv�lida.");
  if (asset === "USDC") return calculateSplit(total, producers, premium);
  if (units(premium) !== 0n) throw new Error("O rateio Zcash da demo usa apenas kg, sem pr�mio.");
  if (!Array.isArray(producers) || !producers.length || producers.length > 100)
    throw new Error("Informe de 1 a 100 produtores.");
  const amount = units(total, 8);
  if (amount <= 0n) throw new Error("O total do rateio deve ser maior que zero.");
  if (amount > 21000000n * 100000000n) throw new Error("Valor ZEC inv�lido.");
  const weights = producers.map((x) => units(x.kg, 3));
  if (weights.some((x) => x <= 0n))
    throw new Error("Cada produtor deve ter quantidade maior que zero.");
  const parts = allocate(amount, weights);
  if (parts.some((x) => x <= 0n))
    throw new Error("O total � insuficiente para cada produtor receber um zatoshi.");
  return producers.map((x, i) => ({
    ...x,
    total: decimal(parts[i], 8),
    base: decimal(parts[i], 8),
    premium: "0",
  }));
}
