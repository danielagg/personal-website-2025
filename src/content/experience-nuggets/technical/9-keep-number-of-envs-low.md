---
title: "Keep the number of environments to a minimum"
---

Ties in with the previous point. Be cautious about testing in staging/UAT; production is always going to be oh-so-different and will bite you. Test in production with feature flags (e.g., soft-launch features to power users) and get rid of unnecessary environments. While the idea of testing in staging is sensible, it rarely works for systems complex enough to require thorough testing.
