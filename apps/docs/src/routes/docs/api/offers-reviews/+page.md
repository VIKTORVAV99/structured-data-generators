---
title: Offers & reviews
description: Offers, aggregate offers, ratings, aggregate ratings, and reviews.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

What something costs and what people think of it. These nodes describe another item, such as a [`Product`](/docs/api/products/create-product-schema), a [`SoftwareApplication`](/docs/api/creative-work/create-software-application-schema), an [`Event`](/docs/api/events/create-event-schema), or a [`LocalBusiness`](/docs/api/organization/create-local-business-schema).

An `Offer` carries a price and its availability, and an `AggregateOffer` gives a price range across several offers. A `Review` holds one person's opinion with a `Rating`, and an `AggregateRating` averages many ratings. Nest them in the item they describe, or ship a review or an aggregate rating as its own node that points at the item with `itemReviewed`.

## Factories

<FactoryList />
