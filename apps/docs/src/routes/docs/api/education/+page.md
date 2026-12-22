---
title: Education
description: Schools, universities, credentials, and defined terms.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

Schools and what they award.

Three factories build educational organizations. A school is both an organization and a place, so each takes every field an [`Organization`](/docs/api/organization/create-organization-schema) and a [`Place`](/docs/api/organization/create-place-schema) do. They differ only in `@type`; pick the most specific one. Use them wherever a field takes an organization or a place, such as a person's `alumniOf`, a credential's `recognizedBy`, or an event's `location`. A credential records a degree, diploma, or certificate, and a `DefinedTerm` names its category.

## Factories

<FactoryList />
