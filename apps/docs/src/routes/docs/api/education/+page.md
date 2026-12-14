---
title: Education
description: Schools, universities, credentials, and defined terms.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

Schools and what they award.

Three factories build educational organizations with the same fields, differing only in `@type`; pick the most specific one. Use them as a person's `alumniOf` or a credential's `recognizedBy`. A credential records a degree, diploma, or certificate, and a `DefinedTerm` names its category.

## Factories

<FactoryList />
