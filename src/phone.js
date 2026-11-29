export function normalizePhone(value, country = "international") {
  const text = String(value || "").trim();
  if (!/^[+\d\s().-]+$/.test(text))
    throw new Error(
      "Confira o número: use apenas dígitos, espaços, parênteses e o código do país.",
    );
  const digits = text.replace(/\D/g, "");
  if (country === "br") {
    const national =
      text.startsWith("+") || digits.length > 11
        ? digits.startsWith("55")
          ? digits.slice(2)
          : ""
        : digits;
    if (!/^\d{10,11}$/.test(national))
      throw new Error(
        "Informe o DDD e o número completo. Para celular no Brasil: (DDD) 9XXXX-XXXX.",
      );
    return "+55" + national;
  }
  if (!/^\+[1-9]\d{7,14}$/.test(text.replace(/[\s().-]/g, "")))
    throw new Error("Informe +, código do país e número completo.");
  return "+" + digits;
}
export function formatPhone(value) {
  const text = String(value || "");
  const match = /^\+55(\d{2})(\d{4,5})(\d{4})$/.exec(text);
  return match ? `+55 (${match[1]}) ${match[2]}-${match[3]}` : text;
}
