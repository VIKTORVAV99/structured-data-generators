---
title: Organization
description: Organizations, places, countries, postal addresses, and contact points.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

Organizations, and where organizations and people are. Organizations appear as employers, publishers, and site owners. `Place` and `Country` locate both organizations and people, and a `Place` is also the venue of an [`Event`](/docs/api/events/create-event-schema).

A `PostalAddress` gives an organization or a place its address. A `ContactPoint` adds an organization's contact details, and its logo can be an [`ImageObject`](/docs/api/creative-work/create-image-object-schema).

## Factories

<FactoryList />
