const fs = require("node:fs/promises");
const path = require("node:path");

const MESSAGES_FILE = path.join(__dirname, "..", "data", "messages.json");

/**
 * Guarda un mensaje del formulario de contacto en data/messages.json.
 *
 * Es una solución sencilla para que el formulario sea funcional sin añadir una
 * base de datos. En un proyecto real se sustituiría por una BDD o un servicio
 * de correo. El fichero está ignorado por git.
 */
async function saveMessage(message) {
  let messages = [];

  try {
    const content = await fs.readFile(MESSAGES_FILE, "utf8");
    messages = JSON.parse(content);

    if (!Array.isArray(messages)) {
      messages = [];
    }
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }

  messages.push({
    ...message,
    createdAt: new Date().toISOString()
  });

  await fs.mkdir(path.dirname(MESSAGES_FILE), { recursive: true });
  await fs.writeFile(MESSAGES_FILE, `${JSON.stringify(messages, null, 2)}\n`, "utf8");

  return messages.length;
}

module.exports = { saveMessage };
