# OpenSprite website and documentation

Bilingual static documentation for the OpenSprite hardware, model assets, runtime and research repositories. English is the default locale. The technical docs use Docusaurus, TypeScript and MDX. Search builds local English and Chinese indexes.

## Preview

Use Node.js 24 and pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm verify
pnpm serve
```

Open http://127.0.0.1:4173/open_sprite_docs/. The production preview serves both languages and generated search indexes. For hot reload while editing English, use `pnpm start`. For Chinese development, use `pnpm start --locale zh-Hans`.

See [Contribution](CONTRIBUTING.md), [Deployment](DEPLOYMENT.md), [Sources](SOURCE_MAP.md) and [Content gaps](CONTENT_GAPS.md).
