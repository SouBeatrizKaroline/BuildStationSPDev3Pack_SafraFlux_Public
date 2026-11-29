import { ValidationError } from "./errors.js";

export function units(value, decimals = 6) {
  const raw = String(value).trim().replace(",", ".");
  if (raw.length > 40) throw new ValidationError("Valor acima do limite do prot�tipo.");
  if (!/^\d+(\.\d+)?$/.test(raw))
    throw new ValidationError("Use um valor positivo, sem separador de milhar.");
  const [integer, fraction = ""] = raw.split(".");
  if (fraction.length > decimals)
    throw new ValidationError(`Use no m�ximo ${decimals} casas decimais.`);
  const n = BigInt(integer) * 10n ** BigInt(decimals) + BigInt(fraction.padEnd(decimals, "0"));
  if (n > 10n ** 24n) throw new ValidationError("Valor acima do limite do prot�tipo.");
  return n;
}

export function decimal(value, decimals = 6) {
  const n = BigInt(value),
    sign = n < 0n ? "-" : "",
    abs = n < 0n ? -n : n;
  const base = 10n ** BigInt(decimals);
  const f = (abs % base).toString().padStart(decimals, "0").replace(/0+$/, "");
  return `${sign}${abs / base}${f ? "." + f : ""}`;
}

export function allocate(total, weights) {
  const amount = BigInt(total);
  const values = weights.map(BigInt);
  if (amount < 0n || !values.length || values.some((w) => w < 0n))
    throw new ValidationError("Rateio inv�lido.");
  const sum = values.reduce((a, b) => a + b, 0n);
  if (sum === 0n) {
    if (amount !== 0n) throw new ValidationError("Informe pesos para distribuir o valor.");
    return values.map(() => 0n);
  }
  const result = values.map((w) => (amount * w) / sum);
  const order = values
    .map((w, i) => ({ i, remainder: (amount * w) % sum }))
    .sort((a, b) => (a.remainder === b.remainder ? a.i - b.i : a.remainder > b.remainder ? -1 : 1));
  let leftover = amount - result.reduce((a, b) => a + b, 0n);
  for (const { i } of order) {
    if (leftover === 0n) break;
    result[i]++;
    leftover--;
  }
  return result;
}

export function calculateSplit(total, producers, premiumPercent = "0") {
  const amount = units(total);
  if (amount === 0n) throw new ValidationError("O total do rateio deve ser maior que zero.");
  const percent = units(premiumPercent, 2);
  if (percent > 10000n) throw new ValidationError("O pr�mio deve ficar entre 0 e 100%.");
  if (!producers.length || producers.length > 100)
    throw new ValidationError("Informe de 1 a 100 produtores.");
  const kg = producers.map((p) => units(p.kg, 3));
  if (kg.some((k) => k === 0n))
    throw new ValidationError("Cada produtor deve ter quantidade maior que zero.");
  const scores = producers.map((p) => units(p.points, 2));
  if (scores.some((n) => n > 10000n)) throw new ValidationError("Pontos de qualidade: de 0 a 100.");
  const pool = (amount * percent) / 10000n;
  const base = allocate(amount - pool, kg);
  const premium = allocate(
    pool,
    kg.map((k, i) => k * scores[i]),
  );
  return producers.map((p, i) => ({
    ...p,
    base: decimal(base[i]),
    premium: decimal(premium[i]),
    total: decimal(base[i] + premium[i]),
  }));
}

export function invoiceStatus(invoice) {
  const total = (invoice.receipts || []).reduce((sum, r) => sum + BigInt(r.amount), 0n);
  const expected = units(invoice.amount);
  return {
    received: decimal(total),
    outstanding: decimal(total < expected ? expected - total : 0n),
    excess: decimal(total > expected ? total - expected : 0n),
    status:
      total === 0n
        ? "Pendente"
        : total < expected
          ? "Parcial"
          : total === expected
            ? "Recebido"
            : "Acima do valor",
  };
}

export function formatAmount(value, locale = "pt-BR") {
  const normalized = String(value).trim().replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(normalized)) return "-";
  const [integer, fraction] = normalized.split(".");
  return (
    BigInt(integer).toLocaleString(locale) +
    (fraction
      ? new Intl.NumberFormat(locale).formatToParts(1.1).find((part) => part.type === "decimal")
          .value + fraction
      : "")
  );
}

export function csv(rows) {
  const escape = (v) => {
    const raw = String(v ?? "");
    return '"' + (/^\s*[=+@\-\t\r]/.test(raw) ? "'" : "") + raw.replaceAll('"', '""') + '"';
  };
  return "\uFEFF" + rows.map((r) => r.map(escape).join(";")).join("\r\n");
}
