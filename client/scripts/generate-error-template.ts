export function GenerateErrorTemplate(length: number) {
  const template: Record<string, object> = {};

  while (Object.keys(template).length < length) {
    const code = Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, "0");

    template[code] = {
      title: "",
      description: "",
    };
  }

  return template;
}
