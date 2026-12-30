import type {APIRoute} from "astro";
import {base, site, title} from "../../config/site";

export const prerender = true;

export const GET: APIRoute = () => {
  const docsBase = new URL(`${base.replace(/\/$/, "")}/`, site);
  const docs = (path: string) => new URL(path, docsBase).href;

  const content = `# ${title}

> A cross-platform Rust command-line application template with Clap, Tokio, structured logging, Docker support, and an npm distribution wrapper.

## Documentation

- [Overview](${docs("en/")}): Project overview and quick links.
- [Getting started](${docs("en/guides/getting-started/")}): Install and run the first command.
- [Usage](${docs("en/guides/usage/")}): Available commands and options.
- [Architecture](${docs("en/concepts/architecture/")}): Project structure and design decisions.
- [CLI reference](${docs("en/reference/cli/")}): Commands and flags.
- [CI/CD setup](${docs("en/guides/ci-cd-setup/")}): Build, test, and release automation.
- [Contributing](${docs("en/contributing/contributing/")}): Development and contribution workflow.

## Optional

- [Documentación en español](${docs("es/")}): Spanish-language documentation.
`;

  return new Response(content, {
    headers: {"Content-Type": "text/plain; charset=utf-8"},
  });
};
