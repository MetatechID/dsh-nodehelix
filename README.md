# dsh-nodehelix

[NodeHelix](https://nodehelix.io) as a model provider for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (`dsh`). One key for DeepSeek, GLM and Seed chat models, through an OpenAI-compatible API.

This plugin is made by NodeHelix by Metatech, which runs the paid service. It is not affiliated with DeepSeek.

Step-by-step guide: [Use DeepSeek Harness with a NodeHelix key](https://nodehelix.io/lp/deepseek-harness-setup?utm_source=github&utm_medium=readme).

## Install

```bash
npx @deepseek-ai/dsh plugin --profile web add github:MetatechID/dsh-nodehelix
npx @deepseek-ai/dsh web
```

If a **Get started** box asks for a DeepSeek account, close it. Open **Settings → Models**, press **Edit** next to **NodeHelix**, paste your key and press **Apply**, or set `NODEHELIX_API_KEY` before you start `dsh`. Then pick a NodeHelix model in the model picker.

![The DeepSeek Harness model picker listing nine NodeHelix models](docs/model-picker.png)

Create a key at https://nodehelix.io/dashboard/ai. NodeHelix is prepaid. Prices: https://nodehelix.io/pricing.md

## Models

| Model | Context (tokens) | Image input |
|---|---:|:---:|
| `deepseek-v4.1-flash` | 1,024,000 | yes |
| `deepseek-v4.1-flash-economy` | 1,024,000 | yes |
| `deepseek-v4-pro` | 1,024,000 | |
| `glm-5.4` | 1,024,000 | yes |
| `glm-5.3-flash` | 1,024,000 | yes |
| `glm-5.2` | 1,024,000 | |
| `seed-2.1-turbo` | 256,000 | yes |
| `seed-2.0-pro` | 256,000 | yes |
| `seed-2.0-code` | 262,144 | yes |

All of them take tools. Replies can use up to 32,768 output tokens, the most the API allows.

## Make it the default for one-shot tasks

Install the plugin in the `headless` profile too, then save this as `nodehelix.yml`:

```yaml
- id: agent-default-model
  config:
    provider: nodehelix
    model: deepseek-v4.1-flash
```

```bash
npx @deepseek-ai/dsh plugin --profile headless add github:MetatechID/dsh-nodehelix
export NODEHELIX_API_KEY=nh_sk_your_key_here
npx @deepseek-ai/dsh --profile headless --patch ./nodehelix.yml "Summarise this folder"
```

## What it does

The package is one configuration file, [`cordis.patch.yml`](cordis.patch.yml). It adds a NodeHelix row to the provider adapter that ships with `dsh`. It has no code of its own, no dependencies and no install script. It does not change your other providers or your default model.

`dsh` sends your prompts, tool definitions and results, attached images and key to `https://nodehelix.io/api/v1`. Usage is charged to your NodeHelix balance. NodeHelix does not store prompts or replies and does not train on them. It logs token counts and timestamps for billing. See the [privacy policy](https://nodehelix.io/privacy).

## Known limits

- The model list is fixed in each release.
- The **Effort** menu does not appear for these models, so each one uses its own default.
- `dsh` is a developer preview and changes quickly. This release supports 0.3 and was tested on 0.3.0-rc.4.

## Remove

```bash
npx @deepseek-ai/dsh plugin --profile web remove dsh-nodehelix
```

## Tests

```bash
npm install && npm test
```

MIT licence. Help: support@nodehelix.io
