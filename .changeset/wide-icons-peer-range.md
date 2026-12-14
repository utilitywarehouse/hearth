---
'@utilitywarehouse/hearth-react': patch
---

📦 [DEPS]: `@utilitywarehouse/hearth-react-icons` peer dependency accepts `>=0.8.7`

Previously the peer range was `^0.9.2`, which for `0.x` versions excludes newer
icons releases such as `0.10.x` and caused peer dependency warnings or conflicts.

**Developer changes**:

No action required. Apps using `@utilitywarehouse/hearth-react-icons` `0.8.7` or
later can upgrade the icons package without being blocked by `hearth-react`.
