<!--
OpenFormosa README template (English). See README-GUIDE.md.
Sections must mirror README.md one to one.
-->

<p align="center"><img src="assets/banner.png" alt="{{Project name}}" width="100%"></p>

# {{Project name}}

{{Project name}} is {{one sentence: what it is and who it is for}}. {{Second sentence: the main difference from existing tools, with conditions for any number}}.

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-0b6b50?style=flat-square" alt="License: Apache 2.0"></a>
  <a href="https://huggingface.co/OpenFormosa/{{HF_REPO}}"><img src="https://img.shields.io/badge/Hugging%20Face-model-154f83?style=flat-square" alt="Hugging Face"></a>
  <a href="{{DEMO_URL}}"><img src="https://img.shields.io/badge/demo-try%20it-c64332?style=flat-square" alt="Demo"></a>
  <img src="https://img.shields.io/badge/python-{{version}}-64584c?style=flat-square" alt="Python {{version}}">
  <a href="https://discord.gg/N4YnrjjcW7"><img src="https://img.shields.io/badge/Discord-join-17120d?style=flat-square" alt="Discord"></a>
</p>

<p align="center"><a href="README.md">繁體中文</a> · <b>English</b></p>

<p align="center">
  <a href="{{DEMO_URL}}">Try it</a> · <a href="https://huggingface.co/OpenFormosa/{{HF_REPO}}">Model</a> · <a href="docs/en/">Docs</a> · <a href="https://openformosa.com/community/">Community</a>
</p>

## Why

{{A concrete problem existing tools have in Taiwan's language context, with one example.}} {{How this project addresses it.}}

## Quick start

1. Install:

   ```bash
   pip install {{package}}
   ```

2. Run the first example:

   ```python
   {{shortest runnable example}}
   ```

3. {{What success looks like.}}

## Installation

| Item | Requirement |
| --- | --- |
| Python | {{version}} |
| OS | {{Linux, macOS}} |
| Hardware | {{GPU / Apple Silicon / CPU}} |

## Usage

### {{Most common case}}

{{When to use it, in one sentence.}}

```python
{{example}}
```

## Results

| System | Condition | {{Metric}} ↓ |
| --- | --- | ---: |
| **{{Project name}}** | {{condition}} | **{{number}}** |
| {{Baseline}} | {{same test set}} | {{number}} |

**How to read this:** {{plain-language explanation}}

## Documentation

- [{{Topic}}](docs/en/{{file}}.md)

## Limitations

- {{Known failure cases}}
- {{Hardware needs}}

## Contributing

OpenFormosa is a community project. Everyone can be a contributor.

- Questions and discussion: [Discord](https://discord.gg/N4YnrjjcW7) or the [community page](https://openformosa.com/community/)
- Bugs and ideas: [Issues](../../issues)
- Pull requests: read the [contributing guide](https://openformosa.com/contributing/) first
- General contact: <hello@openformosa.com>
- Security: <security@openformosa.com> (please do not open a public issue)
- Code of conduct: [openformosa.com/code-of-conduct](https://openformosa.com/code-of-conduct/); report to <conduct@openformosa.com>

## License

Code and documentation in this repository are released under the [Apache License 2.0](LICENSE), © 2026 OpenFormosa contributors.

Model weights are also released under the Apache License 2.0.
<!-- BlueMagpie V1 only:
BlueMagpie V1 weights and the bundled speaker vectors follow the terms on the Hugging Face model card. The bundled speaker vectors are for non-commercial use only and are not covered by the Apache License 2.0.
-->

## Acknowledgements

Compute and research support come from Taipei-1, NTU Speech Lab, and NTU SPML Lab. Thanks to everyone who opened an issue, sent a pull request, or joined the discussion.

The full list of people and institutions we thank is on the [OpenFormosa website](https://openformosa.com/community/#thanks).

## Citation

```bibtex
@misc{openformosa{{short}}2026,
  title  = {{{Project name}}: {{subtitle}}},
  author = {{OpenFormosa contributors}},
  year   = {2026},
  url    = {https://github.com/OpenFormosa/{{REPO}}}
}
```
