const REPO_LIMIT = 3;
const CACHE_TTL_MS = 10 * 60 * 1000;

let cache = {
  username: null,
  expiresAt: 0,
  result: null
};

function formatDate(value) {
  if (!value) return "";

  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }).format(new Date(value));
  } catch (error) {
    return "";
  }
}

/**
 * Trae los últimos repositorios públicos de GitHub.
 *
 * La página de proyectos funciona igual si GitHub no responde: devolvemos
 * ok:false y la vista muestra un aviso. Así una API externa nunca tumba el
 * sitio (una de las ventajas que menciona el PDF de procesar en servidor).
 */
async function getGithubRepos(username) {
  if (!username) {
    return { ok: false, repos: [], error: "No hay usuario de GitHub configurado." };
  }

  if (
    cache.username === username &&
    cache.result &&
    Date.now() < cache.expiresAt
  ) {
    return cache.result;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=10`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "fail-portfolio"
        },
        signal: AbortSignal.timeout(5000)
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub respondió con estado ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("La respuesta de GitHub no tiene el formato esperado.");
    }

    const repos = data
      .filter((repo) => !repo.fork)
      .slice(0, REPO_LIMIT)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        url: repo.html_url,
        topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 3) : [],
        updated: formatDate(repo.updated_at)
      }));

    const result = { ok: true, repos, error: null };

    cache = {
      username,
      result,
      expiresAt: Date.now() + CACHE_TTL_MS
    };

    return result;
  } catch (error) {
    // No cacheamos el error: así se reintenta en la siguiente petición.
    return {
      ok: false,
      repos: [],
      error: error.name === "TimeoutError" ? "GitHub tardó demasiado en responder." : error.message
    };
  }
}

module.exports = { getGithubRepos };
