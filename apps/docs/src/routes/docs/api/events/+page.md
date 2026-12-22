---
title: Events
description: Events and the virtual locations they take place in.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

Something that happens at a certain time, in a venue, online, or both.

An `Event` carries its dates, status, and attendance mode, along with who organizes it and who performs. `MusicEvent`, `Festival`, `ConferenceEvent`, and others are its more specific types. Its `location` is a [`Place`](/docs/api/organization/create-place-schema) or a [`LocalBusiness`](/docs/api/organization/create-local-business-schema) for a venue, a `VirtualLocation` for a livestream or a video call, or an array with both. Its tickets, ratings, and reviews come from the [Offers & reviews](/docs/api/offers-reviews) factories.

## Factories

<FactoryList />
