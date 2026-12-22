---
title: Organization
description: Organizations, local businesses, places, countries, postal addresses, opening hours, coordinates, and contact points.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

Organizations, and where organizations and people are. Organizations appear as employers, publishers, and site owners. `Place` and `Country` locate both organizations and people, and a `Place` is also the venue of an [`Event`](/docs/api/events/create-event-schema).

A `LocalBusiness` is both an organization and a place, such as a café, a shop, or a hotel, so it takes the fields of both. `Restaurant`, `Store`, `Dentist`, and others are its more specific types. An `OpeningHoursSpecification` says when a business or a place is open, and `GeoCoordinates` say where it is on the map.

A `PostalAddress` gives an organization or a place its address. A `ContactPoint` adds an organization's contact details, and its logo can be an [`ImageObject`](/docs/api/creative-work/create-image-object-schema).

## Factories

<FactoryList />
